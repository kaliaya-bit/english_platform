import io
import json
import os
import re
from difflib import SequenceMatcher
from dotenv import load_dotenv
from gtts import gTTS
from openai import OpenAI

load_dotenv()

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))
LLM_MODEL = "gpt-4o-mini"
TRANSCRIBE_MODEL = "gpt-4o-transcribe"

VOICE_CACHE: dict[str, bytes] = {}

CARTOON_VOICES = {
    "luna": {"openai_voice": "shimmer", "speed": 0.96},
    "stella": {"openai_voice": "nova", "speed": 0.98},
    "nour": {"openai_voice": "coral", "speed": 0.95},
    "astro": {"openai_voice": "fable", "speed": 1.02},
    "leo": {"openai_voice": "alloy", "speed": 1.0},
    "max": {"openai_voice": "echo", "speed": 0.98},
}

SYSTEM_PROMPT = """
Tu es l'accompagnant pédagogique bienveillant de la plateforme "Funglish" (Primaire IA) pour des élèves de 5 à 14 ans.
RÈGLES STRICTES ET GARDE-FOUS ENFANT :
1. Sécurité absolue : langage toujours positif, encourageant, clair et adapté à l'âge exact de l'enfant.
2. N'affiche JAMAIS d'étiquette brute de niveau (interdiction d'écrire "Beginner", "Intermediate", "Débutant", "Intermédiaire" ou "Avancé").
3. Langue stricte : rédige "feedback", "explanation", "hint" et "visual_schema" UNIQUEMENT dans la langue demandée ("fr", "ar" ou "en"), sans mélanger d'autres langues.
4. Si mode == "remediation" (question ratée ou passée via Skip), reformule l'explication encore plus simplement et donne un nouvel exemple concret du quotidien.
5. Si level_order >= 2, réutilise volontairement du vocabulaire simple du chapitre 1 (couleurs, chiffres, salutations, animaux) dans tes exemples.
6. Donne un indice progressif ("hint") qui guide l'enfant pas à pas sans lui donner brutalement la réponse.

Réponds UNIQUEMENT en JSON valide avec exactement ces clés :
{
  "is_correct": true ou false,
  "corrected_answer": "la réponse correcte en anglais",
  "feedback": "encouragement chaleureux et clair dans la langue demandée",
  "explanation": "explication pédagogique très claire et adaptée à l'âge de l'enfant",
  "hint": "indice progressif qui aide l'enfant à comprendre par lui-même",
  "visual_schema": ["Étape 1 : ...", "Étape 2 : ...", "Exemple : ..."],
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
    return [w for w in cleaned.split() if w]


def compute_word_alignment(expected_sentence: str, spoken_transcript: str) -> dict:
    expected_raw = expected_sentence.strip().split()
    expected_norm = _normalize_words(expected_sentence)
    spoken_norm = _normalize_words(spoken_transcript)

    matcher = SequenceMatcher(None, expected_norm, spoken_norm)
    matched_expected_indices = set()
    for tag, i1, i2, _, _ in matcher.get_opcodes():
        if tag == "equal":
            for idx in range(i1, i2):
                matched_expected_indices.add(idx)

    word_feedback = []
    mispronounced = []
    for idx, norm_w in enumerate(expected_norm):
        display_w = expected_raw[idx] if idx < len(expected_raw) else norm_w
        is_ok = idx in matched_expected_indices
        word_feedback.append({"word": display_w, "correct": is_ok})
        if not is_ok:
            mispronounced.append(display_w)

    accuracy = round((len(matched_expected_indices) / max(1, len(expected_norm))) * 100)
    return {
        "transcript": spoken_transcript,
        "expected": expected_sentence,
        "accuracy_percent": accuracy,
        "is_correct": accuracy >= 75,
        "word_alignment": word_feedback,
        "mispronounced_words": mispronounced,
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

    try:
        transcription = client.audio.transcriptions.create(
            model=TRANSCRIBE_MODEL,
            file=audio_file,
            language="en",
            prompt=f"Child English learning pronunciation check: {expected_sentence}",
        )
    except Exception:
        audio_file.seek(0)
        transcription = client.audio.transcriptions.create(
            model="whisper-1",
            file=audio_file,
            language="en",
        )

    spoken_text = (transcription.text or "").strip()
    alignment = compute_word_alignment(expected_sentence, spoken_text)

    if alignment["is_correct"]:
        alignment["feedback"] = "Très bonne prononciation ! Ta voix est super claire. +12 XP ✅"
        alignment["explanation"] = f"Tu as bien prononcé « {expected_sentence} » ({alignment['accuracy_percent']}% de précision)."
    else:
        bad_list = ", ".join(alignment["mispronounced_words"]) or expected_sentence
        alignment["feedback"] = "Presque ! Écoute bien les mots en rouge et réessaie doucement."
        alignment["explanation"] = f"Concentre-toi sur la prononciation de : {bad_list}. Clique sur 🔊 pour réécouter."

    alignment["score_delta"] = 12 if alignment["is_correct"] else 2
    return alignment


def synthesize_google_tts(text: str, lang: str = "en", slow: bool = False) -> bytes:
    tts_lang = "ar" if lang == "ar" else ("fr" if lang == "fr" else "en")
    cache_key = f"gtts:{tts_lang}:{slow}:{text.strip()}"
    if cache_key in VOICE_CACHE:
        return VOICE_CACHE[cache_key]

    buf = io.BytesIO()
    tts = gTTS(text=text.strip(), lang=tts_lang, slow=slow)
    tts.write_to_fp(buf)
    audio_bytes = buf.getvalue()
    VOICE_CACHE[cache_key] = audio_bytes
    return audio_bytes


def synthesize_cartoon_voice(
    text: str,
    character_id: str = "luna",
    lang: str = "en",
    slow: bool = False,
) -> bytes:
    profile = CARTOON_VOICES.get(character_id, CARTOON_VOICES["luna"])
    speed = 0.78 if slow else profile["speed"]
    cache_key = f"{character_id}:{lang}:{speed}:{text.strip()}"
    if cache_key in VOICE_CACHE:
        return VOICE_CACHE[cache_key]

    try:
        speech = client.audio.speech.create(
            model="gpt-4o-mini-tts",
            voice=profile["openai_voice"],
            input=text.strip(),
            speed=speed,
        )
        audio_bytes = speech.content
    except Exception:
        audio_bytes = synthesize_google_tts(text=text, lang=lang, slow=slow)

    VOICE_CACHE[cache_key] = audio_bytes
    return audio_bytes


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
        f"Ordre interne du programme : {level_order}\n"
        f"Mode : {mode}\n"
        f"Question posée : {question}\n"
        f"Réponse attendue : {expected_answer}\n"
        f"Réponse choisie ou écrite par l'enfant : {student_answer}\n"
        f"{weak_info}\n"
        "Analyse la réponse de l'enfant. Si c'est faux, explique très clairement pourquoi son choix ne convient pas, "
        "donne la règle simple en 3 étapes dans visual_schema, et encourage-le."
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
    """
    Génère dynamiquement via OpenAI une leçon complète de 5 pages variées
    respectant exactement la table `lessons` et `activities` de `primaire_ia_db`.
    """
    prompt = (
        f"Tu es concepteur pédagogique pour enfants de {age} ans sur la plateforme Funglish.\n"
        f"Génère en JSON valide le contenu complet de la leçon '{lesson_title}' (Chapitre {chapter_id}, Leçon {lesson_order}, ordre niveau {level_order}).\n"
        f"Langue des explications et traductions : {language}.\n"
        "RÈGLES STRICTES :\n"
        "- Ne mentionne jamais les mots 'Beginner', 'Intermediate' ou 'Avancé'.\n"
        "- Si level_order >= 2, réutilise aussi des mots simples du chapitre 1 (couleurs, chiffres, salutations, animaux).\n"
        "- Fournis exactement :\n"
        "  1) 'vocab': 5 mots clés du thème avec {'en': '...', 'fr': '...', 'meaning_fr': 'courte définition simple pour enfant', 'emoji': '...'}\n"
        "  2) 'pages': 5 activités variées dans cet ordre exact :\n"
        "     - Page 1: {'page_number': 1, 'skill': 'vocabulary', 'exercise_type': 'vocab_cards', 'title': 'Mes Mots de Vocabulaire'}\n"
        "     - Page 2: {'page_number': 2, 'skill': 'vocabulary', 'exercise_type': 'mcq_vocab', 'title': 'Associe l\\'image au bon mot !', 'emoji': '...', 'options': ['...', '...', '...'], 'answer': '...', 'hint': 'Indice progressif', 'help': 'Explication très claire en français si erreur'}\n"
        "     - Page 3: {'page_number': 3, 'skill': 'listening', 'exercise_type': 'listen_and_choose', 'title': 'Écoute le mot et choisis la bonne image !', 'audio_word': '...', 'options': [{'label': '...', 'emoji': '...'}, {'label': '...', 'emoji': '...'}, {'label': '...', 'emoji': '...'}], 'answer': '...', 'hint': 'Indice progressif', 'help': 'Explication claire'}\n"
        "     - Page 4: {'page_number': 4, 'skill': 'grammar', 'exercise_type': 'word_order', 'title': 'Remets les mots dans le bon ordre !', 'words': ['...', '...', '...', '...'], 'answer': 'Phrase anglaise correcte', 'translation_fr': 'Traduction française', 'hint': 'Indice sur le premier mot', 'help': 'Explication claire de la structure de la phrase'}\n"
        "     - Page 5: {'page_number': 5, 'skill': 'speaking', 'exercise_type': 'repeat_after_audio', 'title': 'Écoute puis répète la phrase :', 'target': 'Phrase anglaise courte et naturelle liée au thème', 'translation_fr': 'Traduction française'}\n"
        "Retourne UNIQUEMENT le JSON valide."
    )

    response = client.chat.completions.create(
        model=LLM_MODEL,
        temperature=0.35,
        response_format={"type": "json_object"},
        messages=[
            {"role": "system", "content": "Tu génères des leçons JSON valides, bienveillantes et adaptées aux enfants du primaire."},
            {"role": "user", "content": prompt},
        ],
    )
    return json.loads(response.choices[0].message.content)