import base64
import io
import json
import os
import re
from difflib import SequenceMatcher
from pathlib import Path
from dotenv import load_dotenv
from gtts import gTTS
from openai import OpenAI

load_dotenv(Path(__file__).resolve().parent.parent / ".env")

# Accept the variable name already used by this project, while keeping the
# conventional OpenAI name supported for new deployments.
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY") or os.getenv("API_KEY")
client = OpenAI(api_key=OPENAI_API_KEY)
LLM_MODEL = "gpt-4o-mini"
TRANSCRIBE_MODEL = "gpt-4o-transcribe"

VOICE_CACHE: dict[str, bytes] = {}
MUSIC_SEQUENCE_CACHE: dict | None = None

CARTOON_VOICES = {
    "girl_pigtails": {
        "openai_voice": "nova",
        "speed": 1.04,
        "instructions": "Speak in English like a cheerful, bright 9-year-old girl talking to a friend. High, youthful girl pitch, natural, warm and playful, never like an adult woman and never robotic."
    },
    "luna": {
        "openai_voice": "nova",
        "speed": 1.04,
        "instructions": "Speak in English like a cheerful, bright 9-year-old girl talking to a friend. High, youthful girl pitch, natural and warm."
    },
    "boy_smile": {
        "openai_voice": "echo",
        "speed": 1.05,
        "instructions": "Speak in English like a friendly, energetic 9-year-old young boy talking to his classmate. Clear boyish tone, lively and natural child intonation, never robotic."
    },
    "sami": {
        "openai_voice": "echo",
        "speed": 1.05,
        "instructions": "Speak in English like a friendly, energetic 9-year-old young boy. Clear boyish tone, lively and natural."
    },
}

SYSTEM_PROMPT = """
Tu es l'accompagnant pédagogique bienveillant de la plateforme "Funglish" pour des élèves de 5 à 14 ans.
RÈGLES STRICTES :
1. Langage toujours positif, encourageant, clair et adapté à l'âge exact de l'enfant.
2. N'affiche JAMAIS d'étiquette brute de niveau ("Beginner", "Intermediate", "Advanced", "Débutant", "Intermédiaire", "Avancé") et ne mentionne JAMAIS le mot "IA" ou "Intelligence Artificielle".
3. Langue stricte : rédige "feedback", "explanation", "hint" et "visual_schema" UNIQUEMENT dans la langue demandée ("fr", "ar" ou "en"), sans mélanger d'autres langues (sauf les mots anglais cités en exemple).
4. Si mode == "remediation" (question ratée en fin de leçon), reformule l'explication encore plus simplement et donne un nouvel exemple concret du quotidien.
5. Donne un indice progressif ("hint") qui guide l'enfant pas à pas sans jamais lui donner directement la réponse.

Réponds UNIQUEMENT en JSON valide avec exactement ces clés :
{
  "is_correct": true ou false,
  "corrected_answer": "la réponse correcte en anglais",
  "feedback": "encouragement chaleureux et clair dans la langue demandée",
  "explanation": "explication pédagogique très claire et adaptée à l'âge de l'enfant",
  "hint": "indice progressif qui aide l'enfant à comprendre par lui-même sans dévoiler la réponse",
  "visual_schema": ["Étape 1 : ...", "Étape 2 : ...", "Étape 3 : ..."],
  "skill_tag": "notion_grammaire_ou_vocabulaire",
  "score_delta": entier entre 1 et 15
}
"""


def _apply_hint_penalty(score_delta: int, used_hint: bool) -> int:
    if not used_hint:
        return score_delta
    if score_delta > 0:
        return max(1, score_delta - 2)
    return 1


