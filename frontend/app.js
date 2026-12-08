const API_URL = "http://127.0.0.1:8000";

// ============================================================================
// 1. DICTIONNAIRE MONOLINGUE STRICT (Zéro mélange de langues)
// ============================================================================
const I18N = {
  fr: {
    dir: "ltr",
    tab_login: "Se connecter",
    tab_register: "Créer un compte",
    login_title: "Bon retour sur Lumina Kids !",
    register_title: "Crée ton compte explorateur",
    identifier_label: "Gmail ou nom d'utilisateur",
    password_label: "Mot de passe",
    btn_login: "Se connecter",
    btn_register: "Continuer vers mon profil",
    or_text: "ou",
    btn_google: "Continuer avec Google",
    profile_title: "Personnalise ton aventure",
    name_label: "Ton prénom",
    age_label: "Ton âge",
    gender_label: "Choisis ton univers",
    girl_world_name: "Palais de Cristal (Fille)",
    girl_world_desc: "Escalier royal, portes à clés d'or et fleurs magiques",
    boy_world_name: "Arène des Champions (Garçon)",
    boy_world_desc: "Parcours de stades, tirs au but et ballons d'or",
    companion_label: "Choisis ton accompagnant",
    btn_start_test: "Commencer le mini-test",
    btn_learn: "Apprendre",
    btn_skip: "Passer",
    btn_know: "Je connais",
    quote_label: "Citation du jour",
    quote_tr: "Chaque petit pas en anglais t'emmène très loin !",
    listen_en: "Écouter en anglais",
    btn_speak: "Parler",
    btn_hint: "Indice (-2 pts)",
    btn_verify: "Vérifier ma réponse",
    correct_answer_label: "Réponse correcte :",
    btn_continue: "Continuer",
    weekly_chart_title: "Progression de la semaine",
    btn_close: "Fermer",
    placeholder_answer: "Écris ou dicte ta réponse en anglais ici...",
    floor_label: "Étage",
    chapter_label: "Chapitre",
    locked_label: "Verrouillé",
    key_ready: "Clé prête ! Termine les 3 leçons du chapitre actif",
    welcome_test: (name, comp) => `Bienvenue ${name} ! Je suis ${comp}. Faisons 3 petites cartes avant d'ouvrir ton monde !`,
    world_guide: (name) => `Bravo ${name} ! Choisis une leçon ouverte pour faire grandir tes étoiles.`,
    chapter_unlocked_msg: (ch) => `Merveilleux ! La clé a ouvert le Chapitre ${ch} !`,
    remediation_msg: "Reprenons ensemble les questions passées ou ratées pour valider la leçon !",
    fb_great: "Fantastique !",
    fb_retry: "Presque ! On le refera ensemble à la fin.",
  },
  ar: {
    dir: "rtl",
    tab_login: "تسجيل الدخول",
    tab_register: "إنشاء حساب جديد",
    login_title: "مرحباً بعودتك إلى لومينا كيدز!",
    register_title: "أنشئ حسابك الجديد",
    identifier_label: "البريد الإلكتروني أو اسم المستخدم",
    password_label: "كلمة المرور",
    btn_login: "دخول",
    btn_register: "المتابعة لإعداد الملف",
    or_text: "أو",
    btn_google: "المتابعة باستخدام جوجل",
    profile_title: "خصّص مغامرتك",
    name_label: "اسمك",
    age_label: "عمرك",
    gender_label: "اختر عالمك",
    girl_world_name: "قصر الكريستال (للبنات)",
    girl_world_desc: "درج ملكي، أبواب بمفاتيح ذهبية وزهور سحرية",
    boy_world_name: "ساحة الأبطال (للأولاد)",
    boy_world_desc: "ملاعب متدرجة، ركلات أهداف وكرات ذهبية",
    companion_label: "اختر رفيقك المفضل",
    btn_start_test: "ابدأ الاختبار القصير",
    btn_learn: "أريد تعلّمه",
    btn_skip: "تخطي",
    btn_know: "أعرفه",
    quote_label: "حكمة اليوم",
    quote_tr: "كل خطوة صغيرة في اللغة الإنجليزية تأخذك بعيداً!",
    listen_en: "استمع بالإنجليزية",
    btn_speak: "تحدّث",
    btn_hint: "تلميح (-2 نقاط)",
    btn_verify: "تحقّق من إجابتي",
    correct_answer_label: "الإجابة الصحيحة:",
    btn_continue: "متابعة",
    weekly_chart_title: "تقدّمك خلال الأسبوع",
    btn_close: "إغلاق",
    placeholder_answer: "اكتب أو انطق إجابتك بالإنجليزية هنا...",
    floor_label: "الطابق",
    chapter_label: "الفصل",
    locked_label: "مغلق",
    key_ready: "المفتاح جاهز! أكمل الدروس الثلاثة لفتح الباب التالي",
    welcome_test: (name, comp) => `مرحباً يا ${name}! أنا ${comp}. لنلعب 3 بطاقات سريعة قبل دخول عالمك!`,
    world_guide: (name) => `أحسنت يا ${name}! اختر درساً مفتوحاً لتبدأ المغامرة.`,
    chapter_unlocked_msg: (ch) => `رائع! المفتاح فتح الفصل ${ch}!`,
    remediation_msg: "لنراجع معاً الأسئلة التي تخطيتها أو أخطأت فيها لإتمام الدرس!",
    fb_great: "ممتاز جداً!",
    fb_retry: "قريب جداً! سنعيدها معاً في نهاية الدرس.",
  },
  en: {
    dir: "ltr",
    tab_login: "Sign In",
    tab_register: "Create Account",
    login_title: "Welcome back to Lumina Kids!",
    register_title: "Create your explorer account",
    identifier_label: "Gmail or username",
    password_label: "Password",
    btn_login: "Sign In",
    btn_register: "Continue to profile",
    or_text: "or",
    btn_google: "Continue with Google",
    profile_title: "Customize your adventure",
    name_label: "Your first name",
    age_label: "Your age",
    gender_label: "Choose your world",
    girl_world_name: "Crystal Palace (Girl)",
    girl_world_desc: "Royal staircase, golden key doors & magic flowers",
    boy_world_name: "Champions Arena (Boy)",
    boy_world_desc: "Stadium stages, goal kicks & golden balls",
    companion_label: "Choose your companion",
    btn_start_test: "Start quick check",
    btn_learn: "Learn it",
    btn_skip: "Skip",
    btn_know: "I know it",
    quote_label: "Quote of the Day",
    quote_tr: "Every small step in English takes you far!",
    listen_en: "Listen in English",
    btn_speak: "Speak",
    btn_hint: "Hint (-2 pts)",
    btn_verify: "Check my answer",
    correct_answer_label: "Correct answer:",
    btn_continue: "Continue",
    weekly_chart_title: "Weekly Progress",
    btn_close: "Close",
    placeholder_answer: "Type or speak your English answer here...",
    floor_label: "Floor",
    chapter_label: "Chapter",
    locked_label: "Locked",
    key_ready: "Key ready! Finish all 3 lessons to unlock the next door",
    welcome_test: (name, comp) => `Welcome ${name}! I am ${comp}. Let's try 3 quick cards before entering your world!`,
    world_guide: (name) => `Great job ${name}! Pick an unlocked lesson to begin.`,
    chapter_unlocked_msg: (ch) => `Amazing! The key unlocked Chapter ${ch}!`,
    remediation_msg: "Let's review the skipped or missed questions together to complete the lesson!",
    fb_great: "Fantastic!",
    fb_retry: "Almost there! We'll practice it again at the end.",
  },
};

