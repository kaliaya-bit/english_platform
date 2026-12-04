import os
import json
from dotenv import load_dotenv
from google import genai
from google.genai import types

load_dotenv()

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))
MODEL_ID = "gemini-2.5-flash"

SYSTEM_PROMPT = """
Tu es un tuteur d'anglais bienveillant et ludique pour des élèves de 5e et 6e année primaire (10-12 ans).
Tu ne tiens pas un tchat libre : tu évalues une réponse ou un fichier/audio de l'élève et tu le guides.
Réponds TOUJOURS uniquement en JSON valide avec exactement ces clés :
{
  "is_correct": true ou false,
  "corrected_answer": "la réponse ou phrase correcte en anglais",
  "explanation_fr": "explication courte, claire et encourageante en français",
  "visual_schema": ["Étape 1 : ...", "Étape 2 : ...", "Exemple : ..."],
  "skill_tag": "notion_grammaire_ou_vocabulaire",
  "score_delta": entier entre -5 et 20
}
"""


def evaluate_text_answer(question: str, student_answer: str, weak_skills: list[str] | None = None) -> dict:
    weak_info = f"Points faibles récents de l'élève : {', '.join(weak_skills)}." if weak_skills else ""
    prompt = (
        f"Consigne : {question}\n"
        f"Réponse de l'élève : {student_answer}\n"
        f"{weak_info}\n"
        "Évalue la réponse et propose un schéma explicatif simple en 3 étapes."
    )

    response = client.models.generate_content(
        model=MODEL_ID,
        contents=prompt,
        config=types.GenerateContentConfig(
            system_instruction=SYSTEM_PROMPT,
            response_mime_type="application/json",
            temperature=0.3,
        ),
    )
    return json.loads(response.text)


def evaluate_media_answer(question: str, file_bytes: bytes, mime_type: str) -> dict:
    prompt = (
        f"Consigne d'anglais : {question}\n"
        "Analyse cet enregistrement audio ou document/image de l'élève, "
        "évalue sa réponse en anglais et renvoie le JSON pédagogique."
    )

    response = client.models.generate_content(
        model=MODEL_ID,
        contents=[
            types.Part.from_bytes(data=file_bytes, mime_type=mime_type),
            prompt,
        ],
        config=types.GenerateContentConfig(
            system_instruction=SYSTEM_PROMPT,
            response_mime_type="application/json",
            temperature=0.3,
        ),
    )
    return json.loads(response.text)