def _normalize_words(text: str) -> list[str]:
    cleaned = re.sub(r"[^\w\s']", "", text.lower())
    number_words = ("zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten")
    raw_words = [w for w in cleaned.split() if w]
    expanded = []
    for word in raw_words:
        if word.isdigit() and 0 <= int(word) <= 10:
            expanded.append(number_words[int(word)])
        elif len(word) > 1 and word.isdigit() and all(int(digit) <= 9 for digit in word):
            expanded.extend(number_words[int(digit)] for digit in word)
        else:
            expanded.append(word)

    compounds = {("school", "bag"): "schoolbag", ("good", "bye"): "goodbye", ("ice", "cream"): "icecream"}
    normalized = []
    index = 0
    while index < len(expanded):
        pair = tuple(expanded[index:index + 2])
        if pair in compounds:
            normalized.append(compounds[pair])
            index += 2
        else:
            normalized.append(expanded[index])
            index += 1
    return normalized


def compute_word_alignment(expected_sentence: str, spoken_transcript: str) -> dict:
    expected_norm = _normalize_words(expected_sentence)
    spoken_norm = _normalize_words(spoken_transcript)
    # Use the same canonical tokenization for display so merged compounds and
    # digit-to-word recognition keep their green/red markers on the right word.
    expected_raw = expected_norm[:]
    spoken_raw = spoken_norm[:]

    matcher = SequenceMatcher(None, expected_norm, spoken_norm)
    matched_expected_indices = set()
    word_feedback = []
    expected_feedback = []
    mispronounced = []
    missing_words = []
    for tag, i1, i2, j1, j2 in matcher.get_opcodes():
        if tag == "equal":
            for idx in range(i1, i2):
                matched_expected_indices.add(idx)
                spoken_idx = j1 + (idx - i1)
                display_word = spoken_raw[spoken_idx] if spoken_idx < len(spoken_raw) else spoken_norm[spoken_idx]
                word_feedback.append({"word": display_word, "correct": True})
                expected_word = expected_raw[idx] if idx < len(expected_raw) else expected_norm[idx]
                expected_feedback.append({"word": expected_word, "correct": True})
        elif tag in ("replace", "insert"):
            for spoken_idx in range(j1, j2):
                display_word = spoken_raw[spoken_idx] if spoken_idx < len(spoken_raw) else spoken_norm[spoken_idx]
                word_feedback.append({"word": display_word, "correct": False})
                mispronounced.append(display_word)
            if tag == "replace":
                missing_words.extend(expected_raw[i1:i2])
                expected_feedback.extend({"word": word, "correct": False} for word in expected_raw[i1:i2])
        elif tag == "delete":
            missing_words.extend(expected_raw[i1:i2])
            expected_feedback.extend({"word": word, "correct": False} for word in expected_raw[i1:i2])

    accuracy = round((len(matched_expected_indices) / max(1, len(expected_norm))) * 100)
    return {
        "transcript": spoken_transcript,
        "expected": expected_sentence,
        "accuracy_percent": accuracy,
        "is_correct": accuracy >= 75,
        "word_alignment": word_feedback,
        "expected_alignment": expected_feedback,
        "mispronounced_words": mispronounced,
        "missing_words": missing_words,
    }


