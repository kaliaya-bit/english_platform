import hashlib
import hmac
import json
import os
import re
import secrets
import smtplib
import socket
import sqlite3
import urllib.request
from datetime import datetime, timedelta
from email.message import EmailMessage
from pathlib import Path

from dotenv import load_dotenv
from fastapi import BackgroundTasks, FastAPI, File, Form, HTTPException, Request, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, HTMLResponse, RedirectResponse, Response
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

from backend.ai_service import (
    evaluate_placement_test,
    evaluate_text_answer,
    generate_vocabulary_illustration,
    generate_lesson_pack,
    generate_level_assessment,
    synthesize_cartoon_voice,
    transcribe_and_align_speech,
)

load_dotenv()

app = FastAPI(title="Funglish — Primaire IA API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

BASE_DIR = Path(__file__).resolve().parent
FRONTEND_DIR = BASE_DIR.parent / "frontend"
DB_PATH = BASE_DIR / "funglish.db"


def get_lan_ip() -> str:
    """Récupère automatiquement l'adresse IP Wi-Fi locale du PC (ex: 192.168.1.26)."""
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except Exception:
        return "localhost"


def get_public_base_url(request: Request) -> str:
    """Construit une URL toujours accessible par les téléphones et PC du réseau."""
    env_url = os.getenv("PUBLIC_BASE_URL", "").strip().rstrip("/")
    if env_url:
        return env_url
    proto = request.headers.get("x-forwarded-proto") or request.url.scheme or "http"
    host = request.headers.get("x-forwarded-host") or request.headers.get("host") or request.url.netloc or ""
    if host.startswith("localhost") or host.startswith("127.0.0.1") or not host:
        port = host.split(":")[1] if ":" in host else "8000"
        return f"http://{get_lan_ip()}:{port}"
    return f"{proto}://{host}".rstrip("/")


@app.on_event("startup")
def show_network_url():
    lan_ip = get_lan_ip()
    print("\n" + "=" * 60)
    print("  FUNGLISH EST PRET !")
    print(f"  -> Sur ce PC        : http://localhost:8000")
    print(f"  -> Sur telephone/PC : http://{lan_ip}:8000")
    print("=" * 60 + "\n")


def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    conn = get_db()
    cur = conn.cursor()
    cur.execute(
        """
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT UNIQUE NOT NULL,
            password_hash TEXT NOT NULL,
            is_verified INTEGER DEFAULT 0,
            verification_token TEXT,
            token_expires_at TEXT,
            reset_code TEXT,
            reset_expires_at TEXT,
            full_name TEXT DEFAULT '',
            gender TEXT DEFAULT '',
            age INTEGER DEFAULT NULL,
            xp INTEGER DEFAULT 0,
            stars INTEGER DEFAULT 0,
            streak_days INTEGER DEFAULT 1,
            rewards INTEGER DEFAULT 0,
            progress_percent INTEGER DEFAULT 0,
            placement_test_done INTEGER DEFAULT 0,
            placement_level INTEGER DEFAULT NULL,
            placement_result_json TEXT,
            created_at TEXT NOT NULL
        )
        """
    )

    existing_cols = {row["name"] for row in cur.execute("PRAGMA table_info(users)").fetchall()}
    if "reset_code" not in existing_cols:
        cur.execute("ALTER TABLE users ADD COLUMN reset_code TEXT")
    if "reset_expires_at" not in existing_cols:
        cur.execute("ALTER TABLE users ADD COLUMN reset_expires_at TEXT")
    if "placement_test_done" not in existing_cols:
        cur.execute("ALTER TABLE users ADD COLUMN placement_test_done INTEGER DEFAULT 0")
    if "placement_level" not in existing_cols:
        cur.execute("ALTER TABLE users ADD COLUMN placement_level INTEGER DEFAULT NULL")
    if "placement_result_json" not in existing_cols:
        cur.execute("ALTER TABLE users ADD COLUMN placement_result_json TEXT")
    if "stars" not in existing_cols:
        cur.execute("ALTER TABLE users ADD COLUMN stars INTEGER DEFAULT 0")
        cur.execute("UPDATE users SET stars = COALESCE(xp, 0) % 50")
        cur.execute("UPDATE users SET rewards = MAX(COALESCE(rewards, 0), CAST(COALESCE(xp, 0) / 50 AS INTEGER))")
    else:
        cur.execute("UPDATE users SET stars = stars % 50 WHERE stars >= 50")

    cur.execute(
        """
        CREATE TABLE IF NOT EXISTS user_activity (
            email TEXT NOT NULL,
            activity_date TEXT NOT NULL,
            PRIMARY KEY (email, activity_date),
            FOREIGN KEY (email) REFERENCES users(email) ON DELETE CASCADE
        )
        """
    )
    cur.execute(
        """
        CREATE TABLE IF NOT EXISTS contact_messages (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            subject TEXT NOT NULL,
            message TEXT NOT NULL,
            created_at TEXT NOT NULL
        )
        """
    )
    conn.commit()
    conn.close()


init_db()


def hash_password(password: str) -> str:
    salt = secrets.token_hex(16)
    dk = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt.encode("utf-8"), 120_000)
    return f"{salt}${dk.hex()}"


