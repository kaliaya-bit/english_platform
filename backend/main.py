import os
import json
from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import psycopg
from psycopg.rows import dict_row
from dotenv import load_dotenv

from backend.ai_service import evaluate_text_answer, evaluate_media_answer

load_dotenv()

app = FastAPI(title="English Kids AI API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DATABASE_URL = os.getenv("DATABASE_URL")


def get_db_connection():
    return psycopg.connect(DATABASE_URL, row_factory=dict_row)


class TextExerciseRequest(BaseModel):
    student_id: int
    lesson_id: int
    question: str
    user_answer: str


@app.get("/health")
def health():
    try:
        with get_db_connection() as conn:
            with conn.cursor() as cur:
                cur.execute("SELECT 1;")
        return {"status": "ok", "database": "connected"}
    except Exception as e:
        return {"status": "ok", "database": f"waiting_for_db ({e})"}


@app.post("/exercises/evaluate-text")
def evaluate_text(payload: TextExerciseRequest):
    weak_skills = []
    try:
        with get_db_connection() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    "SELECT grammar_or_skill_tag FROM error_patterns WHERE student_id = %s ORDER BY mistake_count DESC LIMIT 3;",
                    (payload.student_id,),
                )
                weak_skills = [row["grammar_or_skill_tag"] for row in cur.fetchall()]
    except Exception:
        weak_skills = []

    ai_result = evaluate_text_answer(payload.question, payload.user_answer, weak_skills)

    new_score = None
    try:
        with get_db_connection() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    INSERT INTO attempts (student_id, lesson_id, mode, user_input, is_correct, score_delta, feedback_json)
                    VALUES (%s, %s, 'text', %s, %s, %s, %s::jsonb);
                    """,
                    (
                        payload.student_id,
                        payload.lesson_id,
                        payload.user_answer,
                        ai_result["is_correct"],
                        ai_result["score_delta"],
                        json.dumps(ai_result),
                    ),
                )
                cur.execute(
                    """
                    UPDATE students
                    SET xp_score = GREATEST(0, xp_score + %s)
                    WHERE id = %s
                    RETURNING xp_score;
                    """,
                    (ai_result["score_delta"], payload.student_id),
                )
                row = cur.fetchone()
                if row:
                    new_score = row["xp_score"]

                if not ai_result["is_correct"]:
                    cur.execute(
                        """
                        INSERT INTO error_patterns (student_id, grammar_or_skill_tag, mistake_count)
                        VALUES (%s, %s, 1)
                        ON CONFLICT (student_id, grammar_or_skill_tag)
                        DO UPDATE SET mistake_count = error_patterns.mistake_count + 1, updated_at = CURRENT_TIMESTAMP;
                        """,
                        (payload.student_id, ai_result["skill_tag"]),
                    )
            conn.commit()
    except Exception as db_err:
        return {"ai_feedback": ai_result, "new_xp_score": new_score, "db_status": str(db_err)}

    return {"ai_feedback": ai_result, "new_xp_score": new_score}


@app.post("/exercises/evaluate-media")
async def evaluate_media(
    student_id: int = Form(...),
    lesson_id: int = Form(...),
    question: str = Form(...),
    file: UploadFile = File(...),
):
    content = await file.read()
    mime_type = file.content_type or "application/octet-stream"
    ai_result = evaluate_media_answer(question, content, mime_type)
    return {"ai_feedback": ai_result, "filename": file.filename}