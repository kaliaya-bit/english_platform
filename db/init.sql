CREATE DATABASE primaire_ia_db WITH ENCODING = 'UTF8';
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE levels (
    id SERIAL PRIMARY KEY,
    code VARCHAR(20) NOT NULL UNIQUE CHECK (code IN ('beginner', 'intermediate', 'advanced')),
    label VARCHAR(50) NOT NULL,
    display_order SMALLINT NOT NULL UNIQUE CHECK (display_order BETWEEN 1 AND 3),
    allowed_skills TEXT[] NOT NULL,
    unlock_background_url TEXT
);

INSERT INTO levels (code, label, display_order, allowed_skills, unlock_background_url) VALUES
    ('beginner',     'Débutant',      1, ARRAY['vocabulary', 'listening', 'speaking'], '/assets/backgrounds/level1_complete.jpg'),
    ('intermediate', 'Intermédiaire', 2, ARRAY['vocabulary', 'listening', 'speaking', 'writing'], '/assets/backgrounds/level2_complete.jpg'),
    ('advanced',     'Avancé',        3, ARRAY['vocabulary', 'listening', 'speaking', 'writing', 'reading', 'grammar'], '/assets/backgrounds/level3_complete.jpg')
ON CONFLICT (code) DO NOTHING;

-- ============================================================================
-- 2. COMPTES ÉLÈVES, PROFIL ENFANT & VÉRIFICATION GMAIL UNIQUE
-- ============================================================================
CREATE TABLE students (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) NOT NULL UNIQUE,
    auth_provider VARCHAR(20) NOT NULL CHECK (auth_provider IN ('gmail_password', 'google_oauth')),
    email_verified BOOLEAN NOT NULL DEFAULT FALSE,
    password_hash VARCHAR(255),
    google_sub VARCHAR(255) UNIQUE,

    -- Configuration du profil enfant (Étape 1 & Étape 3)
    interface_lang VARCHAR(5) NOT NULL DEFAULT 'fr' CHECK (interface_lang IN ('fr', 'ar', 'en')),
    chosen_name VARCHAR(60) NOT NULL CHECK (char_length(trim(chosen_name)) > 0),
    age SMALLINT CHECK (age IS NULL OR (age BETWEEN 5 AND 14)),
    gender VARCHAR(10) CHECK (gender IN ('girl', 'boy')),
    universe_type VARCHAR(15) GENERATED ALWAYS AS (
        CASE
            WHEN gender = 'girl' THEN 'palace'
            WHEN gender = 'boy'  THEN 'stadium'
            ELSE NULL
        END
    ) STORED,
    avatar_code VARCHAR(80),

    -- Niveau & Test initial (attribué silencieusement sans afficher l'étiquette brute)
    current_level_id INT REFERENCES levels(id) ON DELETE SET NULL,
    placement_score NUMERIC(5,2) CHECK (placement_score IS NULL OR (placement_score >= 0 AND placement_score <= 100)),
    placement_completed_at TIMESTAMPTZ,

    -- Gamification : Points, Jours consécutifs, Feuilles (filles) & Ballons (garçons)
    xp_points INT NOT NULL DEFAULT 0 CHECK (xp_points >= 0),
    leaves_count INT NOT NULL DEFAULT 0 CHECK (leaves_count >= 0),
    balls_count INT NOT NULL DEFAULT 0 CHECK (balls_count >= 0),
    streak_days INT NOT NULL DEFAULT 0 CHECK (streak_days >= 0),
    last_active_date DATE,

    -- Préférences UI & Musique d'ambiance
    ui_preferences JSONB NOT NULL DEFAULT '{
        "music_enabled": true,
        "music_volume": 0.25,
        "current_background": "/assets/backgrounds/default.jpg"
    }'::jsonb,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT chk_auth_credentials CHECK (
        (auth_provider = 'gmail_password' AND password_hash IS NOT NULL)
        OR
        (auth_provider = 'google_oauth' AND google_sub IS NOT NULL AND email_verified = TRUE)
    ),
    CONSTRAINT chk_placement_state CHECK (
        placement_completed_at IS NULL OR current_level_id IS NOT NULL
    )
);