def verify_password(password: str, stored: str) -> bool:
    try:
        salt, hex_hash = stored.split("$", 1)
        dk = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt.encode("utf-8"), 120_000)
        return hmac.compare_digest(dk.hex(), hex_hash)
    except Exception:
        return False


def format_user(row):
    return {
        "email": row["email"],
        "full_name": row["full_name"],
        "gender": row["gender"],
        "age": row["age"],
        "xp": row["xp"],
        "stars": row["stars"],
        "streak_days": row["streak_days"],
        "rewards": row["rewards"],
        "progress_percent": row["progress_percent"],
        "test_completed": row["placement_test_done"],
        "placement_level": row["placement_level"],
    }


def send_verification_email(to_email: str, token: str, base_url: str) -> bool:
    verify_link = f"{base_url}/api/auth/verify?token={token}"
    smtp_user = os.getenv("SMTP_EMAIL")
    smtp_pass = os.getenv("SMTP_APP_PASSWORD")

    if not smtp_user or not smtp_pass:
        print(f"\n[SMTP NON CONFIGURÉ DANS .env] Lien de vérification pour {to_email} :\n{verify_link}\n")
        return False

    msg = EmailMessage()
    msg["Subject"] = "Funglish - Vérifie ton adresse Gmail"
    msg["From"] = smtp_user
    msg["To"] = to_email
    msg.set_content(
        f"Bonjour !\n\nClique sur ce lien unique pour confirmer ton adresse Gmail sur Funglish :\n{verify_link}\n\nCe lien est valable 24 heures."
    )
    with smtplib.SMTP_SSL("smtp.gmail.com", 465) as server:
        server.login(smtp_user, smtp_pass)
        server.send_message(msg)
    return True


def send_reset_code_email(to_email: str, code: str) -> bool:
    smtp_user = os.getenv("SMTP_EMAIL")
    smtp_pass = os.getenv("SMTP_APP_PASSWORD")

    if not smtp_user or not smtp_pass:
        print(f"\n[SMTP NON CONFIGURÉ DANS .env] Code de réinitialisation pour {to_email} : {code}\n")
        return False

    msg = EmailMessage()
    msg["Subject"] = "Funglish - Code de réinitialisation (6 chiffres)"
    msg["From"] = smtp_user
    msg["To"] = to_email
    msg.set_content(
        f"Bonjour !\n\nVoici ton code à 6 chiffres pour réinitialiser ton mot de passe Funglish :\n\n{code}\n\nCe code est valable 15 minutes."
    )
    with smtplib.SMTP_SSL("smtp.gmail.com", 465) as server:
        server.login(smtp_user, smtp_pass)
        server.send_message(msg)
    return True


