import json
import os
from typing import List, Optional
from uuid import UUID
from dotenv import load_dotenv
from fastapi import FastAPI, File, Form, HTTPException, Response, UploadFile
from fastapi.middleware.cors import CORSMiddleware
import psycopg
from psycopg.rows import dict_row
from pydantic import BaseModel

from backend.ai_service import (
    evaluate_text_answer,
    synthesize_cartoon_voice,
    transcribe_and_align_speech,
)

load_dotenv()

app = FastAPI(title="Lumina Kids (Primaire IA) - API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DATABASE_URL = os.getenv("DATABASE_URL")


def get_db_connection():
    if not DATABASE_URL:
        raise RuntimeError("DATABASE_URL is not configured.")
    return psycopg.connect(DATABASE_URL, row_factory=dict_row)


class AuthSessionRequest(BaseModel):
    email: str
    password: Optional[str] = None
    chosen_name: Optional[str] = None
    auth_provider: str = "gmail_password"
    mode: str = "login"
    interface_lang: str = "fr"


class SyncProgressRequest(BaseModel):
    student_id: str
    chosen_name: str
    age: int
    gender: str
    interface_lang: str
    xp_points: int
    leaves_count: int
    balls_count: int
    unlocked_chapter: int
    completed_lessons: List[int]


class TTSRequest(BaseModel):
    text: str
    character_id: str = "luna"
    lang: str = "en"
    slow: bool = False


class TextExerciseRequest(BaseModel):
    student_id: str
    activity_id: int | None = None
    question: str
    user_answer: str
    language: str = "fr"
    age: int = 9
    level_order: int = 1
    mode: str = "normal"
    used_hint: bool = False


@app.get("/health")
def health():
    try:
        with get_db_connection() as conn:
            with conn.cursor() as cur:
                cur.execute("SELECT 1;")
        return {"status": "ok", "database": "connected"}
    except Exception as e:
        return {"status": "ok", "database": f"fallback_mode ({e})"}


@app.post("/auth/session")
def auth_session(payload: AuthSessionRequest):
    email_clean = payload.email.strip().lower()
    try:
        with get_db_connection() as conn:
            with conn.cursor() as cur:
                cur.execute("SELECT * FROM students WHERE email = %s;", (email_clean,))
                existing = cur.fetchone()
                if existing:
                    cur.execute(
                        """
                        SELECT DISTINCT activity_id
                        FROM activity_attempts
                        WHERE student_id = %s AND is_correct = TRUE AND activity_id IS NOT NULL;
                        """,
                        (existing["id"],),
                    )
                    done_ids = [int(r["activity_id"]) for r in cur.fetchall()]
                    return {
                        "is_new_user": False,
                        "student": existing,
                        "completed_lessons": done_ids,
                    }

                if payload.mode == "login" and payload.auth_provider == "gmail_password":
                    raise HTTPException(
                        status_code=404,
                        detail="Aucun compte trouvé avec cet e-mail. Clique sur 'Nouvelle Aventure' pour t'inscrire !",
                    )

                default_name = payload.chosen_name or email_clean.split("@")[0].capitalize()
                cur.execute(
                    """
                    INSERT INTO students (
                        email, auth_provider, email_verified, password_hash,
                        interface_lang, chosen_name, age, gender, current_level_id
                    )
                    VALUES (%s, %s, TRUE, %s, %s, %s, 9, 'girl', 1)
                    RETURNING *;
                    """,
                    (
                        email_clean,
                        payload.auth_provider,
                        payload.password or "oauth_google",
                        payload.interface_lang,
                        default_name,
                    ),
                )
                created = cur.fetchone()
            conn.commit()
        return {
            "is_new_user": True,
            "student": created,
            "completed_lessons": [],
        }
    except HTTPException:
        raise
    except Exception:
        return {
            "is_new_user": payload.mode == "register",
            "student": {
                "id": "local-student-id",
                "email": email_clean,
                "chosen_name": payload.chosen_name or email_clean.split("@")[0],
                "age": 9,
                "gender": "girl",
                "interface_lang": payload.interface_lang,
                "xp_points": 0,
                "leaves_count": 0,
                "balls_count": 0,
                "current_level_id": 1,
            },
            "completed_lessons": [],
        }


@app.post("/students/sync-progress")
def sync_progress(payload: SyncProgressRequest):
    try:
        UUID(payload.student_id)
        with get_db_connection() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    UPDATE students
                    SET chosen_name = %s,
                        age = %s,
                        gender = %s,
                        interface_lang = %s,
                        xp_points = %s,
                        leaves_count = %s,
                        balls_count = %s,
                        current_level_id = %s
                    WHERE id = %s
                    RETURNING *;
                    """,
                    (
                        payload.chosen_name,
                        payload.age,
                        payload.gender,
                        payload.interface_lang,
                        payload.xp_points,
                        payload.leaves_count,
                        payload.balls_count,
                        payload.unlocked_chapter,
                        payload.student_id,
                    ),
                )
                updated = cur.fetchone()
            conn.commit()
        return {"status": "synced", "student": updated}
    except Exception:
        return {"status": "local_synced"}


@app.get("/levels")
def get_levels():
    with get_db_connection() as conn:
        with conn.cursor() as cur:
            cur.execute("SELECT * FROM levels ORDER BY display_order;")
            return cur.fetchall()


@app.get("/chapters")
def get_chapters(level_id: int | None = None):
    with get_db_connection() as conn:
        with conn.cursor() as cur:
            if level_id:
                cur.execute(
                    "SELECT * FROM chapters WHERE level_id = %s ORDER BY chapter_order;",
                    (level_id,),
                )
            else:
                cur.execute("SELECT * FROM chapters ORDER BY level_id, chapter_order;")
            return cur.fetchall()


@app.get("/lessons")
def get_lessons(chapter_id: int | None = None):
    with get_db_connection() as conn:
        with conn.cursor() as cur:
            if chapter_id:
                cur.execute(
                    "SELECT * FROM lessons WHERE chapter_id = %s ORDER BY lesson_order;",
                    (chapter_id,),
                )
            else:
                cur.execute("SELECT * FROM lessons ORDER BY chapter_id, lesson_order;")
            return cur.fetchall()


@app.post("/tts")
def text_to_speech(payload: TTSRequest):
    audio_bytes = synthesize_cartoon_voice(
        text=payload.text,
        character_id=payload.character_id,
        lang=payload.lang,
        slow=payload.slow,
    )
    return Response(content=audio_bytes, media_type="audio/mpeg")


@app.post("/exercises/evaluate-text")
def evaluate_text(payload: TextExerciseRequest):
    weak_skills = []
    try:
        UUID(payload.student_id)
        with get_db_connection() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    SELECT ai_feedback_json->>'skill_tag' AS tag
                    FROM activity_attempts
                    WHERE student_id = %s AND needs_remediation = TRUE AND ai_feedback_json ? 'skill_tag'
                    ORDER BY created_at DESC LIMIT 3;
                    """,
                    (payload.student_id,),
                )
                weak_skills = [r["tag"] for r in cur.fetchall() if r["tag"]]
    except Exception:
        weak_skills = []

    ai_result = evaluate_text_answer(
        question=payload.question,
        student_answer=payload.user_answer,
        weak_skills=weak_skills,
        language=payload.language,
        age=payload.age,
        level_order=payload.level_order,
        mode=payload.mode,
        used_hint=payload.used_hint,
    )

    is_correct = bool(ai_result.get("is_correct", False))
    points_earned = max(0, int(ai_result.get("score_delta", 0)))
    new_stats = None

    try:
        UUID(payload.student_id)
        with get_db_connection() as conn:
            with conn.cursor() as cur:
                if payload.activity_id is not None:
                    cur.execute(
                        """
                        INSERT INTO activity_attempts (
                            student_id, activity_id, student_answer, is_correct,
                            needs_remediation, hints_used, points_earned, ai_feedback_json
                        )
                        VALUES (%s, %s, %s, %s, %s, %s, %s, %s::jsonb);
                        """,
                        (
                            payload.student_id,
                            payload.activity_id,
                            payload.user_answer,
                            is_correct,
                            not is_correct,
                            1 if payload.used_hint else 0,
                            points_earned,
                            json.dumps(ai_result),
                        ),
                    )

                cur.execute(
                    """
                    UPDATE students
                    SET xp_points = GREATEST(0, xp_points + %s),
                        leaves_count = leaves_count + CASE WHEN gender = 'girl' AND %s THEN 2 ELSE 0 END,
                        balls_count = balls_count + CASE WHEN gender = 'boy' AND %s THEN 2 ELSE 0 END
                    WHERE id = %s
                    RETURNING xp_points, leaves_count, balls_count, universe_type;
                    """,
                    (points_earned, is_correct, is_correct, payload.student_id),
                )
                new_stats = cur.fetchone()
            conn.commit()
    except Exception:
        pass

    return {"ai_feedback": ai_result, "student_stats": new_stats}


@app.post("/exercises/evaluate-speaking")
async def evaluate_speaking(
    student_id: str = Form(...),
    expected_sentence: str = Form(...),
    language: str = Form("fr"),
    age: int = Form(9),
    file: UploadFile = File(...),
):
    content = await file.read()
    alignment_result = transcribe_and_align_speech(
        audio_bytes=content,
        filename=file.filename or "speaking.webm",
        expected_sentence=expected_sentence,
        language=language,
        age=age,
    )
    return {"speaking_feedback": alignment_result}