CREATE TABLE otp_codes (
    id BIGSERIAL PRIMARY KEY,
    email VARCHAR(255) NOT NULL,
    code_hash VARCHAR(255) NOT NULL,
    expires_at TIMESTAMPTZ NOT NULL,
    used_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT chk_otp_expires_after_created CHECK (expires_at > created_at)
);

CREATE INDEX idx_otp_codes_email_active ON otp_codes(email, expires_at) WHERE used_at IS NULL;

-- ============================================================================
-- 3. TEST DE POSITIONNEMENT INITIAL (COURT & EXÉCUTÉ UNE SEULE FOIS)
-- ============================================================================
CREATE TABLE placement_questions (
    id SERIAL PRIMARY KEY,
    question_order SMALLINT NOT NULL UNIQUE,
    skill_tested VARCHAR(20) NOT NULL CHECK (skill_tested IN ('vocabulary', 'listening', 'speaking', 'writing', 'reading', 'grammar')),
    target_level_code VARCHAR(20) NOT NULL REFERENCES levels(code) ON DELETE CASCADE,
    ui_format VARCHAR(30) NOT NULL DEFAULT 'swipe_card', -- ex: swipe_card, mcq_vocab, listen_and_choose
    prompt_text TEXT NOT NULL,
    media_url TEXT,
    options_json JSONB NOT NULL DEFAULT '{}'::jsonb,
    correct_answer TEXT NOT NULL,
    points SMALLINT NOT NULL DEFAULT 10 CHECK (points > 0)
);

CREATE TABLE placement_attempts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id UUID NOT NULL UNIQUE REFERENCES students(id) ON DELETE CASCADE,
    total_score NUMERIC(5,2) NOT NULL CHECK (total_score >= 0 AND total_score <= 100),
    scores_by_level_json JSONB NOT NULL DEFAULT '{}'::jsonb,
    answers_json JSONB NOT NULL DEFAULT '[]'::jsonb,
    assigned_level_id INT NOT NULL REFERENCES levels(id),
    completed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- 4. CONTENU PÉDAGOGIQUE : 3 NIVEAUX • 9 CHAPITRES • 27 LEÇONS • ÉTAPES (≤ 6 PAGES)
-- ============================================================================
CREATE TABLE chapters (
    id SERIAL PRIMARY KEY,
    level_id INT NOT NULL REFERENCES levels(id) ON DELETE CASCADE,
    chapter_order SMALLINT NOT NULL CHECK (chapter_order BETWEEN 1 AND 3),
    title VARCHAR(120) NOT NULL,
    theme_background_url TEXT NOT NULL,
    unlock_mechanism VARCHAR(20) NOT NULL DEFAULT 'direct' CHECK (unlock_mechanism IN ('direct', 'key_or_goal')),
    UNIQUE (level_id, chapter_order)
);

CREATE TABLE lessons (
    id SERIAL PRIMARY KEY,
    chapter_id INT NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
    lesson_order SMALLINT NOT NULL CHECK (lesson_order BETWEEN 1 AND 3),
    title VARCHAR(120) NOT NULL,
    avatar_intro_json JSONB NOT NULL DEFAULT '{}'::jsonb, -- vocabulaire (mot + photo + traduction) & grammaire (exemple + image)
    points_reward SMALLINT NOT NULL DEFAULT 12 CHECK (points_reward > 0),
    leaves_reward SMALLINT NOT NULL DEFAULT 3 CHECK (leaves_reward >= 0),
    balls_reward SMALLINT NOT NULL DEFAULT 3 CHECK (balls_reward >= 0),
    UNIQUE (chapter_id, lesson_order)
);