def send_contact_admin_email(sender_name: str, sender_email: str, subject: str, message: str) -> None:
    smtp_user = os.getenv("SMTP_EMAIL")
    smtp_pass = os.getenv("SMTP_APP_PASSWORD")
    admin_email = (os.getenv("ADMIN_EMAIL") or smtp_user or "").strip()

    if not smtp_user or not smtp_pass or not admin_email:
        print(
            f"\n[CONTACT ADMIN — SMTP/ADMIN NON CONFIGURÉ]\n"
            f"De : {sender_name} <{sender_email}>\n"
            f"Sujet : {subject}\n"
            f"Message :\n{message}\n"
        )
        return

    try:
        msg = EmailMessage()
        msg["Subject"] = f"[Funglish Contact] {subject.strip()}"
        msg["From"] = smtp_user
        msg["To"] = admin_email
        msg["Reply-To"] = sender_email.strip()
        msg.set_content(
            f"Nouveau message reçu sur Funglish :\n\n"
            f"Nom : {sender_name.strip()}\n"
            f"E-mail : {sender_email.strip()}\n"
            f"Sujet : {subject.strip()}\n\n"
            f"Message :\n{message.strip()}\n"
        )
        with smtplib.SMTP_SSL("smtp.gmail.com", 465) as server:
            server.login(smtp_user, smtp_pass)
            server.send_message(msg)
    except Exception as exc:
        print(f"[CONTACT ADMIN ERROR] {exc}")


class RegisterRequest(BaseModel):
    email: str
    password: str
    confirm_password: str


class ResendRequest(BaseModel):
    email: str


class GoogleAuthRequest(BaseModel):
    credential: str


class ProfileRequest(BaseModel):
    email: str
    full_name: str
    gender: str
    age: int


class PlacementTestRequest(BaseModel):
    email: str
    answers: dict[str, str]
    language: str = "fr"


class LoginRequest(BaseModel):
    email: str
    password: str


class ForgotPasswordRequest(BaseModel):
    email: str


class ResetPasswordRequest(BaseModel):
    email: str
    code: str
    new_password: str
    confirm_password: str


class ProgressRequest(BaseModel):
    email: str
    xp: int
    stars: int = 0
    rewards: int
    progress_percent: int


class ContactRequest(BaseModel):
    name: str
    email: str
    subject: str
    message: str


class TextEvalRequest(BaseModel):
    question: str
    student_answer: str
    expected_answer: str = ""
    weak_skills: list[str] | None = None
    language: str = "fr"
    age: int = 8
    level_order: int = 1
    mode: str = "normal"
    used_hint: bool = False


class LessonPackRequest(BaseModel):
    chapter_id: int
    lesson_order: int
    lesson_title: str
    level_order: int = 1
    age: int = 8
    language: str = "fr"


class LevelTestRequest(BaseModel):
    completed_level: int = 1
    age: int = 8
    language: str = "fr"


@app.post("/api/auth/register")
def register(payload: RegisterRequest, request: Request):
    email = payload.email.strip().lower()
    if not re.match(r"^[a-zA-Z0-9._%+-]+@gmail\.com$", email):
        raise HTTPException(status_code=400, detail="invalid_gmail")
    if len(payload.password) < 6:
        raise HTTPException(status_code=400, detail="weak_password")
    if payload.password != payload.confirm_password:
        raise HTTPException(status_code=400, detail="password_mismatch")

    conn = get_db()
    existing = conn.execute("SELECT * FROM users WHERE email = ?", (email,)).fetchone()
    if existing and existing["is_verified"] == 1:
        conn.close()
        raise HTTPException(status_code=400, detail="email_already_verified")

    token = secrets.token_urlsafe(32)
    expires = (datetime.utcnow() + timedelta(hours=24)).isoformat()
    pwd_hash = hash_password(payload.password)

    if existing:
        conn.execute(
            "UPDATE users SET password_hash=?, verification_token=?, token_expires_at=? WHERE email=?",
            (pwd_hash, token, expires, email),
        )
    else:
        conn.execute(
            """
            INSERT INTO users (email, password_hash, is_verified, verification_token, token_expires_at, created_at)
            VALUES (?, ?, 0, ?, ?, ?)
            """,
            (email, pwd_hash, token, expires, datetime.utcnow().isoformat()),
        )
    conn.commit()
    conn.close()

    base_url = get_public_base_url(request)
    try:
        sent = send_verification_email(email, token, base_url)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"smtp_error: {str(e)}")

    return {
        "status": "verification_sent",
        "email": email,
        "smtp_sent": sent,
        "dev_verify_url": None if sent else f"{base_url}/api/auth/verify?token={token}",
    }