def transcribe_and_align_speech(
    audio_bytes: bytes,
    filename: str,
    expected_sentence: str,
    language: str = "fr",
    age: int = 8,
) -> dict:
    audio_file = io.BytesIO(audio_bytes)
    audio_file.name = filename or "speaking.webm"

    first_model = TRANSCRIBE_MODEL
    try:
        transcription = client.audio.transcriptions.create(
            model=TRANSCRIBE_MODEL,
            file=audio_file,
            language="en",
            prompt=f"Child English learning pronunciation check: {expected_sentence}",
        )
    except Exception:
        first_model = "whisper-1"
        audio_file.seek(0)
        transcription = client.audio.transcriptions.create(
            model="whisper-1",
            file=audio_file,
            language="en",
        )

    spoken_text = (transcription.text or "").strip()
    alignment = compute_word_alignment(expected_sentence, spoken_text)

    # A child may speak clearly while a recognizer still misses a word. Ask the
    # independent fallback recognizer only when the first transcript scores low.
    if alignment["accuracy_percent"] < 85 and first_model != "whisper-1":
        try:
            retry_file = io.BytesIO(audio_bytes)
            retry_file.name = filename or "speaking.webm"
            retry = client.audio.transcriptions.create(model="whisper-1", file=retry_file, language="en")
            retry_text = (retry.text or "").strip()
            retry_alignment = compute_word_alignment(expected_sentence, retry_text)
            if retry_alignment["accuracy_percent"] > alignment["accuracy_percent"]:
                spoken_text, alignment = retry_text, retry_alignment
        except Exception:
            pass

    if alignment["is_correct"]:
        alignment["feedback"] = (
            "نطق ممتاز! صوتك واضح جداً. +12 نجمة ✅"
            if language == "ar"
            else "Excellent pronunciation! Your voice is very clear. +12 stars ✅"
            if language == "en"
            else "Très bonne prononciation ! Ta voix est super claire. +12 étoiles ✅"
        )
        alignment["explanation"] = (
            f"لقد نطقت « {expected_sentence} » بدقة {alignment['accuracy_percent']}%."
            if language == "ar"
            else f'You pronounced “{expected_sentence}” with {alignment["accuracy_percent"]}% accuracy.'
            if language == "en"
            else f"Tu as bien prononcé « {expected_sentence} » ({alignment['accuracy_percent']}% de précision)."
        )
    else:
        bad_list = ", ".join(alignment["mispronounced_words"] + alignment["missing_words"]) or expected_sentence
        alignment["feedback"] = (
            "قريب جداً! استمع جيداً للكلمات باللون الأحمر، سنعيدها في نهاية الدرس."
            if language == "ar"
            else "You made a few mistakes. Look at the words underlined in red, then try again!"
            if language == "en"
            else "Tu as fait quelques erreurs. Regarde les mots soulignés en rouge, puis réessaie !"
        )
        alignment["explanation"] = (
            f"ركّز على نطق: {bad_list}. اضغط على 🔊 للاستماع."
            if language == "ar"
            else f"Focus on saying: {bad_list}. Click 🔊 to listen again."
            if language == "en"
            else f"Concentre-toi sur la prononciation de : {bad_list}. Clique sur 🔊 pour réécouter."
        )

    alignment["score_delta"] = 12 if alignment["is_correct"] else 2
    return alignment


def generate_vocabulary_illustration(word: str) -> bytes:
    """Create a reusable, child-friendly vocabulary image using the OpenAI image API."""
    prompt = (
        "Create one realistic, clear educational photograph for an English vocabulary card for a child. "
        f"The subject must clearly represent this English word or phrase: {word!r}. "
        "Show one main subject centered, simple uncluttered background, friendly and age-appropriate, "
        "natural bright colors, square composition. No text, letters, labels, logos, emoji, icons, or collage."
    )
    errors = []
    for model in ("gpt-image-2.5-flare", "gpt-image-2"):
        try:
            result = client.images.generate(
                model=model,
                prompt=prompt,
                size="1024x1024",
                quality="low",
                output_format="png",
            )
            image_data = result.data[0].b64_json if result.data else None
            if image_data:
                return base64.b64decode(image_data)
            errors.append(f"{model}:empty_image")
        except Exception as exc:
            errors.append(f"{model}:{type(exc).__name__}:{exc}")
    raise RuntimeError("OpenAI image generation failed for all configured models: " + " | ".join(errors))


def synthesize_google_tts(text: str, slow: bool = False) -> bytes:
    cache_key = f"gtts:en:{slow}:{text.strip()}"
    if cache_key in VOICE_CACHE:
        return VOICE_CACHE[cache_key]

    buf = io.BytesIO()
    tts = gTTS(text=text.strip(), lang="en", slow=slow)
    tts.write_to_fp(buf)
    audio_bytes = buf.getvalue()
    VOICE_CACHE[cache_key] = audio_bytes
    return audio_bytes


