import hashlib
import hmac
import os
import re
import secrets
import smtplib
import sqlite3
import urllib.request
import json
from datetime import datetime, timedelta
from email.message import EmailMessage
from pathlib import Path

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import HTMLResponse
from pydantic import BaseModel

load_dotenv()

app = FastAPI(title="Funglish API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DB_PATH = Path(__file__).resolve().parent / "funglish.db"
FRONTEND_URL = os.getenv("FRONTEND_URL", "http://192.168.1.26:5500/frontend/index.html")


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
            full_name TEXT DEFAULT '',
            gender TEXT DEFAULT '',
            age INTEGER DEFAULT NULL,
            xp INTEGER DEFAULT 0,
            streak_days INTEGER DEFAULT 1,
            rewards INTEGER DEFAULT 0,
            progress_percent INTEGER DEFAULT 0,
            created_at TEXT NOT NULL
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
        "streak_days": row["streak_days"],
        "rewards": row["rewards"],
        "progress_percent": row["progress_percent"],
    }


def send_verification_email(to_email: str, token: str) -> bool:
    verify_link = f"http://192.168.1.26:8000/api/auth/verify?token={token}"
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


class LoginRequest(BaseModel):
    email: str
    password: str


class ProgressRequest(BaseModel):
    email: str
    xp: int
    rewards: int
    progress_percent: int


class ContactRequest(BaseModel):
    name: str
    email: str
    subject: str
    message: str


@app.post("/api/auth/register")
def register(payload: RegisterRequest):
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

    try:
        sent = send_verification_email(email, token)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"smtp_error: {str(e)}")

    return {
        "status": "verification_sent",
        "email": email,
        "smtp_sent": sent,
        "dev_verify_url": None if sent else f"http://192.168.1.26:8000/api/auth/verify?token={token}",
    }


@app.post("/api/auth/resend")
def resend_verification(payload: ResendRequest):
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

    sent = send_verification_email(email, token)
    return {
        "status": "resent",
        "smtp_sent": sent,
        "dev_verify_url": None if sent else f"http://192.168.1.26:8000/api/auth/verify?token={token}",
    }


@app.get("/api/auth/verify", response_class=HTMLResponse)
def verify_email(token: str):
    conn = get_db()
    user = conn.execute("SELECT * FROM users WHERE verification_token = ?", (token,)).fetchone()
    if not user:
        conn.close()
        return HTMLResponse("<h2>Lien invalide ou expiré.</h2>", status_code=400)

    if datetime.utcnow() > datetime.fromisoformat(user["token_expires_at"]):
        conn.close()
        return HTMLResponse("<h2>Ce lien de vérification a expiré.</h2>", status_code=400)

    conn.execute("UPDATE users SET is_verified = 1, verification_token = NULL WHERE id = ?", (user["id"],))
    conn.commit()
    email = user["email"]
    conn.close()

    sep = "&" if "?" in FRONTEND_URL else "?"
    target = f"{FRONTEND_URL}{sep}verified_email={email}"
    return HTMLResponse(
        f"""
        <html><body style="font-family:sans-serif;text-align:center;padding:40px;background:#eef6fb;">
        <h2>Adresse Gmail confirmée avec succès !</h2>
        <p>Redirection vers la création de ton profil Funglish...</p>
        <script>window.location.href = "{target}";</script>
        </body></html>
        """
    )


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
    # Vérification authentique du jeton Google Identity Services auprès de Google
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


@app.post("/api/auth/progress")
def update_progress(payload: ProgressRequest):
    email = payload.email.strip().lower()
    conn = get_db()
    conn.execute(
        "UPDATE users SET xp = ?, rewards = ?, progress_percent = ? WHERE email = ?",
        (payload.xp, payload.rewards, payload.progress_percent, email),
    )
    conn.commit()
    conn.close()
    return {"status": "saved"}


@app.post("/api/contact")
def submit_contact(payload: ContactRequest):
    if not payload.name.strip() or not payload.subject.strip() or not payload.message.strip():
        raise HTTPException(status_code=400, detail="required_fields")
    if not re.match(r"^[^@\s]+@[^@\s]+\.[^@\s]+$", payload.email.strip()):
        raise HTTPException(status_code=400, detail="invalid_email")

    conn = get_db()
    conn.execute(
        "INSERT INTO contact_messages (name, email, subject, message, created_at) VALUES (?, ?, ?, ?, ?)",
        (payload.name.strip(), payload.email.strip(), payload.subject.strip(), payload.message.strip(), datetime.utcnow().isoformat()),
    )
    conn.commit()
    conn.close()
    return {"status": "received"}