@app.post("/api/auth/resend")
def resend_verification(payload: ResendRequest, request: Request):
    email = payload.email.strip().lower()
    conn = get_db()
    user = conn.execute("SELECT * FROM users WHERE email = ?", (email,)).fetchone()
    if not user:
        conn.close()
        raise HTTPException(status_code=404, detail="user_not_found")

    token = secrets.token_urlsafe(32)
    expires = (datetime.utcnow() + timedelta(hours=24)).isoformat()
    conn.execute(
        "UPDATE users SET verification_token=?, token_expires_at=? WHERE email=?",
        (token, expires, email),
    )
    conn.commit()
    conn.close()

    base_url = get_public_base_url(request)
    sent = send_verification_email(email, token, base_url)
    return {
        "status": "resent",
        "smtp_sent": sent,
        "dev_verify_url": None if sent else f"{base_url}/api/auth/verify?token={token}",
    }


@app.get("/api/auth/verify")
def verify_email(token: str, request: Request):
    conn = get_db()
    user = conn.execute("SELECT * FROM users WHERE verification_token = ?", (token,)).fetchone()
    if not user:
        conn.close()
        return HTMLResponse("<h2>Lien invalide ou déjà utilisé. Retourne sur Funglish pour continuer !</h2>", status_code=400)

    if datetime.utcnow() > datetime.fromisoformat(user["token_expires_at"]):
        conn.close()
        return HTMLResponse("<h2>Ce lien de vérification a expiré.</h2>", status_code=400)

    conn.execute("UPDATE users SET is_verified = 1, verification_token = NULL WHERE id = ?", (user["id"],))
    conn.commit()
    email = user["email"]
    conn.close()

    frontend_url = os.getenv("FRONTEND_URL", "").strip().rstrip("/")
    base_url = frontend_url or get_public_base_url(request)
    target = f"{base_url}/index.html?verified_email={email}"
    return RedirectResponse(url=target, status_code=302)


@app.get("/api/auth/status")
def check_status(email: str):
    conn = get_db()
    user = conn.execute("SELECT * FROM users WHERE email = ?", (email.strip().lower(),)).fetchone()
    conn.close()
    if not user:
        return {"verified": False}
    return {"verified": bool(user["is_verified"]), "user": format_user(user)}


@app.post("/api/auth/google")
def google_auth(payload: GoogleAuthRequest):
    try:
        url = f"https://oauth2.googleapis.com/tokeninfo?id_token={payload.credential}"
        with urllib.request.urlopen(url, timeout=8) as resp:
            info = json.loads(resp.read().decode("utf-8"))
    except Exception:
        raise HTTPException(status_code=401, detail="invalid_google_token")

    if not info.get("email") or str(info.get("email_verified")) != "true":
        raise HTTPException(status_code=401, detail="google_email_unverified")

    email = info["email"].strip().lower()
    conn = get_db()
    user = conn.execute("SELECT * FROM users WHERE email = ?", (email,)).fetchone()
    if not user:
        conn.execute(
            """
            INSERT INTO users (email, password_hash, is_verified, full_name, created_at)
            VALUES (?, ?, 1, ?, ?)
            """,
            (email, "GOOGLE_OAUTH_VERIFIED", info.get("given_name", ""), datetime.utcnow().isoformat()),
        )
        conn.commit()
        user = conn.execute("SELECT * FROM users WHERE email = ?", (email,)).fetchone()
    else:
        conn.execute("UPDATE users SET is_verified = 1 WHERE email = ?", (email,))
        conn.commit()
        user = conn.execute("SELECT * FROM users WHERE email = ?", (email,)).fetchone()

    conn.close()
    needs_profile = not bool(user["gender"] and user["age"])
    return {"status": "google_ok", "needs_profile": needs_profile, "user": format_user(user)}


@app.post("/api/auth/profile")
def save_profile(payload: ProfileRequest):
    if not payload.full_name.strip() or payload.gender not in ("girl", "boy") or payload.age < 4:
        raise HTTPException(status_code=400, detail="missing_fields")

    email = payload.email.strip().lower()
    conn = get_db()
    user = conn.execute("SELECT * FROM users WHERE email = ? AND is_verified = 1", (email,)).fetchone()
    if not user:
        conn.close()
        raise HTTPException(status_code=403, detail="unverified_user")

    conn.execute(
        "UPDATE users SET full_name = ?, gender = ?, age = ? WHERE email = ?",
        (payload.full_name.strip(), payload.gender, payload.age, email),
    )
    conn.commit()
    updated = conn.execute("SELECT * FROM users WHERE email = ?", (email,)).fetchone()
    conn.close()
    return {"status": "profile_saved", "user": format_user(updated)}