def synthesize_cartoon_voice(
    text: str,
    character_id: str = "girl_pigtails",
    lang: str = "en",
    slow: bool = False,
) -> bytes:
    profile = CARTOON_VOICES.get(character_id, CARTOON_VOICES["girl_pigtails"])
    speed = 0.82 if slow else profile["speed"]
    cache_key = f"{character_id}:en:{speed}:{text.strip()}"
    if cache_key in VOICE_CACHE:
        return VOICE_CACHE[cache_key]

    try:
        speech = client.audio.speech.create(
            model="gpt-4o-mini-tts",
            voice=profile["openai_voice"],
            input=text.strip(),
            instructions=profile["instructions"],
            speed=speed,
        )
        audio_bytes = speech.content
    except Exception:
        audio_bytes = synthesize_google_tts(text=text, slow=slow)

    VOICE_CACHE[cache_key] = audio_bytes
    return audio_bytes


def generate_funglish_music_sequence() -> dict:
    """Ask the configured language model to compose a short instrumental motif."""
    global MUSIC_SEQUENCE_CACHE
    if MUSIC_SEQUENCE_CACHE:
        return MUSIC_SEQUENCE_CACHE

    result = client.chat.completions.create(
        model=LLM_MODEL,
        response_format={"type": "json_object"},
        temperature=0.95,
        max_tokens=350,
        messages=[
            {"role": "system", "content": "Compose original instrumental melodies for a cheerful primary-school English learning app. Return only JSON with integer bpm (110-138) and notes (exactly 32 MIDI note integers from 60 to 84). Use a bright major-key tune with a catchy, varied rhythm; no lyrics and no existing song melody."},
            {"role": "user", "content": "Compose a lively, clear, playful, child-friendly 8-second loop for Funglish. Make it energetic and warm, like a tiny classroom celebration."},
        ],
    )
    data = json.loads(result.choices[0].message.content or "{}")
    notes = data.get("notes")
    bpm = int(data.get("bpm", 124))
    if not isinstance(notes, list) or len(notes) < 8 or len(notes) > 64:
        raise ValueError("music_model_returned_invalid_melody")
    notes = [max(60, min(84, int(note))) for note in notes]
    while len(notes) < 32:
        notes.extend(notes)
    notes = notes[:32]
    MUSIC_SEQUENCE_CACHE = {"bpm": max(110, min(138, bpm)), "notes": notes}
    return MUSIC_SEQUENCE_CACHE


def evaluate_text_answer(
    question: str,
    student_answer: str,
    expected_answer: str = "",
    weak_skills: list[str] | None = None,
    language: str = "fr",
    age: int = 8,
    level_order: int = 1,
    mode: str = "normal",
    used_hint: bool = False,
) -> dict:
    weak_info = f"Notions à consolider : {', '.join(weak_skills)}." if weak_skills else ""
    prompt = (
        f"Langue stricte de réponse : {language}\n"
        f"Âge de l'enfant : {age} ans (adapte ton vocabulaire d'explication à cet âge)\n"
        f"Étape interne du programme : {level_order}\n"
        f"Mode : {mode}\n"
        f"Question posée : {question}\n"
        f"Réponse attendue : {expected_answer}\n"
        f"Réponse choisie ou écrite par l'enfant : {student_answer}\n"
        f"{weak_info}\n"
        "Analyse la réponse de l'enfant. Si c'est faux, explique très clairement pourquoi son choix ne convient pas, "
        "donne la règle simple en 3 étapes dans visual_schema, et encourage-le sans jamais mentionner le mot IA ni de niveau."
    )

    response = client.chat.completions.create(
        model=LLM_MODEL,
        temperature=0.25,
        response_format={"type": "json_object"},
        messages=[
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": prompt},
        ],
    )
    data = json.loads(response.choices[0].message.content)
    data["score_delta"] = _apply_hint_penalty(int(data.get("score_delta", 0)), used_hint)
    if not data.get("feedback"):
        data["feedback"] = data.get("explanation", "")
    return data


