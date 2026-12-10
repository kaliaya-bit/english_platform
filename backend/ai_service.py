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

# Cache mémoire pour éviter de régénérer les audios récurrents (zéro latence)
VOICE_CACHE: dict[str, bytes] = {}

CARTOON_VOICES = {
    "luna": {"openai_voice": "shimmer", "speed": 0.96},   # Voix douce et pétillante
    "stella": {"openai_voice": "nova", "speed": 0.98},    # Voix chaleureuse et bienveillante
    "nour": {"openai_voice": "coral", "speed": 0.95},     # Voix expressive de princesse
    "astro": {"openai_voice": "fable", "speed": 1.02},    # Voix héroïque de dessin animé
    "leo": {"openai_voice": "alloy", "speed": 1.0},       # Voix jeune et dynamique
    "max": {"openai_voice": "echo", "speed": 0.98},       # Voix d'aventurier
}

SYSTEM_PROMPT = """
Tu es l'accompagnant pédagogique bienveillant de la plateforme "Lumina Kids" (Primaire IA) pour des élèves de 6 à 11 ans.
RÈGLES STRICTES ET GARDE-FOUS ENFANT :
1. Sécurité absolue : langage toujours positif, encourageant, adapté à un enfant du primaire, sans aucun contenu inapproprié.
2. N'affiche JAMAIS d'étiquette brute de niveau (interdiction d'écrire "Beginner", "Intermediate" ou "Avancé").
3. Langue stricte : rédige "feedback", "explanation" et "hint" UNIQUEMENT dans la langue demandée ("fr", "ar" ou "en"), sans mélanger d'autres langues.
4. Si mode == "remediation" (question ratée ou passée via Skip), reformule l'explication et donne un nouvel exemple très simple.
5. Si level_order >= 2, réutilise volontairement du vocabulaire simple du chapitre 1 (couleurs, chiffres, salutations, animaux) dans tes exemples.
6. Donne un indice progressif ("hint") qui guide l'enfant sans révéler la réponse complète.

Réponds UNIQUEMENT en JSON valide avec exactement ces clés :
{
  "is_correct": true ou false,
  "corrected_answer": "la phrase correcte en anglais",
  "feedback": "encouragement chaleureux dans la langue demandée",
  "explanation": "explication pédagogique simple dans la langue demandée",
  "hint": "indice progressif dans la langue demandée",
  "visual_schema": ["Étape 1 : ...", "Étape 2 : ...", "Exemple : ..."],
  "skill_tag": "notion_grammaire_ou_vocabulaire",
  "score_delta": entier entre -5 et 20
}
"""


def _apply_hint_penalty(score_delta: int, used_hint: bool) -> int:
    if not used_hint:
        return score_delta
    if score_delta > 0:
        return max(1, score_delta - 3)
    return max(-5, score_delta - 2)


def _normalize_words(text: str) -> list[str]:
    cleaned = re.sub(r"[^\w\s']", "", text.lower())
    return [w for w in cleaned.split() if w]


def compute_word_alignment(expected_sentence: str, spoken_transcript: str) -> dict:
    """
    Compare mot à mot la phrase attendue avec la transcription de gpt-transcribe
    et renvoie la liste exacte des mots à souligner en rouge côté frontend.
    """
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
        "is_correct": accuracy >= 80,
        "word_alignment": word_feedback,
        "mispronounced_words": mispronounced,
    }


def transcribe_and_align_speech(
    audio_bytes: bytes,
    filename: str,
    expected_sentence: str,
    language: str = "fr",
    age: int = 9,
) -> dict:
    """
    Transcrit l'enregistrement micro de l'élève via gpt-4o-transcribe
    puis aligne les mots pour souligner en rouge les erreurs de prononciation.
    """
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

    encouragements = {
        "fr": {
            True: "Super prononciation ! Ta voix est très claire.",
            False: "Presque ! Regarde les mots soulignés en rouge et réessaie doucement.",
        },
        "ar": {
            True: "نطق رائع! صوتك واضح جداً.",
            False: "قريب جداً! انظر إلى الكلمات المسطرة بالأحمر وحاول مرة أخرى.",
        },
        "en": {
            True: "Awesome pronunciation! Very clear voice.",
            False: "Almost there! Look at the words underlined in red and try again.",
        },
    }
    lang_key = language if language in encouragements else "fr"
    alignment["feedback"] = encouragements[lang_key][alignment["is_correct"]]
    alignment["score_delta"] = 12 if alignment["is_correct"] else 2
    return alignment


def synthesize_google_tts(text: str, lang: str = "en", slow: bool = False) -> bytes:
    """
    Fallback TTS pérenne via Google Text-to-Speech avec mise en cache.
    """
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
    """
    Génère une voix expressive de personnage de dessin animé adaptée à la personnalité choisie,
    avec mise en cache mémoire et fallback Google Text-to-Speech.
    """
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
    weak_skills: list[str] | None = None,
    language: str = "fr",
    age: int = 9,
    level_order: int = 1,
    mode: str = "normal",
    used_hint: bool = False,
) -> dict:
    weak_info = (
        f"Notions à consolider : {', '.join(weak_skills)}." if weak_skills else ""
    )
    prompt = (
        f"Langue stricte de réponse : {language}\n"
        f"Âge de l'élève : {age} ans\n"
        f"Niveau pédagogique (ordre interne uniquement) : {level_order}\n"
        f"Mode : {mode}\n"
        f"Consigne : {question}\n"
        f"Réponse de l'élève : {student_answer}\n"
        f"{weak_info}\n"
        "Évalue la réponse avec bienveillance et donne un schéma explicatif clair en 3 étapes."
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