@app.post("/api/auth/placement-test")
def save_placement_test(payload: PlacementTestRequest):
    email = payload.email.strip().lower()
    conn = get_db()
    user = conn.execute("SELECT * FROM users WHERE email = ? AND is_verified = 1", (email,)).fetchone()
    if not user:
        conn.close()
        raise HTTPException(status_code=403, detail="unverified_user")

    question_ids = {str(question_id) for question_id in range(1, 13)}
    if not question_ids.issubset(payload.answers):
        conn.close()
        raise HTTPException(status_code=400, detail="placement_answers_incomplete")
    if user["placement_test_done"]:
        try:
            saved_result = json.loads(user["placement_result_json"] or "{}")
        except (TypeError, json.JSONDecodeError):
            saved_result = {"levelNumber": user["placement_level"]}
        conn.close()
        return {"status": "already_completed", **saved_result, "user": format_user(user)}

    answer_key = {
        "1": "cat",
        "2": "dog",
        "3": "lion",
        "4": "elephant",
        "5": "bird",
        "6": "done",
        "7": "duck",
        "8": "monkey",
        "10": "tiger",
        "11": "dolphins can swim in the sea",
    }

    def normalized_words(value: str) -> list[str]:
        return re.sub(r"[^a-z0-9\s']", "", value.lower()).split()

    correct_ids = set()
    for question_id, expected in answer_key.items():
        if " ".join(normalized_words(payload.answers.get(question_id, ""))) == expected:
            correct_ids.add(question_id)

    spoken_9 = set(normalized_words(payload.answers.get("9", "")))
    if {"i", "like", "rabbit"}.issubset(spoken_9):
        correct_ids.add("9")
    spoken_12 = set(normalized_words(payload.answers.get("12", "")))
    if {"my", "animal", "panda"}.issubset(spoken_12) and ({"favorite", "favourite"} & spoken_12):
        correct_ids.add("12")

    score = len(correct_ids)
    level_number = 1 if score <= 4 else 2 if score <= 8 else 3
    level_name = {1: "Beginner", 2: "Intermediate", 3: "Avancé"}[level_number]
    skill_questions = {
        "Vocabulary": ["1", "2", "4", "5", "6", "8"],
        "Listening": ["3", "5"],
        "Speaking": ["9", "12"],
        "Writing": ["7", "10"],
        "Reading": ["11"],
        "Grammar": ["10", "11"],
    }
    skill_scores = {
        skill: round(100 * sum(question_id in correct_ids for question_id in question_ids) / len(question_ids))
        for skill, question_ids in skill_questions.items()
    }
    unlocked_skills = ["Vocabulary", "Listening", "Speaking"]
    if level_number >= 2:
        unlocked_skills.append("Writing")
    if level_number >= 3:
        unlocked_skills.extend(["Reading", "Grammar"])
    correction_prompts = {
        "7": ("Écris le nom anglais du canard.", "La bonne réponse est « duck »."),
        "9": ("Dis la phrase demandée à voix haute.", "La phrase est « I like the rabbit ». Réécoute-la et répète-la tranquillement."),
        "10": ("Complète la phrase sur l'animal orange et noir.", "Le mot attendu est « tiger »."),
        "12": ("Lis la phrase sur ton animal préféré.", "Tu peux dire « My favorite animal is the panda »."),
    }
    corrections = [
        {
            "question": correction_prompts[question_id][0],
            "studentAnswer": payload.answers.get(question_id, ""),
            "correction": correction_prompts[question_id][1],
        }
        for question_id in correction_prompts
        if question_id not in correct_ids
    ]
    student_name = user["full_name"] or ("Explorateur" if payload.language == "fr" else "Learner")
    encouragement = (
        f"أحسنت يا {student_name}! واصل التعلّم خطوة بخطوة."
        if payload.language == "ar"
        else f"Well done, {student_name}! Keep learning one step at a time."
        if payload.language == "en"
        else f"Bravo {student_name} ! Continue à apprendre à ton rythme."
    )
    result = {
        "score": score,
        "total": 12,
        "level": level_name,
        "levelNumber": level_number,
        "unlockedSkills": unlocked_skills,
        "skillScores": skill_scores,
        "corrections": corrections,
        "encouragement": encouragement,
    }
    ai_result = evaluate_placement_test(
        student_name=user["full_name"] or "Explorateur",
        answers=payload.answers,
        raw_scores=skill_scores,
        score=score,
    )
    if isinstance(ai_result, dict):
        if isinstance(ai_result.get("corrections"), list):
            result["corrections"] = ai_result["corrections"][:6]
        if isinstance(ai_result.get("encouragement"), str):
            result["encouragement"] = ai_result["encouragement"]

    stored_result = {key: value for key, value in result.items() if key != "corrections"}
    stored_result["corrections"] = [
        {key: item[key] for key in ("question", "correction") if key in item}
        for item in result["corrections"]
        if isinstance(item, dict)
    ]

    conn.execute(
        "UPDATE users SET placement_test_done = 1, placement_level = ?, placement_result_json = ? WHERE email = ?",
        (level_number, json.dumps(stored_result, ensure_ascii=False), email),
    )
    conn.commit()
    updated = conn.execute("SELECT * FROM users WHERE email = ?", (email,)).fetchone()
    conn.close()
    return {"status": "placement_test_saved", **result, "user": format_user(updated)}