def generate_lesson_pack(
    chapter_id: int,
    lesson_order: int,
    lesson_title: str,
    level_order: int = 1,
    age: int = 8,
    language: str = "fr",
) -> dict:
    prompt = (
        f"Tu es concepteur pédagogique pour enfants de {age} ans sur la plateforme Funglish.\n"
        f"Génère en JSON valide un exercice 'odd_one_out' strictement lié au thème exact de la leçon '{lesson_title}' (Chapitre {chapter_id}, Leçon {lesson_order}).\n"
        f"Langue des consignes, indices et explications : {language}.\n"
        "RÈGLES STRICTES :\n"
        "- Interdiction stricte d'écrire 'Beginner', 'Intermediate', 'Advanced', 'Débutant', 'Intermédiaire', 'Avancé' ou 'IA'.\n"
        "- Les 3 premiers mots de 'items' DOIVENT appartenir strictement au thème de la leçon '{lesson_title}', et le 4ème mot (l'intrus) doit appartenir à un autre thème.\n"
        "- Tous les mots à deviner (en, answer) doivent être UNIQUEMENT en ANGLAIS avec leur traduction en français ('fr') et en arabe ('ar').\n"
        "Retourne UNIQUEMENT un JSON valide avec exactement :\n"
        "{\n"
        "  \"odd_one_out\": {\n"
        "    \"question_fr\": \"Trouve le mot intrus en anglais !\",\n"
        "    \"question_ar\": \"اكتشف الكلمة الدخيلة بالإنجليزية!\",\n"
        "    \"items\": [\n"
        "      {\"en\": \"Mot1_du_theme\", \"fr\": \"Trad_fr\", \"ar\": \"Trad_ar\"},\n"
        "      {\"en\": \"Mot2_du_theme\", \"fr\": \"Trad_fr\", \"ar\": \"Trad_ar\"},\n"
        "      {\"en\": \"Mot3_du_theme\", \"fr\": \"Trad_fr\", \"ar\": \"Trad_ar\"},\n"
        "      {\"en\": \"Mot_intrus\", \"fr\": \"Trad_fr\", \"ar\": \"Trad_ar\"}\n"
        "    ],\n"
        "    \"answer\": \"Mot_intrus\",\n"
        "    \"hint_fr\": \"Indice clair en français sans donner la réponse\",\n"
        "    \"hint_ar\": \"تلميح واضح بالعربية دون إعطاء الإجابة\",\n"
        "    \"explanation_fr\": \"Explication claire en français\",\n"
        "    \"explanation_ar\": \"شرح واضح بالعربية\"\n"
        "  }\n"
        "}"
    )

    response = client.chat.completions.create(
        model=LLM_MODEL,
        temperature=0.35,
        response_format={"type": "json_object"},
        messages=[
            {"role": "system", "content": "Tu génères des exercices JSON bilingues (anglais + traduction fr/ar) strictement fidèles au titre de la leçon."},
            {"role": "user", "content": prompt},
        ],
    )
    return json.loads(response.choices[0].message.content)