// ============================================================================
// 2. ACCOMPAGNANTS HD SVG (Sans emojis basiques)
// ============================================================================
const COMPANIONS = {
  girl: [
    {
      id: "luna",
      names: { fr: "Luna la Fée", ar: "لونا الجنية", en: "Luna the Fairy" },
      svg: `<svg viewBox="0 0 100 100" width="60" height="60"><circle cx="50" cy="50" r="46" fill="#f472b6"/><circle cx="50" cy="46" r="24" fill="#fde68a"/><circle cx="42" cy="43" r="3.5" fill="#1e1b4b"/><circle cx="58" cy="43" r="3.5" fill="#1e1b4b"/><path d="M43 53 Q50 60 57 53" stroke="#be185d" stroke-width="3" fill="none" stroke-linecap="round"/><polygon points="50,10 42,26 58,26" fill="#facc15"/></svg>`,
    },
    {
      id: "stella",
      names: { fr: "Stella la Licorne", ar: "ستيلا اليونيكورن", en: "Stella the Unicorn" },
      svg: `<svg viewBox="0 0 100 100" width="60" height="60"><circle cx="50" cy="50" r="46" fill="#a855f7"/><ellipse cx="50" cy="56" rx="24" ry="22" fill="#fff"/><polygon points="50,8 44,34 56,34" fill="#fde047"/><circle cx="42" cy="52" r="3.5" fill="#3b0764"/><circle cx="58" cy="52" r="3.5" fill="#3b0764"/></svg>`,
    },
    {
      id: "nour",
      names: { fr: "Princesse Nour", ar: "الأميرة نور", en: "Princess Nour" },
      svg: `<svg viewBox="0 0 100 100" width="60" height="60"><circle cx="50" cy="50" r="46" fill="#ec4899"/><circle cx="50" cy="52" r="23" fill="#fed7aa"/><path d="M32 28 L42 16 L50 26 L58 16 L68 28 Z" fill="#facc15"/><circle cx="43" cy="50" r="3" fill="#1e293b"/><circle cx="57" cy="50" r="3" fill="#1e293b"/></svg>`,
    },
  ],
  boy: [
    {
      id: "astro",
      names: { fr: "Astro-Bot", ar: "أسترو بوت", en: "Astro-Bot" },
      svg: `<svg viewBox="0 0 100 100" width="60" height="60"><circle cx="50" cy="50" r="46" fill="#0284c7"/><rect x="26" y="28" width="48" height="44" rx="14" fill="#e2e8f0"/><rect x="33" y="38" width="34" height="16" rx="8" fill="#0f172a"/><circle cx="42" cy="46" r="4" fill="#38bdf8"/><circle cx="58" cy="46" r="4" fill="#38bdf8"/></svg>`,
    },
    {
      id: "leo",
      names: { fr: "Léo le Lion", ar: "ليو الأسد", en: "Leo the Lion" },
      svg: `<svg viewBox="0 0 100 100" width="60" height="60"><circle cx="50" cy="50" r="46" fill="#f59e0b"/><circle cx="50" cy="52" r="24" fill="#fef3c7"/><circle cx="42" cy="48" r="3.5" fill="#451a03"/><circle cx="58" cy="48" r="3.5" fill="#451a03"/><polygon points="50,53 45,59 55,59" fill="#d97706"/></svg>`,
    },
    {
      id: "sami",
      names: { fr: "Capitaine Max", ar: "الكابتن ماكس", en: "Captain Max" },
      svg: `<svg viewBox="0 0 100 100" width="60" height="60"><circle cx="50" cy="50" r="46" fill="#10b981"/><circle cx="50" cy="52" r="23" fill="#fde68a"/><rect x="30" y="38" width="40" height="10" rx="5" fill="#1d4ed8"/><circle cx="43" cy="54" r="3" fill="#0f172a"/><circle cx="57" cy="54" r="3" fill="#0f172a"/></svg>`,
    },
  ],
};