CREATE TABLE activities (
    id SERIAL PRIMARY KEY,
    lesson_id INT NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
    skill VARCHAR(20) NOT NULL CHECK (skill IN ('vocabulary', 'listening', 'speaking', 'writing', 'reading', 'grammar')),
    step_order SMALLINT NOT NULL CHECK (step_order BETWEEN 1 AND 6),
    page_number SMALLINT NOT NULL CHECK (page_number BETWEEN 1 AND 6), -- max 6 pages web par étape
    exercise_type VARCHAR(40) NOT NULL, -- mcq_vocab, matching_pairs, odd_one_out, listen_and_choose, repeat_after_audio, etc.
    is_beginner_review BOOLEAN NOT NULL DEFAULT FALSE, -- TRUE quand une notion Beginner est révisée en Intermediate
    instruction_json JSONB NOT NULL DEFAULT '{}'::jsonb, -- consignes en fr / ar / en
    content_json JSONB NOT NULL DEFAULT '{}'::jsonb,     -- mots, images, audio_url, cris d'animaux, réponses attendues
    base_points SMALLINT NOT NULL DEFAULT 10 CHECK (base_points > 0),
    hint_penalty SMALLINT NOT NULL DEFAULT 2 CHECK (hint_penalty >= 0),
    UNIQUE (lesson_id, skill, page_number)
);

CREATE INDEX idx_activities_lesson_step ON activities(lesson_id, step_order, page_number);

-- ============================================================================
-- 5. SUIVI DE PROGRESSION, DÉBLOCAGE PORTES/BUTS, REMÉDIATION & REPRISE EXACTE
-- ============================================================================
CREATE TABLE student_chapter_unlocks (
    student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    chapter_id INT NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
    status VARCHAR(20) NOT NULL DEFAULT 'locked' CHECK (status IN ('locked', 'unlocked', 'completed')),
    key_collected BOOLEAN NOT NULL DEFAULT FALSE, -- Palais (filles)
    goal_scored BOOLEAN NOT NULL DEFAULT FALSE,   -- Terrain (garçons)
    unlocked_at TIMESTAMPTZ,
    completed_at TIMESTAMPTZ,
    PRIMARY KEY (student_id, chapter_id)
);

CREATE TABLE student_progress (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    lesson_id INT NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
    current_activity_id INT REFERENCES activities(id) ON DELETE SET NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'remediation', 'completed')),
    is_current_resume_point BOOLEAN NOT NULL DEFAULT FALSE,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (student_id, lesson_id)
);

-- Garantit un seul point de reprise actif par élève
CREATE UNIQUE INDEX idx_one_resume_point_per_student
    ON student_progress(student_id)
    WHERE is_current_resume_point = TRUE;

CREATE TABLE activity_attempts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    activity_id INT NOT NULL REFERENCES activities(id) ON DELETE CASCADE,
    student_answer TEXT,
    audio_url TEXT,
    is_correct BOOLEAN NOT NULL DEFAULT FALSE,
    was_skipped BOOLEAN NOT NULL DEFAULT FALSE,        -- bouton Skip sur les audios
    needs_remediation BOOLEAN NOT NULL DEFAULT FALSE,  -- TRUE si faux ou skippé (rejoué en fin de leçon)
    hints_used SMALLINT NOT NULL DEFAULT 0 CHECK (hints_used >= 0),
    points_earned SMALLINT NOT NULL DEFAULT 0 CHECK (points_earned >= 0),
    ai_feedback_json JSONB NOT NULL DEFAULT '{}'::jsonb, -- mots soulignés en rouge, explication IA, variante générée
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_attempts_remediation
    ON activity_attempts(student_id, activity_id)
    WHERE needs_remediation = TRUE;