@app.post("/api/auth/login")
def login(payload: LoginRequest):
    email = payload.email.strip().lower()
    if not email or not payload.password:
        raise HTTPException(status_code=400, detail="required_fields")

    conn = get_db()
    user = conn.execute("SELECT * FROM users WHERE email = ?", (email,)).fetchone()
    conn.close()

    if not user:
        raise HTTPException(status_code=404, detail="account_not_found")
    if not verify_password(payload.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="wrong_password")
    if user["is_verified"] != 1:
        raise HTTPException(status_code=403, detail="email_not_verified")

    return {"status": "logged_in", "user": format_user(user)}


@app.post("/api/auth/forgot-password")
def forgot_password(payload: ForgotPasswordRequest):
    email = payload.email.strip().lower()
    if not email or not re.match(r"^[^@\s]+@[^@\s]+\.[^@\s]+$", email):
        raise HTTPException(status_code=400, detail="invalid_email")

    conn = get_db()
    user = conn.execute("SELECT * FROM users WHERE email = ?", (email,)).fetchone()
    if not user:
        conn.close()
        raise HTTPException(status_code=404, detail="account_not_found")

    if user["password_hash"] == "GOOGLE_OAUTH_VERIFIED":
        conn.close()
        raise HTTPException(status_code=400, detail="google_account_no_password")

    code = f"{secrets.randbelow(1_000_000):06d}"
    expires = (datetime.utcnow() + timedelta(minutes=15)).isoformat()

    conn.execute(
        "UPDATE users SET reset_code = ?, reset_expires_at = ? WHERE id = ?",
        (code, expires, user["id"]),
    )
    conn.commit()
    conn.close()

    try:
        sent = send_reset_code_email(email, code)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"smtp_error: {str(e)}")

    return {
        "status": "reset_code_sent",
        "email": email,
        "smtp_sent": sent,
        "dev_reset_code": None if sent else code,
    }