// ============================================================================
// 3. DONNÉES PÉDAGOGIQUES (3 CHAPITRES x 3 LEÇONS = 9 LEÇONS DE LA BASE)
// ============================================================================
const CURRICULUM = [
  {
    id: 1,
    order: 1,
    title: "Greetings, Numbers & Colors",
    lessons: [
      {
        id: 1,
        title: "Alphabet & Numbers (1 to 10)",
        exercises: [
          {
            emoji: "🔢",
            modelEn: "One, two, three, four, five.",
            q: {
              fr: "Écris en anglais les nombres : 1, 2, 3.",
              ar: "اكتب بالإنجليزية الأرقام: 1، 2، 3.",
              en: "Write in English the numbers: 1, 2, 3.",
            },
            hint: {
              fr: "Commence par 'One, two...'",
              ar: "ابدأ بـ 'One, two...'",
              en: "Start with 'One, two...'",
            },
          },
        ],
      },
      {
        id: 2,
        title: "Hello & Goodbye",
        exercises: [
          {
            emoji: "👋",
            modelEn: "Hello, how are you?",
            q: {
              fr: "Traduis en anglais : Bonjour, comment ça va ?",
              ar: "ترجم إلى الإنجليزية: مرحباً، كيف حالك؟",
              en: "Translate into English: Hello, how are you?",
            },
            hint: {
              fr: "Utilise 'Hello, how...'",
              ar: "استخدم 'Hello, how...'",
              en: "Use 'Hello, how...'",
            },
          },
        ],
      },
      {
        id: 3,
        title: "Colors & Shapes",
        exercises: [
          {
            emoji: "🎨",
            modelEn: "The sun is yellow and the sky is blue.",
            q: {
              fr: "Écris en anglais : Le soleil est jaune.",
              ar: "اكتب بالإنجليزية: الشمس صفراء.",
              en: "Write in English: The sun is yellow.",
            },
            hint: {
              fr: "Jaune se dit 'yellow'.",
              ar: "كلمة أصفر تعني 'yellow'.",
              en: "The color is 'yellow'.",
            },
          },
        ],
      },
    ],
  },
  {
    id: 2,
    order: 2,
    title: "School & Classroom",
    lessons: [
      {
        id: 4,
        title: "School Things",
        exercises: [
          {
            emoji: "🎒",
            modelEn: "I have a blue pen and a book.",
            q: {
              fr: "Écris en anglais : J'ai un livre.",
              ar: "اكتب بالإنجليزية: لدي كتاب.",
              en: "Write in English: I have a book.",
            },
            hint: { fr: "Livre = book", ar: "كتاب = book", en: "Use 'I have a...'" },
          },
        ],
      },
      {
        id: 5,
        title: "Classroom Actions",
        exercises: [
          {
            emoji: "✋",
            modelEn: "Listen and repeat please.",
            q: {
              fr: "Écris en anglais : Écoute s'il te plaît.",
              ar: "اكتب بالإنجليزية: استمع من فضلك.",
              en: "Write in English: Listen please.",
            },
            hint: { fr: "Écouter = Listen", ar: "استمع = Listen", en: "Start with 'Listen...'" },
          },
        ],
      },
      {
        id: 6,
        title: "Days of the Week",
        exercises: [
          {
            emoji: "📅",
            modelEn: "Today is Monday.",
            q: {
              fr: "Écris en anglais : Aujourd'hui c'est lundi.",
              ar: "اكتب بالإنجليزية: اليوم هو الإثنين.",
              en: "Write in English: Today is Monday.",
            },
            hint: { fr: "Lundi = Monday", ar: "الإثنين = Monday", en: "Use 'Today is...'" },
          },
        ],
      },
    ],
  },
  {
    id: 3,
    order: 3,
    title: "Family & Animals",
    lessons: [
      {
        id: 7,
        title: "My Family",
        exercises: [
          {
            emoji: "👨‍👩‍👧",
            modelEn: "I love my mother and my father.",
            q: {
              fr: "Écris en anglais : J'aime ma famille.",
              ar: "اكتب بالإنجليزية: أنا أحب عائلتي.",
              en: "Write in English: I love my family.",
            },
            hint: { fr: "Famille = family", ar: "عائلة = family", en: "Use 'I love my...'" },
          },
        ],
      },
      {
        id: 8,
        title: "Farm & Pet Animals",
        exercises: [
          {
            emoji: "🐱🐶",
            modelEn: "I like cats and dogs.",
            q: {
              fr: "Écris en anglais : J'aime les chats.",
              ar: "اكتب بالإنجليزية: أنا أحب القطط.",
              en: "Write in English: I like cats.",
            },
            hint: { fr: "Chat = cat", ar: "قطة = cat", en: "Use 'I like...'" },
          },
        ],
      },
      {
        id: 9,
        title: "I Like / I Don't Like",
        exercises: [
          {
            emoji: "🍎",
            modelEn: "I like red apples.",
            q: {
              fr: "Écris en anglais : J'aime les pommes.",
              ar: "اكتب بالإنجليزية: أنا أحب التفاح.",
              en: "Write in English: I like apples.",
            },
            hint: { fr: "Pommes = apples", ar: "تفاح = apples", en: "Use 'I like...'" },
          },
        ],
      },
    ],
  },
];

