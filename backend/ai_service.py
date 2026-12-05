import base64
import json
import os
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))
MODEL_ID = "gpt-4o-mini"

SYSTEM_PROMPT = """
Tu es l'assistant IA bienveillant et ludique de la plateforme "Primaire IA" pour des élèves du primaire (jusqu'à la 5e année, environ 6 à 11 ans).
Tu n'es pas un tchat libre : tu évalues une réponse d'élève à un exercice d'anglais et tu l'aides à progresser selon ces règles :
1. Adapte ton vocabulaire et ton ton à l'âge de l'élève.
2. N'affiche jamais d'étiquette brute de niveau (n'écris jamais "Beginner", "Intermediate" ou "Avancé").
3. Si mode == "remediation" (question ratée ou audio passé avec Skip), reformule l'explication et l'exemple autrement.
4. Si le niveau est intermédiaire ou supérieur, réutilise au maximum du vocabulaire simple déjà connu du niveau débutant dans tes exemples.
5. Donne un indice progressif ("hint") sans donner directement la réponse complète.
6. Rédige "feedback", "explanation_fr" et "hint" dans la langue demandée ("fr", "ar" ou "en").

Réponds TOUJOURS uniquement en JSON valide avec exactement ces clés :
{
  "is_correct": true ou false,
  "corrected_answer": "la réponse ou phrase correcte en anglais",
  "feedback": "retour court, chaleureux et encourageant dans la langue demandée",
  "explanation_fr": "explication claire dans la langue demandée",
  "hint": "indice progressif sans spoiler la réponse",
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


def evaluate_text_answer(
    question: str,
    student_answer: str,
    weak_skills: list[str] | None = None,
    language: str = "fr",
    age: int = 10,
    mode: str = "normal",
    used_hint: bool = False,
) -> dict:
    weak_info = (
        f"Points faibles récents de l'élève : {', '.join(weak_skills)}."
        if weak_skills
        else ""
    )
    prompt = (
        f"Langue demandée : {language}\n"
        f"Âge de l'élève : {age} ans\n"
        f"Mode : {mode}\n"
        f"Consigne : {question}\n"
        f"Réponse de l'élève : {student_answer}\n"
        f"{weak_info}\n"
        "Évalue la réponse et propose un schéma explicatif simple en 3 étapes."
    )

    response = client.chat.completions.create(
        model=MODEL_ID,
        temperature=0.3,
        response_format={"type": "json_object"},
        messages=[
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": prompt},
        ],
    )
    data = json.loads(response.choices[0].message.content)
    raw_delta = int(data.get("score_delta", 0))
    data["score_delta"] = _apply_hint_penalty(raw_delta, used_hint)
    if not data.get("feedback"):
        data["feedback"] = data.get("explanation_fr", "")
    return data


def evaluate_media_answer(
    question: str,
    file_bytes: bytes,
    mime_type: str,
    language: str = "fr",
    age: int = 10,
    mode: str = "normal",
    used_hint: bool = False,
) -> dict:
    prompt = (
        f"Langue demandée : {language}\n"
        f"Âge de l'élève : {age} ans\n"
        f"Mode : {mode}\n"
        f"Consigne d'anglais : {question}\n"
        "Analyse cet enregistrement audio ou image de l'élève, "
        "évalue sa réponse en anglais et renvoie le JSON pédagogique."
    )

    if mime_type.startswith("audio/"):
        audio_format = mime_type.split("/")[-1].lower()
        if audio_format == "mpeg":
            audio_format = "mp3"
        encoded_audio = base64.b64encode(file_bytes).decode("utf-8")
        user_content = [
            {"type": "text", "text": prompt},
            {
                "type": "input_audio",
                "input_audio": {
                    "data": encoded_audio,
                    "format": audio_format,
                },
            },
        ]
    else:
        data_url = (
            f"data:{mime_type};base64,"
            f"{base64.b64encode(file_bytes).decode('utf-8')}"
        )
        user_content = [
            {"type": "text", "text": prompt},
            {
                "type": "image_url",
                "image_url": {"url": data_url},
            },
        ]

    response = client.chat.completions.create(
        model=MODEL_ID,
        temperature=0.3,
        response_format={"type": "json_object"},
        messages=[
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": user_content},
        ],
    )
    data = json.loads(response.choices[0].message.content)
    raw_delta = int(data.get("score_delta", 0))
    data["score_delta"] = _apply_hint_penalty(raw_delta, used_hint)
    if not data.get("feedback"):
        data["feedback"] = data.get("explanation_fr", "")
    return data