def generate_level_assessment(
    completed_level: int,
    age: int = 8,
    language: str = "fr",
) -> dict:
    prompt = (
        f"Tu es l'évaluateur pédagogique de Funglish pour un enfant de {age} ans.\n"
        f"L'élève vient de terminer les 3 chapitres de l'étape {completed_level}. "
        "Génère un test bilan de 5 questions variées.\n"
        f"Langue des consignes : {language}.\n"
        "RÈGLES STRICTES :\n"
        "- Ne mentionne JAMAIS les mots 'Beginner', 'Intermediate', 'Advanced', 'Débutant', 'Intermédiaire', 'Avancé' ou 'IA'.\n"
        "- Les options de réponse doivent être en anglais avec leur traduction fr et ar.\n"
        "Retourne UNIQUEMENT un JSON valide :\n"
        "{\n"
        "  \"title_fr\": \"Défi Final des 3 Chapitres 🌟\",\n"
        "  \"title_ar\": \"التحدي النهائي للفصول الثلاثة 🌟\",\n"
        "  \"pass_score\": 4,\n"
        "  \"questions\": [\n"
        "    {\n"
        "      \"id\": 1,\n"
        "      \"prompt_fr\": \"Question en français\",\n"
        "      \"prompt_ar\": \"السؤال بالعربية\",\n"
        "      \"english_sentence\": \"Phrase anglaise ou vide\",\n"
        "      \"tr_fr\": \"Traduction française\",\n"
        "      \"tr_ar\": \"الترجمة العربية\",\n"
        "      \"options\": [\n"
        "        {\"en\": \"Good morning\", \"fr\": \"Bonjour (le matin)\", \"ar\": \"صباح الخير\"},\n"
        "        {\"en\": \"Goodbye\", \"fr\": \"Au revoir\", \"ar\": \"إلى اللقاء\"},\n"
        "        {\"en\": \"Thank you\", \"fr\": \"Merci\", \"ar\": \"شكراً\"}\n"
        "      ],\n"
        "      \"answer\": \"Good morning\",\n"
        "      \"hint_fr\": \"Indice en français\",\n"
        "      \"hint_ar\": \"تلميح بالعربية\",\n"
        "      \"explanation_fr\": \"Explication en français\",\n"
        "      \"explanation_ar\": \"شرح بالعربية\"\n"
        "    }\n"
        "  ]\n"
        "}"
    )

    response = client.chat.completions.create(
        model=LLM_MODEL,
        temperature=0.35,
        response_format={"type": "json_object"},
        messages=[
            {"role": "system", "content": "Tu crées des bilans pédagogiques ludiques en JSON valide."},
            {"role": "user", "content": prompt},
        ],
    )
    return json.loads(response.choices[0].message.content)


def evaluate_placement_test(student_name: str, answers: dict, raw_scores: dict, score: int) -> dict | None:
    expected_level = "Beginner" if score <= 4 else "Intermediate" if score <= 8 else "Avancé"
    unlocked = ["Vocabulary", "Listening", "Speaking"]
    if score >= 5:
        unlocked.append("Writing")
    if score >= 9:
        unlocked.extend(["Reading", "Grammar"])

    system_prompt = f"""
Tu es un enseignant d'anglais bienveillant pour des élèves de 5ème année primaire sur la plateforme Funglish.
Analyse uniquement les réponses et scores fournis. Le score total est {score}/12.
Le niveau attribué par la règle du test est {expected_level}; conserve exactement ce niveau.
N'invente pas de réponses. Rédige les corrections et l'encouragement en français simple et positif.
Ne répète pas l'adresse e-mail et ne demande aucune donnée personnelle.
Réponds avec un objet JSON valide contenant exactement les clés :
{{"level":"{expected_level}","unlockedSkills":{json.dumps(unlocked)},"skillScores":{json.dumps(raw_scores)},"corrections":[{{"question":"...","studentAnswer":"...","correction":"..."}}],"encouragement":"..."}}
"""
    try:
        response = client.chat.completions.create(
            model=LLM_MODEL,
            response_format={"type": "json_object"},
            messages=[
                {"role": "system", "content": system_prompt},
                {
                    "role": "user",
                    "content": json.dumps(
                        {
                            "studentName": student_name,
                            "answers": answers,
                            "rawScores": raw_scores,
                            "level": expected_level,
                            "unlockedSkills": unlocked,
                        },
                        ensure_ascii=False,
                    ),
                },
            ],
            timeout=20.0,
        )
        return json.loads(response.choices[0].message.content)
    except Exception:
        return None