-- ============================================================================
-- 6. GAMIFICATION HEBDOMADAIRE (GRAPHE PROFIL) & QUOTE OF THE DAY
-- ============================================================================
CREATE TABLE daily_rewards_log (
    student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    reward_date DATE NOT NULL DEFAULT CURRENT_DATE,
    leaves_earned INT NOT NULL DEFAULT 0 CHECK (leaves_earned >= 0),
    balls_earned INT NOT NULL DEFAULT 0 CHECK (balls_earned >= 0),
    points_earned INT NOT NULL DEFAULT 0 CHECK (points_earned >= 0),
    PRIMARY KEY (student_id, reward_date)
);

CREATE TABLE quotes_of_the_day (
    id SERIAL PRIMARY KEY,
    quote_en TEXT NOT NULL,
    translation_fr TEXT NOT NULL,
    translation_ar TEXT NOT NULL,
    author VARCHAR(80),
    illustration_url TEXT,
    audio_url TEXT
);

-- ============================================================================
-- 7. INSERTION INITIALE DES 9 CHAPITRES ET 27 LEÇONS DU PROGRAMME
-- ============================================================================
INSERT INTO chapters (id, level_id, chapter_order, title, theme_background_url, unlock_mechanism) VALUES
    (1, 1, 1, 'Greetings, Numbers & Colors', '/assets/bg/ch1_greetings.jpg', 'direct'),
    (2, 1, 2, 'School & Classroom',          '/assets/bg/ch2_school.jpg',    'key_or_goal'),
    (3, 1, 3, 'Family & Animals',            '/assets/bg/ch3_animals.jpg',   'key_or_goal'),
    (4, 2, 1, 'Daily Routines & Time',       '/assets/bg/ch4_routine.jpg',   'direct'),
    (5, 2, 2, 'Clothes, Body & Feelings',    '/assets/bg/ch5_clothes.jpg',   'key_or_goal'),
    (6, 2, 3, 'Home, Town & Directions',     '/assets/bg/ch6_town.jpg',      'key_or_goal'),
    (7, 3, 1, 'Jobs, Hobbies & Communication','/assets/bg/ch7_jobs.jpg',     'direct'),
    (8, 3, 2, 'Food, Health & Environment',  '/assets/bg/ch8_nature.jpg',    'key_or_goal'),
    (9, 3, 3, 'Travel, Holidays & World Culture','/assets/bg/ch9_travel.jpg','key_or_goal')
ON CONFLICT (id) DO NOTHING;

INSERT INTO lessons (chapter_id, lesson_order, title) VALUES
    -- Niveau 1 : Beginner
    (1, 1, 'Alphabet & Numbers (1 to 10)'),
    (1, 2, 'Hello & Goodbye'),
    (1, 3, 'Colors & Shapes'),
    (2, 1, 'School Things'),
    (2, 2, 'Classroom Actions'),
    (2, 3, 'Days of the Week'),
    (3, 1, 'My Family'),
    (3, 2, 'Farm & Pet Animals'),
    (3, 3, 'I Like / I Don''t Like'),
    -- Niveau 2 : Intermediate
    (4, 1, 'Morning Routine'),
    (4, 2, 'Telling the Time'),
    (4, 3, 'After School Activities'),
    (5, 1, 'Parts of the Body'),
    (5, 2, 'Clothes & Weather'),
    (5, 3, 'How Do You Feel?'),
    (6, 1, 'Rooms & Furniture'),
    (6, 2, 'Places in Town'),
    (6, 3, 'Prepositions & Directions'),
    -- Niveau 3 : Avancé (5e année primaire)
    (7, 1, 'Jobs & Occupations'),
    (7, 2, 'Hobbies & Talents'),
    (7, 3, 'Introducing Yourself & Others'),
    (8, 1, 'Healthy Food & Meals'),
    (8, 2, 'At the Market & Shopping'),
    (8, 3, 'Protecting Nature'),
    (9, 1, 'Means of Transport'),
    (9, 2, 'Holidays & Weather Abroad'),
    (9, 3, 'Talking About a Trip')
ON CONFLICT (chapter_id, lesson_order) DO NOTHING;