@app.post("/api/auth/reset-password")
def reset_password(payload: ResetPasswordRequest):
    email = payload.email.strip().lower()
    code = payload.code.strip()

    if not re.match(r"^\d{6}$", code):
        raise HTTPException(status_code=400, detail="invalid_code")
    if len(payload.new_password) < 6:
        raise HTTPException(status_code=400, detail="weak_password")
    if payload.new_password != payload.confirm_password:
        raise HTTPException(status_code=400, detail="password_mismatch")

    conn = get_db()
    user = conn.execute("SELECT * FROM users WHERE email = ?", (email,)).fetchone()
    if not user:
        conn.close()
        raise HTTPException(status_code=404, detail="account_not_found")

    if not user["reset_code"] or not user["reset_expires_at"]:
        conn.close()
        raise HTTPException(status_code=400, detail="invalid_or_wrong_code")

    if datetime.utcnow() > datetime.fromisoformat(user["reset_expires_at"]):
        conn.execute("UPDATE users SET reset_code = NULL, reset_expires_at = NULL WHERE id = ?", (user["id"],))
        conn.commit()
        conn.close()
        raise HTTPException(status_code=400, detail="code_expired")

    if not hmac.compare_digest(code, str(user["reset_code"])):
        conn.close()
        raise HTTPException(status_code=400, detail="invalid_or_wrong_code")

    new_hash = hash_password(payload.new_password)
    conn.execute(
        """
        UPDATE users
        SET password_hash = ?, is_verified = 1, reset_code = NULL, reset_expires_at = NULL
        WHERE id = ?
        """,
        (new_hash, user["id"]),
    )
    conn.commit()
    conn.close()

    return {"status": "password_reset_ok", "email": email}


@app.post("/api/auth/progress")
def update_progress(payload: ProgressRequest):
    email = payload.email.strip().lower()
    conn = get_db()
    conn.execute(
        "UPDATE users SET xp = ?, stars = ?, rewards = ?, progress_percent = ? WHERE email = ?",
        (payload.xp, payload.stars, payload.rewards, payload.progress_percent, email),
    )
    conn.commit()
    conn.close()
    return {"status": "saved"}


class ActivityRequest(BaseModel):
    email: str
    activity_date: str


@app.get("/api/auth/activity")
def get_activity(email: str, year: int, month: int, today: str | None = None):
    normalized_email = email.strip().lower()
    try:
        month_start = datetime(year, month, 1).date()
        next_month = datetime(year + (month == 12), 1 if month == 12 else month + 1, 1).date()
    except ValueError:
        raise HTTPException(status_code=400, detail="invalid_month")
    conn = get_db()
    user = conn.execute("SELECT email FROM users WHERE email = ? AND is_verified = 1", (normalized_email,)).fetchone()
    if not user:
        conn.close()
        raise HTTPException(status_code=404, detail="user_not_found")
    dates = [row[0] for row in conn.execute(
        "SELECT activity_date FROM user_activity WHERE email = ? AND activity_date >= ? AND activity_date < ? ORDER BY activity_date",
        (normalized_email, month_start.isoformat(), next_month.isoformat()),
    ).fetchall()]
    all_dates = {row[0] for row in conn.execute("SELECT activity_date FROM user_activity WHERE email = ?", (normalized_email,)).fetchall()}
    conn.close()
    try:
        current_day = datetime.strptime(today, "%Y-%m-%d").date() if today else datetime.now().date()
    except ValueError:
        raise HTTPException(status_code=400, detail="invalid_today")
    streak = 0
    cursor = current_day if current_day.isoformat() in all_dates else current_day - timedelta(days=1)
    while cursor.isoformat() in all_dates:
        streak += 1
        cursor -= timedelta(days=1)
    return {
        "email": normalized_email,
        "year": year,
        "month": month,
        "activity_dates": dates,
        "streak_days": streak,
        "total_days": len(all_dates),
    }


@app.post("/api/auth/activity")
def record_activity(payload: ActivityRequest):
    email = payload.email.strip().lower()
    try:
        activity_date = datetime.strptime(payload.activity_date, "%Y-%m-%d").date()
    except ValueError:
        raise HTTPException(status_code=400, detail="invalid_activity_date")
    if activity_date > datetime.now().date():
        raise HTTPException(status_code=400, detail="activity_date_in_future")
    conn = get_db()
    user = conn.execute("SELECT email FROM users WHERE email = ? AND is_verified = 1", (email,)).fetchone()
    if not user:
        conn.close()
        raise HTTPException(status_code=404, detail="user_not_found")
    conn.execute("INSERT OR IGNORE INTO user_activity (email, activity_date) VALUES (?, ?)", (email, activity_date.isoformat()))
    conn.commit()
    conn.close()
    return {"status": "recorded", "activity_date": activity_date.isoformat()}