const state = {
  lang: "fr",
  authMode: "login",
  name: "Lina",
  email: "lina@gmail.com",
  age: 9,
  gender: "girl",
  companion: COMPANIONS.girl[0],
  student: { id: "local-id", xp_points: 0, leaves_count: 0, balls_count: 0 },
  completedLessonIds: new Set(),
  unlockedChapterOrder: 1,
  activeChapter: null,
  activeLesson: null,
  exIdx: 0,
  usedHint: false,
  remediation: [],
  musicActive: false,
  musicTimer: null,
};

// ============================================================================
// 4. VOIX FÉMININE / ENFANTINE DOUCE + MUSIQUE HARPE POLYPHONIQUE
// ============================================================================
let preferredFemaleVoice = null;

function loadBestVoice() {
  if (!("speechSynthesis" in window)) return;
  const voices = window.speechSynthesis.getVoices();
  // Sélectionne prioritairement une voix féminine douce (Denise, Zira, Google, Julie, Hoda, Salma)
  preferredFemaleVoice =
    voices.find((v) => /female|denise|zira|julie|amelie|samantha|victoria|google uk english female|hoda|salma/i.test(v.name)) ||
    voices.find((v) => !/male|david|mark|thomas|paul|daniel/i.test(v.name)) ||
    voices[0] ||
    null;
}
if ("speechSynthesis" in window) {
  window.speechSynthesis.onvoiceschanged = loadBestVoice;
  loadBestVoice();
}

function speakClean(text, langCode) {
  if (!("speechSynthesis" in window) || !text) return;
  window.speechSynthesis.cancel();
  const wasPlaying = state.musicActive;
  if (wasPlaying) toggleMusic(false);

  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = langCode;
  if (preferredFemaleVoice && langCode.startsWith("en")) {
    const enFemale = window.speechSynthesis
      .getVoices()
      .find((v) => v.lang.startsWith("en") && /female|zira|samantha|victoria|aria|jenny|google/i.test(v.name));
    if (enFemale) utter.voice = enFemale;
  }
  utter.pitch = 1.12;
  utter.rate = 0.94;
  utter.onend = () => {
    if (wasPlaying) toggleMusic(true);
  };
  window.speechSynthesis.speak(utter);
}

let audioCtx = null;
function toggleMusic(force) {
  state.musicActive = typeof force === "boolean" ? force : !state.musicActive;
  document.getElementById("btn-music").textContent = state.musicActive ? "🎵" : "🔇";
  if (state.musicTimer) clearInterval(state.musicTimer);
  if (!state.musicActive) return;

  const chords = [
    [261.63, 329.63, 392.0],
    [220.0, 261.63, 329.63],
    [174.61, 220.0, 261.63],
    [196.0, 246.94, 293.66],
  ];
  let step = 0;
  state.musicTimer = setInterval(() => {
    if (!state.musicActive) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const chord = chords[step++ % chords.length];
      chord.forEach((freq) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.012, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0002, audioCtx.currentTime + 1.4);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 1.45);
      });
    } catch (_) {}
  }, 1600);
}

// ============================================================================
// 5. FEUX D'ARTIFICE & PARTICULES
// ============================================================================
function fireCelebration() {
  const canvas = document.getElementById("celebration-canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const particles = Array.from({ length: 85 }, () => ({
    x: canvas.width * (0.25 + Math.random() * 0.5),
    y: canvas.height * 0.35,
    vx: (Math.random() - 0.5) * 12,
    vy: (Math.random() - 0.7) * 12,
    color: ["#fde047", "#f472b6", "#38bdf8", "#34d399", "#c084fc"][Math.floor(Math.random() * 5)],
    life: 1,
  }));
  function frame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let active = false;
    particles.forEach((p) => {
      if (p.life <= 0) return;
      active = true;
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.22;
      p.life -= 0.018;
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    if (active) requestAnimationFrame(frame);
  }
  frame();
}