@app.post("/api/contact")
def submit_contact(payload: ContactRequest, background_tasks: BackgroundTasks):
    name = payload.name.strip()
    email = payload.email.strip().lower()
    subject = payload.subject.strip()
    message = payload.message.strip()

    if not name or not subject or not message:
        raise HTTPException(status_code=400, detail="required_fields")
    if not re.match(r"^[^@\s]+@[^@\s]+\.[^@\s]+$", email):
        raise HTTPException(status_code=400, detail="invalid_email")

    conn = get_db()
    conn.execute(
        "INSERT INTO contact_messages (name, email, subject, message, created_at) VALUES (?, ?, ?, ?, ?)",
        (name, email, subject, message, datetime.utcnow().isoformat()),
    )
    conn.commit()
    conn.close()

    background_tasks.add_task(send_contact_admin_email, name, email, subject, message)
    return {"status": "received"}


# === ROUTES IA ===

@app.post("/api/ai/speak")
async def evaluate_speech_endpoint(
    audio: UploadFile = File(...),
    expected_sentence: str = Form(...),
    language: str = Form("fr"),
    age: int = Form(8),
):
    audio_bytes = await audio.read()
    if not audio_bytes:
        raise HTTPException(status_code=400, detail="empty_audio")
    try:
        return transcribe_and_align_speech(
            audio_bytes=audio_bytes,
            filename=audio.filename or "speaking.webm",
            expected_sentence=expected_sentence,
            language=language,
            age=age,
        )
    except Exception as exc:
        print(f"[SPEECH ANALYSIS ERROR] {type(exc).__name__}: {exc}")
        raise HTTPException(status_code=503, detail="speech_provider_unavailable") from exc


@app.get("/api/ai/tts")
def tts_endpoint(text: str, character_id: str = "girl_pigtails", lang: str = "en", slow: bool = False):
    audio_bytes = synthesize_cartoon_voice(text=text, character_id=character_id, lang=lang, slow=slow)
    return Response(content=audio_bytes, media_type="audio/mpeg")


@app.get("/api/ai/vocabulary-image")
def vocabulary_image_endpoint(word: str):
    clean_word = re.sub(r"\s+", " ", word.strip())
    if not clean_word or len(clean_word) > 60 or not re.fullmatch(r"[A-Za-z][A-Za-z '\-]*", clean_word):
        raise HTTPException(status_code=400, detail="invalid_vocabulary_word")

    cache_dir = FRONTEND_DIR / "assets" / "generated_vocabulary"
    cache_dir.mkdir(parents=True, exist_ok=True)
    cache_key = hashlib.sha256(clean_word.casefold().encode("utf-8")).hexdigest()[:32]
    image_path = cache_dir / f"{cache_key}.png"
    if not image_path.exists():
        try:
            image_bytes = generate_vocabulary_illustration(clean_word)
            image_path.write_bytes(image_bytes)
        except Exception as exc:
            print(f"[VOCAB IMAGE ERROR] {type(exc).__name__}: {exc}")
            raise HTTPException(status_code=503, detail="vocabulary_image_generation_unavailable") from exc
    return FileResponse(image_path, media_type="image/png", headers={"Cache-Control": "public, max-age=31536000, immutable"})


@app.post("/api/ai/evaluate-text")
def evaluate_text_endpoint(payload: TextEvalRequest):
    return evaluate_text_answer(
        question=payload.question,
        student_answer=payload.student_answer,
        expected_answer=payload.expected_answer,
        weak_skills=payload.weak_skills,
        language=payload.language,
        age=payload.age,
        level_order=payload.level_order,
        mode=payload.mode,
        used_hint=payload.used_hint,
    )


@app.post("/api/ai/lesson-pack")
def lesson_pack_endpoint(payload: LessonPackRequest):
    return generate_lesson_pack(
        chapter_id=payload.chapter_id,
        lesson_order=payload.lesson_order,
        lesson_title=payload.lesson_title,
        level_order=payload.level_order,
        age=payload.age,
        language=payload.language,
    )


@app.post("/api/ai/level-test")
def level_test_endpoint(payload: LevelTestRequest):
    return generate_level_assessment(
        completed_level=payload.completed_level,
        age=payload.age,
        language=payload.language,
    )


if FRONTEND_DIR.exists():
    app.mount("/", StaticFiles(directory=str(FRONTEND_DIR), html=True), name="frontend")