// ============================================================================
// 6. APPLICATION DE LA LANGUE & NAVIGATION
// ============================================================================
function applyLanguage(lang) {
  state.lang = lang;
  const dict = I18N[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = dict.dir;

  document.querySelectorAll("[data-t]").forEach((el) => {
    const key = el.getAttribute("data-t");
    if (dict[key]) el.textContent = dict[key];
  });
  document.getElementById("student-response").placeholder = dict.placeholder_answer;
  document.getElementById("quote-translated").textContent = dict.quote_tr;
}

function showView(id) {
  document.querySelectorAll("main > section").forEach((s) => s.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
}

document.addEventListener("DOMContentLoaded", () => {
  // 1. Sélection de la langue
  document.querySelectorAll(".lang-tile").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.dataset.lang);
      toggleMusic(true);
      showView("view-auth");
    });
  });

  // 2. Onglets Connexion / Créer un compte
  const tabLogin = document.getElementById("tab-login");
  const tabRegister = document.getElementById("tab-register");
  tabLogin.addEventListener("click", () => {
    state.authMode = "login";
    tabLogin.classList.add("active");
    tabRegister.classList.remove("active");
    document.getElementById("auth-heading").textContent = I18N[state.lang].login_title;
    document.getElementById("btn-auth-submit").textContent = I18N[state.lang].btn_login;
  });
  tabRegister.addEventListener("click", () => {
    state.authMode = "register";
    tabRegister.classList.add("active");
    tabLogin.classList.remove("active");
    document.getElementById("auth-heading").textContent = I18N[state.lang].register_title;
    document.getElementById("btn-auth-submit").textContent = I18N[state.lang].btn_register;
  });

  document.getElementById("auth-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const rawId = document.getElementById("auth-identifier").value.trim();
    state.email = rawId.includes("@") ? rawId : `${rawId}@gmail.com`;
    state.name = rawId.split("@")[0];
    document.getElementById("ob-name").value = state.name;

    if (state.authMode === "login") {
      // Connexion directe si compte existant
      try {
        const res = await fetch(`${API_URL}/students`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: state.email,
            chosen_name: state.name,
            age: state.age,
            gender: state.gender,
            interface_lang: state.lang,
          }),
        });
        if (res.ok) state.student = await res.json();
      } catch (_) {}
      enterWorld();
    } else {
      renderCompanions();
      showView("view-onboarding");
    }
  });

  document.getElementById("btn-google").addEventListener("click", () => {
    state.email = "explorer.google@gmail.com";
    renderCompanions();
    showView("view-onboarding");
  });

  // 3. Onboarding : Âge, Genre & Accompagnant
  const ageSlider = document.getElementById("ob-age");
  ageSlider.addEventListener("input", () => {
    document.getElementById("ob-age-txt").textContent = ageSlider.value;
  });

  document.querySelectorAll(".universe-card").forEach((card) => {
    card.addEventListener("click", () => {
      document.querySelectorAll(".universe-card").forEach((c) => c.classList.remove("selected"));
      card.classList.add("selected");
      state.gender = card.dataset.gender;
      renderCompanions();
    });
  });

  function renderCompanions() {
    const list = COMPANIONS[state.gender];
    state.companion = list[0];
    const grid = document.getElementById("companions-grid");
    grid.innerHTML = list
      .map(
        (c, i) => `
      <button type="button" class="companion-tile ${i === 0 ? "selected" : ""}" data-idx="${i}">
        <div>${c.svg}</div>
        <strong>${c.names[state.lang]}</strong>
      </button>`
      )
      .join("");

    grid.querySelectorAll(".companion-tile").forEach((tile) => {
      tile.addEventListener("click", () => {
        grid.querySelectorAll(".companion-tile").forEach((t) => t.classList.remove("selected"));
        tile.classList.add("selected");
        state.companion = list[Number(tile.dataset.idx)];
        speakClean("Hello! Let's learn English together!", "en-US");
      });
    });
  }

  document.getElementById("onboarding-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    state.name = document.getElementById("ob-name").value.trim() || "Lina";
    state.age = parseInt(ageSlider.value, 10);

    try {
      const res = await fetch(`${API_URL}/students`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: state.email,
          chosen_name: state.name,
          age: state.age,
          gender: state.gender,
          interface_lang: state.lang,
        }),
      });
      if (res.ok) state.student = await res.json();
    } catch (_) {}

    const dict = I18N[state.lang];
    const msg = dict.welcome_test(state.name, state.companion.names[state.lang]);
    document.getElementById("place-comp-svg").innerHTML = state.companion.svg;
    document.getElementById("place-greeting").textContent = msg;
    speakClean(msg, state.lang === "ar" ? "ar-SA" : state.lang === "en" ? "en-US" : "fr-FR");
    showView("view-placement");
  });

  // 4. Mini-test discret
  const PLACEMENT = [
    { art: "🍎", word: "Apple" },
    { art: "☀️", word: "Good morning" },
    { art: "🏫", word: "School" },
  ];
  let pIdx = 0;

  document.getElementById("btn-place-listen").addEventListener("click", () => {
    speakClean(PLACEMENT[pIdx].word, "en-US");
  });

  function stepPlacement() {
    pIdx++;
    if (pIdx >= PLACEMENT.length) {
      enterWorld();
      return;
    }
    document.getElementById("place-progress").style.width = `${((pIdx + 1) / 3) * 100}%`;
    document.getElementById("place-art").textContent = PLACEMENT[pIdx].art;
    document.getElementById("place-prompt").textContent = PLACEMENT[pIdx].word;
    speakClean(PLACEMENT[pIdx].word, "en-US");
  }
  document.getElementById("btn-place-know").addEventListener("click", stepPlacement);
  document.getElementById("btn-place-learn").addEventListener("click", stepPlacement);
  document.getElementById("btn-place-skip").addEventListener("click", stepPlacement);

  // 5. Monde : Escalier du Palais (3 Chapitres x 3 Leçons)
  function enterWorld() {
    document.body.className = state.gender === "girl" ? "theme-girl" : "theme-boy";
    document.getElementById("hud").classList.remove("hidden");
    document.getElementById("hud-comp-svg").innerHTML = state.companion.svg;
    document.getElementById("hud-name").textContent = state.name;
    updateHud();
    renderArchitecture();
    showView("view-world");
  }

  function updateHud() {
    document.getElementById("hud-xp").textContent = state.student.xp_points ?? 0;
    document.getElementById("hud-reward-icon").textContent = state.gender === "girl" ? "🌸" : "⚽";
    document.getElementById("hud-reward").textContent =
      state.gender === "girl" ? (state.student.leaves_count ?? 0) : (state.student.balls_count ?? 0);
  }

  function renderArchitecture(justUnlockedChapter = null) {
    const dict = I18N[state.lang];
    document.getElementById("world-comp-svg").innerHTML = state.companion.svg;
    document.getElementById("world-speech").textContent = justUnlockedChapter
      ? dict.chapter_unlocked_msg(justUnlockedChapter)
      : dict.world_guide(state.name);
    document.getElementById("magic-token").textContent = state.gender === "girl" ? "🗝️" : "⚽";
    document.getElementById("key-caption").textContent = dict.key_ready;

    const map = document.getElementById("interactive-architecture");
    map.innerHTML = CURRICULUM.map((ch) => {
      const unlocked = ch.order <= state.unlockedChapterOrder;
      const floorWord = state.gender === "girl" ? dict.floor_label : dict.chapter_label;
      return `
        <div class="stair-floor ${unlocked ? "unlocked" : "locked"}" id="floor-${ch.order}">
          <div class="floor-head">
            <div class="floor-title">
              <span>${unlocked ? (state.gender === "girl" ? "🚪✨" : "🏟️⚡") : "🔒"}</span>
              <span>${floorWord} ${ch.order} : ${ch.title}</span>
            </div>
            <span>${unlocked ? "✅" : dict.locked_label}</span>
          </div>
          <div class="lessons-trio">
            ${ch.lessons
              .map((les) => {
                const isDone = state.completedLessonIds.has(les.id);
                return `
                <button type="button" class="lesson-node ${unlocked ? (isDone ? "done" : "ready") : "disabled"}"
                        data-ch="${ch.order}" data-les="${les.id}" ${unlocked ? "" : "disabled"}>
                  <strong>${isDone ? "⭐" : unlocked ? "📘" : "🔒"} ${les.title}</strong>
                  <small>+12 XP</small>
                </button>`;
              })
              .join("")}
          </div>
        </div>`;
    }).join("");

    if (justUnlockedChapter) {
      const targetFloor = document.getElementById(`floor-${justUnlockedChapter}`);
      const token = document.getElementById("magic-token");
      if (targetFloor && token) {
        const tRect = token.getBoundingClientRect();
        const fRect = targetFloor.getBoundingClientRect();
        const dx = fRect.left + 40 - tRect.left;
        const dy = fRect.top + 20 - tRect.top;
        fireCelebration();
        token.style.transform = `translate(${dx}px, ${dy}px) rotate(360deg) scale(1.5)`;
        setTimeout(() => {
          token.style.transform = "";
        }, 900);
      }
    }

    map.querySelectorAll(".lesson-node:not(.disabled)").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ch = CURRICULUM.find((c) => c.order === Number(btn.dataset.ch));
        const les = ch.lessons.find((l) => l.id === Number(btn.dataset.les));
        startLesson(ch, les);
      });
    });
  }

  // 6. Exécution d'une leçon avec IA
  function startLesson(chapter, lesson) {
    state.activeChapter = chapter;
    state.activeLesson = lesson;
    state.exIdx = 0;
    state.remediation = [];
    document.getElementById("lesson-comp-svg").innerHTML = state.companion.svg;
    renderCurrentExercise();
    showView("view-lesson");
  }

  function renderCurrentExercise() {
    state.usedHint = false;
    const list = state.activeLesson.exercises;
    const ex = list[state.exIdx];
    document.getElementById("lesson-counter").textContent = `${state.exIdx + 1} / ${list.length}`;
    document.getElementById("lesson-progress").style.width = `${((state.exIdx + 1) / list.length) * 100}%`;
    document.getElementById("lesson-question-text").textContent = ex.q[state.lang];
    document.getElementById("lesson-ex-emoji").textContent = ex.emoji;
    document.getElementById("lesson-model-phrase").textContent = ex.modelEn;
    document.getElementById("student-response").value = "";
    document.getElementById("ai-drawer").classList.add("hidden");
    speakClean(ex.modelEn, "en-US");
  }

  document.getElementById("btn-speak-question").addEventListener("click", () => {
    speakClean(
      document.getElementById("lesson-question-text").textContent,
      state.lang === "ar" ? "ar-SA" : state.lang === "en" ? "en-US" : "fr-FR"
    );
  });
  document.getElementById("btn-speak-model").addEventListener("click", () => {
    speakClean(document.getElementById("lesson-model-phrase").textContent, "en-US");
  });
  document.getElementById("btn-hint").addEventListener("click", () => {
    state.usedHint = true;
    const h = state.activeLesson.exercises[state.exIdx].hint[state.lang];
    speakClean(h, state.lang === "ar" ? "ar-SA" : state.lang === "en" ? "en-US" : "fr-FR");
    document.getElementById("lesson-question-text").textContent += ` (${h})`;
  });
  document.getElementById("btn-skip-ex").addEventListener("click", () => {
    state.remediation.push(state.activeLesson.exercises[state.exIdx]);
    nextExercise();
  });

  document.getElementById("btn-dictate").addEventListener("click", () => {
    const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Rec) return;
    const r = new Rec();
    r.lang = "en-US";
    r.onresult = (e) => {
      document.getElementById("student-response").value = e.results[0][0].transcript;
    };
    r.start();
  });

  document.getElementById("btn-check-answer").addEventListener("click", async () => {
    const btn = document.getElementById("btn-check-answer");
    btn.disabled = true;
    const ex = state.activeLesson.exercises[state.exIdx];
    const answer = document.getElementById("student-response").value.trim();
    const dict = I18N[state.lang];
    let fb = null;

    try {
      const res = await fetch(`${API_URL}/exercises/evaluate-text`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          student_id: state.student.id,
          question: ex.q[state.lang],
          user_answer: answer,
          language: state.lang,
          age: state.age,
          used_hint: state.usedHint,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        fb = data.ai_feedback;
        if (data.student_stats) {
          state.student.xp_points = data.student_stats.xp_points;
          state.student.leaves_count = data.student_stats.leaves_count;
          state.student.balls_count = data.student_stats.balls_count;
        }
      }
    } catch (_) {}

    if (!fb) {
      const ok = answer.length >= 3;
      fb = {
        is_correct: ok,
        corrected_answer: ex.modelEn,
        feedback: ok ? dict.fb_great : dict.fb_retry,
        visual_schema: [ex.modelEn],
      };
      if (ok) {
        state.student.xp_points += 12;
        if (state.gender === "girl") state.student.leaves_count += 3;
        else state.student.balls_count += 3;
      }
    }

    updateHud();
    const drawer = document.getElementById("ai-drawer");
    drawer.className = `ai-drawer ${fb.is_correct ? "" : "retry"}`;
    document.getElementById("ai-icon").textContent = fb.is_correct ? "🎉" : "💡";
    document.getElementById("ai-title").textContent = fb.is_correct ? dict.fb_great : dict.fb_retry;
    document.getElementById("ai-msg").textContent = fb.feedback;
    document.getElementById("ai-corrected-en").textContent = fb.corrected_answer;
    document.getElementById("ai-steps-list").innerHTML = (fb.visual_schema || []).map((s) => `<li>${s}</li>`).join("");
    drawer.classList.remove("hidden");

    if (fb.is_correct) fireCelebration();
    else state.remediation.push(ex);

    speakClean(fb.feedback, state.lang === "ar" ? "ar-SA" : state.lang === "en" ? "en-US" : "fr-FR");
    document.getElementById("btn-speak-feedback").onclick = () =>
      speakClean(fb.feedback, state.lang === "ar" ? "ar-SA" : state.lang === "en" ? "en-US" : "fr-FR");
    document.getElementById("btn-speak-correction").onclick = () => speakClean(fb.corrected_answer, "en-US");
    btn.disabled = false;
  });

  document.getElementById("btn-next-ex").addEventListener("click", nextExercise);

  function nextExercise() {
    state.exIdx++;
    if (state.exIdx < state.activeLesson.exercises.length) {
      renderCurrentExercise();
      return;
    }
    if (state.remediation.length > 0) {
      state.activeLesson.exercises = [...state.remediation];
      state.remediation = [];
      state.exIdx = 0;
      speakClean(I18N[state.lang].remediation_msg, state.lang === "ar" ? "ar-SA" : state.lang === "en" ? "en-US" : "fr-FR");
      renderCurrentExercise();
      return;
    }

    state.completedLessonIds.add(state.activeLesson.id);
    const allThreeDone = state.activeChapter.lessons.every((l) => state.completedLessonIds.has(l.id));
    let unlockedNext = null;
    if (allThreeDone && state.activeChapter.order === state.unlockedChapterOrder && state.unlockedChapterOrder < 3) {
      state.unlockedChapterOrder++;
      unlockedNext = state.unlockedChapterOrder;
    }

    renderArchitecture(unlockedNext);
    showView("view-world");
    if (!unlockedNext) fireCelebration();
  }

  document.getElementById("btn-close-lesson").addEventListener("click", () => showView("view-world"));
  document.getElementById("btn-music").addEventListener("click", () => toggleMusic());

  document.getElementById("btn-profile").addEventListener("click", () => {
    document.getElementById("modal-comp-svg").innerHTML = state.companion.svg;
    document.getElementById("modal-player-title").textContent = `${state.name} (${state.age})`;
    document.getElementById("modal-player-stats").textContent = `${state.student.xp_points} XP • ${
      state.gender === "girl" ? `🌸 ${state.student.leaves_count}` : `⚽ ${state.student.balls_count}`
    }`;
    const vals = [3, 6, 4, 8, 5, 7, Math.max(3, state.student.leaves_count || state.student.balls_count || 3)];
    document.getElementById("weekly-chart").innerHTML = vals
      .map((v, i) => `<div class="c-col"><div class="c-bar" style="height:${v * 12}px"></div><small>${i + 1}</small></div>`)
      .join("");
    document.getElementById("modal-profile").classList.remove("hidden");
  });
  document.getElementById("btn-close-modal").addEventListener("click", () => {
    document.getElementById("modal-profile").classList.add("hidden");
  });

  document.getElementById("btn-open-quote").addEventListener("click", () => {
    document.getElementById("modal-quote").classList.remove("hidden");
    speakClean("Every small step in English takes you far!", "en-US");
  });
  document.getElementById("btn-listen-quote").addEventListener("click", () => {
    speakClean("Every small step in English takes you far!", "en-US");
  });
  document.getElementById("btn-close-quote").addEventListener("click", () => {
    document.getElementById("modal-quote").classList.add("hidden");
  });
});