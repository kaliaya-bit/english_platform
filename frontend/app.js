const API_URL = "http://127.0.0.1:8000";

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
    btn_start_test: "Commencer le test de niveau (8 questions)",
    btn_skip: "Passer",
    quote_label: "Citation du jour",
    quote_tr: "Chaque petit pas en anglais t'emmène très loin !",
    listen_en: "Écouter",
    btn_speak: "Maintenir / Cliquer pour parler",
    btn_stop: "Arrêter l'enregistrement",
    btn_hint: "Indice (-2 pts)",
    btn_verify: "Vérifier ma réponse",
    correct_answer_label: "Réponse correcte :",
    btn_continue: "Continuer",
    weekly_chart_title: "Progression de la semaine",
    btn_close: "Fermer",
    slow_mode: "Lent",
    placeholder_answer: "Écris ta réponse en anglais ici...",
    floor_label: "Étage",
    chapter_label: "Chapitre",
    locked_label: "Verrouillé",
    key_ready: "Clé prête ! Termine les 3 leçons du chapitre actif",
    test_intro: (name, comp) => `Bonjour ${name} ! Je m'appelle ${comp} et je vais te guider ! Réponds à ces 8 questions pour préparer ton parcours.`,
    world_guide: (name, comp) => `Super ${name} ! C'est moi, ${comp}. Ouvre une leçon pour apprendre plein de nouvelles choses !`,
    chapter_unlocked_msg: (ch) => `Bravo ! La clé magique a ouvert le Chapitre ${ch} !`,
    fb_great: "Magnifique !",
    fb_retry: "On la retravaillera ensemble en fin de leçon !",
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
    btn_start_test: "ابدأ اختبار تحديد المستوى (8 أسئلة)",
    btn_skip: "تخطي",
    quote_label: "حكمة اليوم",
    quote_tr: "كل خطوة صغيرة في اللغة الإنجليزية تأخذك بعيداً!",
    listen_en: "استمع",
    btn_speak: "اضغط للتحدث بالإنجليزية",
    btn_stop: "إيقاف التسجيل",
    btn_hint: "تلميح (-2 نقاط)",
    btn_verify: "تحقّق من إجابتي",
    correct_answer_label: "الإجابة الصحيحة:",
    btn_continue: "متابعة",
    weekly_chart_title: "تقدّمك خلال الأسبوع",
    btn_close: "إغلاق",
    slow_mode: "بطيء",
    placeholder_answer: "اكتب إجابتك بالإنجليزية هنا...",
    floor_label: "الطابق",
    chapter_label: "الفصل",
    locked_label: "مغلق",
    key_ready: "المفتاح جاهز! أكمل الدروس الثلاثة لفتح الباب التالي",
    test_intro: (name, comp) => `مرحباً يا ${name}! اسمي ${comp} وسأرشدك في رحلتك! أجب عن هذه الأسئلة الثمانية لنكتشف مستواك.`,
    world_guide: (name, comp) => `أحسنت يا ${name}! أنا رفيقك ${comp}. افتح درساً لتتعلّم أشياء رائعة!`,
    chapter_unlocked_msg: (ch) => `رائع! المفتاح فتح الفصل ${ch}!`,
    fb_great: "ممتاز جداً!",
    fb_retry: "سنراجعها معاً في نهاية الدرس!",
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
    btn_start_test: "Start placement test (8 questions)",
    btn_skip: "Skip",
    quote_label: "Quote of the Day",
    quote_tr: "Every small step in English takes you far!",
    listen_en: "Listen",
    btn_speak: "Click to speak English",
    btn_stop: "Stop recording",
    btn_hint: "Hint (-2 pts)",
    btn_verify: "Check my answer",
    correct_answer_label: "Correct answer:",
    btn_continue: "Continue",
    weekly_chart_title: "Weekly Progress",
    btn_close: "Close",
    slow_mode: "Slow",
    placeholder_answer: "Type your English answer here...",
    floor_label: "Floor",
    chapter_label: "Chapter",
    locked_label: "Locked",
    key_ready: "Key ready! Finish all 3 lessons to unlock the next door",
    test_intro: (name, comp) => `Hello ${name}! My name is ${comp} and I will guide you! Answer these 8 quick questions so I can prepare your path.`,
    world_guide: (name, comp) => `Awesome ${name}! It's ${comp}. Open a lesson to discover lots of fun English activities!`,
    chapter_unlocked_msg: (ch) => `Amazing! The magic key unlocked Chapter ${ch}!`,
    fb_great: "Fantastic!",
    fb_retry: "We will practice it again at the end of the lesson!",
  },
};

const COMPANIONS = {
  girl: [
    {
      id: "luna",
      names: { fr: "Luna", ar: "لونا", en: "Luna" },
      intro: { fr: "Bonjour ! Je m'appelle Luna et je vais te guider dans le Palais !", ar: "مرحباً! اسمي لونا وسأرشدك في القصر!", en: "Hello! My name is Luna and I will guide you!" },
      svg: `<svg viewBox="0 0 100 100" width="60" height="60"><circle cx="50" cy="50" r="46" fill="#f472b6"/><circle cx="50" cy="48" r="24" fill="#fde68a"/><circle cx="42" cy="45" r="3.5" fill="#1e1b4b"/><circle cx="58" cy="45" r="3.5" fill="#1e1b4b"/><path d="M43 55 Q50 62 57 55" stroke="#be185d" stroke-width="3" fill="none" stroke-linecap="round"/><polygon points="50,10 42,26 58,26" fill="#facc15"/></svg>`,
    },
    {
      id: "stella",
      names: { fr: "Stella", ar: "ستيلا", en: "Stella" },
      intro: { fr: "Coucou ! Moi c'est Stella, prête à apprendre l'anglais ensemble ?", ar: "أهلاً! أنا ستيلا، هل أنت مستعدة لتعلم الإنجليزية؟", en: "Hi! I am Stella, ready to learn English together?" },
      svg: `<svg viewBox="0 0 100 100" width="60" height="60"><circle cx="50" cy="50" r="46" fill="#a855f7"/><ellipse cx="50" cy="56" rx="24" ry="22" fill="#fff"/><polygon points="50,8 44,34 56,34" fill="#fde047"/><circle cx="42" cy="52" r="3.5" fill="#3b0764"/><circle cx="58" cy="52" r="3.5" fill="#3b0764"/></svg>`,
    },
    {
      id: "nour",
      names: { fr: "Princesse Nour", ar: "الأميرة نور", en: "Princess Nour" },
      intro: { fr: "Bienvenue ! Je suis la Princesse Nour, ton amie pour réussir !", ar: "أهلاً بك! أنا الأميرة نور، صديقتك للنجاح!", en: "Welcome! I am Princess Nour!" },
      svg: `<svg viewBox="0 0 100 100" width="60" height="60"><circle cx="50" cy="50" r="46" fill="#ec4899"/><circle cx="50" cy="52" r="23" fill="#fed7aa"/><path d="M32 28 L42 16 L50 26 L58 16 L68 28 Z" fill="#facc15"/><circle cx="43" cy="50" r="3" fill="#1e293b"/><circle cx="57" cy="50" r="3" fill="#1e293b"/></svg>`,
    },
  ],
  boy: [
    {
      id: "astro",
      names: { fr: "Astro", ar: "أسترو", en: "Astro" },
      intro: { fr: "Salut champion ! Je m'appelle Astro et je t'accompagne dans l'Arène !", ar: "مرحباً يا بطل! اسمي أسترو وسأرافقك في الساحة!", en: "Hey champion! My name is Astro!" },
      svg: `<svg viewBox="0 0 100 100" width="60" height="60"><circle cx="50" cy="50" r="46" fill="#0284c7"/><rect x="26" y="28" width="48" height="44" rx="14" fill="#e2e8f0"/><rect x="33" y="38" width="34" height="16" rx="8" fill="#0f172a"/><circle cx="42" cy="46" r="4" fill="#38bdf8"/><circle cx="58" cy="46" r="4" fill="#38bdf8"/></svg>`,
    },
    {
      id: "leo",
      names: { fr: "Léo", ar: "ليو", en: "Leo" },
      intro: { fr: "Bonjour ! Moi c'est Léo, ensemble on va marquer plein de buts !", ar: "مرحباً! أنا ليو، معاً سنسجل الكثير من الأهداف!", en: "Hello! I am Leo, let's score goals!" },
      svg: `<svg viewBox="0 0 100 100" width="60" height="60"><circle cx="50" cy="50" r="46" fill="#f59e0b"/><circle cx="50" cy="52" r="24" fill="#fef3c7"/><circle cx="42" cy="48" r="3.5" fill="#451a03"/><circle cx="58" cy="48" r="3.5" fill="#451a03"/><polygon points="50,53 45,59 55,59" fill="#d97706"/></svg>`,
    },
    {
      id: "max",
      names: { fr: "Capitaine Max", ar: "الكابتن ماكس", en: "Captain Max" },
      intro: { fr: "Prêt pour l'aventure ? Je suis Capitaine Max !", ar: "هل أنت مستعد للمغامرة؟ أنا الكابتن ماكس!", en: "Ready for adventure? I am Captain Max!" },
      svg: `<svg viewBox="0 0 100 100" width="60" height="60"><circle cx="50" cy="50" r="46" fill="#10b981"/><circle cx="50" cy="52" r="23" fill="#fde68a"/><rect x="30" y="38" width="40" height="10" rx="5" fill="#1d4ed8"/><circle cx="43" cy="54" r="3" fill="#0f172a"/><circle cx="57" cy="54" r="3" fill="#0f172a"/></svg>`,
    },
  ],
};

const PLACEMENT_QUESTIONS = [
  { art: "🍎", audio: "Apple", q: { fr: "Que signifie « Apple » ?", ar: "ما معنى كلمة « Apple »؟", en: "What is an « Apple »?" }, options: ["Pomme / تفاحة", "Livre / كتاب", "Chien / كلب", "Soleil / شمس"], correct: 0, pts: 1 },
  { art: "🔢", audio: "Seven", q: { fr: "Quel nombre est « Seven » ?", ar: "ما هو الرقم « Seven »؟", en: "Which number is « Seven »?" }, options: ["5", "7", "9", "3"], correct: 1, pts: 1 },
  { art: "🎨", audio: "Blue", q: { fr: "Quelle couleur est « Blue » ?", ar: "ما هو اللون « Blue »؟", en: "Which color is « Blue »?" }, options: ["Rouge / أحمر", "Vert / أخضر", "Bleu / أزرق", "Jaune / أصفر"], correct: 2, pts: 1 },
  { art: "👋", audio: "How are you?", q: { fr: "Que veut dire « How are you? »", ar: "ماذا تعني « How are you? »؟", en: "What does « How are you? » mean?" }, options: ["Quel âge as-tu ?", "Comment ça va ?", "Où habites-tu ?", "Au revoir"], correct: 1, pts: 2 },
  { art: "🎒", audio: "I have a red pencil.", q: { fr: "Écoute et choisis l'objet mentionné :", ar: "استمع واختر الشيء المذكور:", en: "Listen and pick the object mentioned:" }, options: ["Crayon rouge / قلم أحمر", "Chaise bleue / كرسي أزرق", "Sac vert / حقيبة خضراء", "Règle jaune / مسطرة صفراء"], correct: 0, pts: 2 },
  { art: "⏰", audio: "I wake up at seven o'clock.", q: { fr: "À quelle heure se réveille la personne ?", ar: "في أي ساعة يستيقظ الشخص؟", en: "What time does the person wake up?" }, options: ["6h00", "7h00", "8h00", "9h00"], correct: 1, pts: 2 },
  { art: "🧩", audio: "She is playing football.", q: { fr: "Complète : « She ___ playing football. »", ar: "أكمل الجملة: « She ___ playing football. »", en: "Complete: « She ___ playing football. »" }, options: ["am", "are", "is", "be"], correct: 2, pts: 3 },
  { art: "🌍", audio: "Yesterday we visited the museum.", q: { fr: "Quand ont-ils visité le musée ?", ar: "متى زاروا المتحف؟", en: "When did they visit the museum?" }, options: ["Demain / غداً", "Hier / أمس", "Maintenant / الآن", "Lundi prochain"], correct: 1, pts: 3 },
];

const CURRICULUM = [
  {
    id: 1,
    order: 1,
    title: "Greetings, Numbers & Colors",
    lessons: [
      {
        id: 1,
        title: "Alphabet & Numbers (1 to 10)",
        vocabDeck: [
          { emoji: "1️⃣", en: "One", tr: { fr: "Un", ar: "واحد", en: "Number 1" } },
          { emoji: "5️⃣", en: "Five", tr: { fr: "Cinq", ar: "خمسة", en: "Number 5" } },
          { emoji: "🔟", en: "Ten", tr: { fr: "Dix", ar: "عشرة", en: "Number 10" } },
        ],
        steps: [
          {
            type: "mcq",
            audioEn: "Eight",
            q: { fr: "Écoute le nombre et choisis la bonne réponse :", ar: "استمع للرقم واختر الإجابة الصحيحة:", en: "Listen to the number and pick the right answer:" },
            options: ["6", "8", "10", "3"],
            correctIdx: 1,
          },
          {
            type: "order",
            audioEn: "One two three four five",
            q: { fr: "Remets les nombres dans l'ordre de 1 à 5 :", ar: "رتب الأرقام من 1 إلى 5:", en: "Order the numbers from 1 to 5:" },
            words: ["Three", "One", "Five", "Two", "Four"],
            answerEn: "One Two Three Four Five",
          },
          {
            type: "speaking",
            targetEn: "One two three",
            q: { fr: "Prononce à voix haute en anglais : « One two three »", ar: "انطق بصوت عالٍ بالإنجليزية: « One two three »", en: "Say aloud in English: « One two three »" },
          },
          {
            type: "ai_write",
            modelEn: "I have three apples.",
            q: { fr: "Écris en anglais : « J'ai trois pommes. »", ar: "اكتب بالإنجليزية: « لدي ثلاث تفاحات. »", en: "Write in English: « I have three apples. »" },
            hint: { fr: "Trois = three, pommes = apples", ar: "ثلاثة = three، تفاحات = apples", en: "Use 'I have three...'" },
          },
        ],
      },
      {
        id: 2,
        title: "Hello & Goodbye",
        vocabDeck: [
          { emoji: "👋", en: "Hello! How are you?", tr: { fr: "Bonjour ! Comment ça va ?", ar: "مرحباً! كيف حالك؟", en: "Greeting" } },
          { emoji: "😊", en: "I am fine, thank you!", tr: { fr: "Je vais bien, merci !", ar: "أنا بخير، شكراً لك!", en: "Reply" } },
          { emoji: "🌙", en: "Goodbye, see you soon!", tr: { fr: "Au revoir, à bientôt !", ar: "إلى اللقاء!", en: "Farewell" } },
        ],
        steps: [
          {
            type: "mcq",
            audioEn: "Good morning, my friend!",
            q: { fr: "Quand dit-on « Good morning » ?", ar: "متى نقول « Good morning »؟", en: "When do we say « Good morning »?" },
            options: ["Le matin / في الصباح", "La nuit / في الليل", "En dormant", "Jamais"],
            correctIdx: 0,
          },
          {
            type: "speaking",
            targetEn: "Hello how are you",
            q: { fr: "Répète à voix haute : « Hello how are you »", ar: "ردد بصوت عالٍ: « Hello how are you »", en: "Repeat aloud: « Hello how are you »" },
          },
          {
            type: "ai_write",
            modelEn: "Hello, my name is Lina.",
            q: { fr: "Présente-toi en anglais (ex: Hello, my name is...)", ar: "قدّم نفسك بالإنجليزية (مثال: Hello, my name is...)", en: "Introduce yourself in English:" },
            hint: { fr: "Commence par 'Hello, my name is...'", ar: "ابدأ بـ 'Hello, my name is...'", en: "Start with 'Hello, my name is...'" },
          },
        ],
      },
      {
        id: 3,
        title: "Colors & Shapes",
        vocabDeck: [
          { emoji: "☀️", en: "Yellow star", tr: { fr: "Étoile jaune", ar: "نجمة صفراء", en: "Yellow star" } },
          { emoji: "💙", en: "Blue heart", tr: { fr: "Cœur bleu", ar: "قلب أزرق", en: "Blue heart" } },
          { emoji: "🟢", en: "Green circle", tr: { fr: "Cercle vert", ar: "دائرة خضراء", en: "Green circle" } },
        ],
        steps: [
          {
            type: "mcq",
            audioEn: "The sun is yellow.",
            q: { fr: "Écoute la phrase et choisis la couleur :", ar: "استمع للجملة واختر اللون:", en: "Listen and pick the color:" },
            options: ["Bleu / أزرق", "Jaune / أصفر", "Noir / أسود", "Rose / وردي"],
            correctIdx: 1,
          },
          {
            type: "speaking",
            targetEn: "The sky is blue",
            q: { fr: "Prononce à voix haute : « The sky is blue »", ar: "انطق بصوت عالٍ: « The sky is blue »", en: "Say aloud: « The sky is blue »" },
          },
          {
            type: "ai_write",
            modelEn: "My favorite color is blue.",
            q: { fr: "Écris quelle est ta couleur préférée en anglais :", ar: "اكتب لونك المفضل بالإنجليزية:", en: "Write your favorite color in English:" },
            hint: { fr: "My favorite color is...", ar: "My favorite color is...", en: "My favorite color is..." },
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
      { id: 4, title: "School Things", vocabDeck: [{ emoji: "📚", en: "Book", tr: { fr: "Livre", ar: "كتاب", en: "Book" } }, { emoji: "✏️", en: "Pencil", tr: { fr: "Crayon", ar: "قلم رصاص", en: "Pencil" } }, { emoji: "🎒", en: "School bag", tr: { fr: "Cartable", ar: "حقيبة مدرسية", en: "Bag" } }], steps: [{ type: "speaking", targetEn: "I have a blue book", q: { fr: "Prononce : « I have a blue book »", ar: "انطق: « I have a blue book »", en: "Say: « I have a blue book »" } }, { type: "ai_write", modelEn: "I have a book and a pencil.", q: { fr: "Écris en anglais : J'ai un livre.", ar: "اكتب بالإنجليزية: لدي كتاب.", en: "Write in English: I have a book." }, hint: { fr: "I have a book", ar: "I have a book", en: "I have a book" } }] },
      { id: 5, title: "Classroom Actions", vocabDeck: [{ emoji: "👂", en: "Listen", tr: { fr: "Écouter", ar: "استمع", en: "Listen" } }, { emoji: "📖", en: "Read", tr: { fr: "Lire", ar: "اقرأ", en: "Read" } }, { emoji: "✍️", en: "Write", tr: { fr: "Écrire", ar: "اكتب", en: "Write" } }], steps: [{ type: "ai_write", modelEn: "I read a book at school.", q: { fr: "Écris en anglais : Je lis un livre.", ar: "اكتب بالإنجليزية: أنا أقرأ كتاباً.", en: "Write in English: I read a book." }, hint: { fr: "I read a book", ar: "I read a book", en: "I read a book" } }] },
      { id: 6, title: "Days of the Week", vocabDeck: [{ emoji: "📅", en: "Monday", tr: { fr: "Lundi", ar: "الإثنين", en: "Monday" } }, { emoji: "🌞", en: "Friday", tr: { fr: "Vendredi", ar: "الجمعة", en: "Friday" } }, { emoji: "🎉", en: "Sunday", tr: { fr: "Dimanche", ar: "الأحد", en: "Sunday" } }], steps: [{ type: "ai_write", modelEn: "Today is Monday.", q: { fr: "Écris en anglais : Aujourd'hui c'est lundi.", ar: "اكتب بالإنجليزية: اليوم هو الإثنين.", en: "Write in English: Today is Monday." }, hint: { fr: "Today is Monday", ar: "Today is Monday", en: "Today is Monday" } }] },
    ],
  },
  {
    id: 3,
    order: 3,
    title: "Family & Animals",
    lessons: [
      { id: 7, title: "My Family", vocabDeck: [{ emoji: "👩", en: "Mother", tr: { fr: "Maman", ar: "أم", en: "Mother" } }, { emoji: "👨", en: "Father", tr: { fr: "Papa", ar: "أب", en: "Father" } }, { emoji: "👧", en: "Sister", tr: { fr: "Sœur", ar: "أخت", en: "Sister" } }], steps: [{ type: "ai_write", modelEn: "I love my family.", q: { fr: "Écris en anglais : J'aime ma famille.", ar: "اكتب بالإنجليزية: أنا أحب عائلتي.", en: "Write in English: I love my family." }, hint: { fr: "I love my family", ar: "I love my family", en: "I love my family" } }] },
      { id: 8, title: "Farm & Pet Animals", vocabDeck: [{ emoji: "🐱", en: "Cat", tr: { fr: "Chat", ar: "قطة", en: "Cat" } }, { emoji: "🐶", en: "Dog", tr: { fr: "Chien", ar: "كلب", en: "Dog" } }, { emoji: "🐰", en: "Rabbit", tr: { fr: "Lapin", ar: "أرنب", en: "Rabbit" } }], steps: [{ type: "ai_write", modelEn: "I have a cute cat.", q: { fr: "Écris en anglais : J'aime les chats.", ar: "اكتب بالإنجليزية: أنا أحب القطط.", en: "Write in English: I like cats." }, hint: { fr: "I like cats", ar: "I like cats", en: "I like cats" } }] },
      { id: 9, title: "I Like / I Don't Like", vocabDeck: [{ emoji: "🍓", en: "I like strawberries", tr: { fr: "J'aime les fraises", ar: "أحب الفراولة", en: "Positive" } }, { emoji: "🥦", en: "I don't like broccoli", tr: { fr: "Je n'aime pas le brocoli", ar: "لا أحب البروكلي", en: "Negative" } }, { emoji: "🍌", en: "I like bananas", tr: { fr: "J'aime les bananes", ar: "أحب الموز", en: "Positive" } }], steps: [{ type: "ai_write", modelEn: "I like apples and bananas.", q: { fr: "Écris un fruit que tu aimes en anglais :", ar: "اكتب فاكهة تحبها بالإنجليزية:", en: "Write a fruit you like in English:" }, hint: { fr: "I like...", ar: "I like...", en: "I like..." } }] },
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
  slowSpeech: false,
  placementIdx: 0,
  placementScore: 0,
  completedLessonIds: new Set(),
  unlockedChapterOrder: 1,
  activeChapter: null,
  activeLesson: null,
  lessonPhase: "vocab",
  stepIdx: 0,
  orderedWords: [],
  usedHint: false,
  remediation: [],
};

// ============================================================================
// GOOGLE TEXT-TO-SPEECH PÉRENNE (/tts avec cache audio & vitesse lente)
// ============================================================================
let activeAudio = null;

async function speakGoogleTTS(text, lang = "en") {
  if (!text) return;
  if (activeAudio) {
    activeAudio.pause();
    activeAudio = null;
  }
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();

  try {
    const res = await fetch(`${API_URL}/tts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text,
        lang,
        slow: lang === "en" ? state.slowSpeech : false,
      }),
    });
    if (res.ok) {
      const blob = await res.blob();
      activeAudio = new Audio(URL.createObjectURL(blob));
      await activeAudio.play();
      return;
    }
  } catch (_) {}

  if ("speechSynthesis" in window) {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === "ar" ? "ar-SA" : lang === "fr" ? "fr-FR" : "en-US";
    u.rate = state.slowSpeech ? 0.75 : 0.95;
    window.speechSynthesis.speak(u);
  }
}

function fireCelebration() {
  const canvas = document.getElementById("fx-canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const particles = Array.from({ length: 80 }, () => ({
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

function applyLanguage(lang) {
  state.lang = lang;
  const dict = I18N[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = dict.dir;
  document.querySelectorAll("[data-t]").forEach((el) => {
    const k = el.getAttribute("data-t");
    if (dict[k]) el.textContent = dict[k];
  });
  document.getElementById("quote-translated").textContent = dict.quote_tr;
}

function showView(id) {
  document.querySelectorAll("main > section").forEach((s) => s.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
}

document.addEventListener("DOMContentLoaded", () => {
  // 1. Langue
  document.querySelectorAll(".lang-tile").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.dataset.lang);
      showView("view-auth");
    });
  });

  // 2. Auth Login / Register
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
      try {
        const res = await fetch(`${API_URL}/students`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: state.email, chosen_name: state.name, age: state.age, gender: state.gender, interface_lang: state.lang }),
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

  // 3. Onboarding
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
        speakGoogleTTS(state.companion.intro[state.lang], state.lang);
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
        body: JSON.stringify({ email: state.email, chosen_name: state.name, age: state.age, gender: state.gender, interface_lang: state.lang }),
      });
      if (res.ok) state.student = await res.json();
    } catch (_) {}

    state.placementIdx = 0;
    state.placementScore = 0;
    const msg = I18N[state.lang].test_intro(state.name, state.companion.names[state.lang]);
    document.getElementById("place-comp-svg").innerHTML = state.companion.svg;
    document.getElementById("place-greeting").textContent = msg;
    speakGoogleTTS(msg, state.lang);
    renderPlacementQuestion();
    showView("view-placement");
  });

  // 4. Test diagnostique 8 questions
  function renderPlacementQuestion() {
    const pq = PLACEMENT_QUESTIONS[state.placementIdx];
    const box = document.getElementById("placement-quiz-box");
    document.getElementById("place-counter").textContent = `${state.placementIdx + 1} / ${PLACEMENT_QUESTIONS.length}`;
    document.getElementById("place-progress").style.width = `${((state.placementIdx + 1) / PLACEMENT_QUESTIONS.length) * 100}%`;

    box.innerHTML = `
      <button type="button" class="audio-fab" id="btn-pq-audio">🔊</button>
      <div class="quiz-visual">${pq.art}</div>
      <h3>${pq.q[state.lang]}</h3>
      <div class="mcq-grid">
        ${pq.options.map((opt, idx) => `<button type="button" class="mcq-option" data-opt="${idx}">${opt}</button>`).join("")}
      </div>
    `;
    document.getElementById("btn-pq-audio").onclick = () => speakGoogleTTS(pq.audio, "en");
    box.querySelectorAll(".mcq-option").forEach((btn) => {
      btn.onclick = () => {
        if (Number(btn.dataset.opt) === pq.correct) {
          state.placementScore += pq.pts;
          btn.classList.add("correct");
        } else {
          btn.classList.add("wrong");
        }
        setTimeout(() => {
          state.placementIdx++;
          if (state.placementIdx < PLACEMENT_QUESTIONS.length) renderPlacementQuestion();
          else finishPlacement();
        }, 500);
      };
    });
  }

  function finishPlacement() {
    if (state.placementScore >= 13) state.unlockedChapterOrder = 3;
    else if (state.placementScore >= 7) state.unlockedChapterOrder = 2;
    else state.unlockedChapterOrder = 1;
    fireCelebration();
    enterWorld();
  }

  document.getElementById("btn-place-skip").onclick = () => {
    state.placementIdx++;
    if (state.placementIdx < PLACEMENT_QUESTIONS.length) renderPlacementQuestion();
    else finishPlacement();
  };

  // 5. Monde : 3 Chapitres x 3 Leçons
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

  function renderArchitecture(justUnlocked = null) {
    const dict = I18N[state.lang];
    document.getElementById("world-comp-svg").innerHTML = state.companion.svg;
    document.getElementById("world-speech").textContent = justUnlocked
      ? dict.chapter_unlocked_msg(justUnlocked)
      : dict.world_guide(state.name, state.companion.names[state.lang]);
    document.getElementById("magic-token").textContent = state.gender === "girl" ? "🗝️" : "⚽";
    document.getElementById("key-caption").textContent = dict.key_ready;

    const map = document.getElementById("interactive-architecture");
    map.innerHTML = CURRICULUM.map((ch) => {
      const unlocked = ch.order <= state.unlockedChapterOrder;
      const floorWord = state.gender === "girl" ? dict.floor_label : dict.chapter_label;
      return `
        <div class="stair-floor ${unlocked ? "unlocked" : "locked"}" id="floor-${ch.order}">
          <div class="floor-head">
            <span>${unlocked ? (state.gender === "girl" ? "🚪✨" : "🏟️⚡") : "🔒"} ${floorWord} ${ch.order} : ${ch.title}</span>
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
                  <small>${les.vocabDeck.length} mots • ${les.steps.length} défis</small>
                </button>`;
              })
              .join("")}
          </div>
        </div>`;
    }).join("");

    if (justUnlocked) {
      const targetFloor = document.getElementById(`floor-${justUnlocked}`);
      const token = document.getElementById("magic-token");
      if (targetFloor && token) {
        const tRect = token.getBoundingClientRect();
        const fRect = targetFloor.getBoundingClientRect();
        fireCelebration();
        token.style.transform = `translate(${fRect.left + 40 - tRect.left}px, ${fRect.top + 20 - tRect.top}px) rotate(360deg) scale(1.5)`;
        setTimeout(() => { token.style.transform = ""; }, 900);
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

  // 6. Leçon complète : Vocabulaire -> QCM Listening -> Ordre -> Speaking (Mots rouges) -> IA Writing
  function startLesson(chapter, lesson) {
    state.activeChapter = chapter;
    state.activeLesson = lesson;
    state.lessonPhase = "vocab";
    state.stepIdx = 0;
    state.remediation = [];
    document.getElementById("lesson-comp-svg").innerHTML = state.companion.svg;
    renderLessonBody();
    showView("view-lesson");
  }

  function renderLessonBody() {
    const les = state.activeLesson;
    const dict = I18N[state.lang];
    const total = 1 + les.steps.length;
    const current = state.lessonPhase === "vocab" ? 1 : 2 + state.stepIdx;

    document.getElementById("lesson-counter").textContent = `${current} / ${total}`;
    document.getElementById("lesson-progress").style.width = `${(current / total) * 100}%`;
    document.getElementById("ai-drawer").classList.add("hidden");

    const body = document.getElementById("dynamic-lesson-body");

    if (state.lessonPhase === "vocab") {
      const titleQ = {
        fr: `Découvrons le vocabulaire de « ${les.title} » (clique sur chaque carte pour écouter) :`,
        ar: `لنتعلم مفردات درس « ${les.title} » (اضغط على كل بطاقة للاستماع):`,
        en: `Let's learn the vocabulary of « ${les.title} » (click each card to listen):`,
      }[state.lang];
      document.getElementById("lesson-question-text").textContent = titleQ;
      document.getElementById("btn-speak-question").onclick = () => speakGoogleTTS(titleQ, state.lang);

      body.innerHTML = `
        <div class="vocab-cards-deck">
          ${les.vocabDeck
            .map(
              (v) => `
            <div class="vocab-flash" data-say="${v.en}">
              <span class="vf-emoji">${v.emoji}</span>
              <span class="vf-en">🔊 ${v.en}</span>
              <span class="vf-tr">${v.tr[state.lang]}</span>
            </div>`
            )
            .join("")}
        </div>
        <button type="button" class="primary-cta" id="btn-go-steps">${dict.btn_continue} ➡️</button>
      `;
      body.querySelectorAll(".vocab-flash").forEach((c) => {
        c.onclick = () => speakGoogleTTS(c.dataset.say, "en");
      });
      document.getElementById("btn-go-steps").onclick = () => {
        state.lessonPhase = "steps";
        state.stepIdx = 0;
        renderLessonBody();
      };
      return;
    }

    const step = les.steps[state.stepIdx];
    state.usedHint = false;
    document.getElementById("lesson-question-text").textContent = step.q[state.lang];
    document.getElementById("btn-speak-question").onclick = () => speakGoogleTTS(step.q[state.lang], state.lang);

    if (step.type === "mcq") {
      speakGoogleTTS(step.audioEn, "en");
      body.innerHTML = `
        <div style="text-align:center;margin:12px 0">
          <button type="button" class="audio-fab" id="btn-replay-mcq">🔊</button>
        </div>
        <div class="mcq-grid">
          ${step.options.map((o, i) => `<button type="button" class="mcq-option" data-i="${i}">${o}</button>`).join("")}
        </div>
      `;
      document.getElementById("btn-replay-mcq").onclick = () => speakGoogleTTS(step.audioEn, "en");
      body.querySelectorAll(".mcq-option").forEach((btn) => {
        btn.onclick = () => {
          const ok = Number(btn.dataset.i) === step.correctIdx;
          btn.classList.add(ok ? "correct" : "wrong");
          if (ok) {
            state.student.xp_points += 5;
            updateHud();
            fireCelebration();
          } else {
            state.remediation.push(step);
          }
          setTimeout(advanceLessonStep, 600);
        };
      });
    } else if (step.type === "order") {
      state.orderedWords = [];
      speakGoogleTTS(step.audioEn, "en");
      const drawOrder = () => {
        body.innerHTML = `
          <div class="sentence-dropzone">
            ${state.orderedWords.map((w, i) => `<button type="button" class="word-chip" data-rm="${i}">${w}</button>`).join("")}
          </div>
          <div class="word-bank">
            ${step.words.filter((w) => !state.orderedWords.includes(w)).map((w) => `<button type="button" class="word-chip" data-add="${w}">${w}</button>`).join("")}
          </div>
          <button type="button" class="primary-cta" id="btn-verify-order">${dict.btn_verify}</button>
        `;
        body.querySelectorAll("[data-add]").forEach((b) => { b.onclick = () => { state.orderedWords.push(b.dataset.add); drawOrder(); }; });
        body.querySelectorAll("[data-rm]").forEach((b) => { b.onclick = () => { state.orderedWords.splice(Number(b.dataset.rm), 1); drawOrder(); }; });
        document.getElementById("btn-verify-order").onclick = () => {
          const built = state.orderedWords.join(" ").toLowerCase().replace(/[?!.,]/g, "");
          const target = step.answerEn.toLowerCase().replace(/[?!.,]/g, "");
          if (built === target) {
            state.student.xp_points += 8;
            updateHud();
            fireCelebration();
            speakGoogleTTS(step.answerEn, "en");
            setTimeout(advanceLessonStep, 700);
          } else {
            state.remediation.push(step);
            speakGoogleTTS(dict.fb_retry, state.lang);
            advanceLessonStep();
          }
        };
      };
      drawOrder();
    } else if (step.type === "speaking") {
      // EXERCICE SPEAKING AVEC GPT-TRANSCRIBE & MOTS SOULIGNÉS EN ROUGE
      speakGoogleTTS(step.targetEn, "en");
      body.innerHTML = `
        <div class="speaking-box">
          <button type="button" class="audio-fab" id="btn-listen-target">🔊</button>
          <div class="target-phrase" id="speaking-target-display">${step.targetEn}</div>
          <button type="button" class="mic-record-btn" id="btn-record-speech">🎤 ${dict.btn_speak}</button>
          <div class="tools-row" style="justify-content:center;margin-top:14px">
            <button type="button" class="tool-btn" id="btn-skip-speaking">⏭️ ${dict.btn_skip}</button>
          </div>
        </div>
      `;
      document.getElementById("btn-listen-target").onclick = () => speakGoogleTTS(step.targetEn, "en");
      document.getElementById("btn-skip-speaking").onclick = () => {
        state.remediation.push(step);
        advanceLessonStep();
      };

      let recorder = null;
      let chunks = [];
      const recBtn = document.getElementById("btn-record-speech");
      recBtn.onclick = async () => {
        if (!recorder || recorder.state === "inactive") {
          try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            chunks = [];
            recorder = new MediaRecorder(stream);
            recorder.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };
            recorder.onstop = async () => {
              stream.getTracks().forEach((t) => t.stop());
              const blob = new Blob(chunks, { type: "audio/webm" });
              const fd = new FormData();
              fd.append("student_id", state.student.id);
              fd.append("expected_sentence", step.targetEn);
              fd.append("language", state.lang);
              fd.append("age", String(state.age));
              fd.append("file", blob, "speaking.webm");

              recBtn.textContent = "⏳ gpt-transcribe...";
              try {
                const res = await fetch(`${API_URL}/exercises/evaluate-speaking`, { method: "POST", body: fd });
                if (res.ok) {
                  const data = await res.json();
                  const sp = data.speaking_feedback;
                  // Surligne en rouge les mots mal prononcés
                  document.getElementById("speaking-target-display").innerHTML = sp.word_alignment
                    .map((w) => `<span class="${w.correct ? "word-ok" : "word-bad"}">${w.word}</span>`)
                    .join(" ");

                  showFeedbackDrawer(sp.is_correct, sp.feedback, sp.expected, []);
                  if (!sp.is_correct) state.remediation.push(step);
                  else {
                    state.student.xp_points += 12;
                    updateHud();
                    fireCelebration();
                  }
                }
              } catch (_) {}
              recBtn.classList.remove("recording");
              recBtn.textContent = `🎤 ${dict.btn_speak}`;
            };
            recorder.start();
            recBtn.classList.add("recording");
            recBtn.textContent = `⏹️ ${dict.btn_stop}`;
          } catch (_) {
            alert("Autorise le microphone dans la barre d'adresse (http://127.0.0.1:5500).");
          }
        } else {
          recorder.stop();
        }
      };
    } else {
      // Étape ai_write (Expression écrite + LLM sécurisé enfant)
      body.innerHTML = `
        <textarea id="student-response" rows="2" placeholder="${dict.placeholder_answer}"></textarea>
        <div class="tools-row">
          <button type="button" id="btn-hint" class="tool-btn warn">💡 ${dict.btn_hint}</button>
          <button type="button" id="btn-skip-ex" class="tool-btn">⏭️ ${dict.btn_skip}</button>
        </div>
        <button type="button" id="btn-check-answer" class="primary-cta">${dict.btn_verify}</button>
      `;
      document.getElementById("btn-hint").onclick = () => {
        state.usedHint = true;
        const h = step.hint[state.lang];
        speakGoogleTTS(h, state.lang);
        document.getElementById("lesson-question-text").textContent += ` (${h})`;
      };
      document.getElementById("btn-skip-ex").onclick = () => {
        state.remediation.push(step);
        advanceLessonStep();
      };
      document.getElementById("btn-check-answer").onclick = async () => {
        const answer = document.getElementById("student-response").value.trim();
        let fb = null;
        try {
          const res = await fetch(`${API_URL}/exercises/evaluate-text`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              student_id: state.student.id,
              question: step.q[state.lang],
              user_answer: answer,
              language: state.lang,
              age: state.age,
              level_order: state.activeChapter.order,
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
              updateHud();
            }
          }
        } catch (_) {}

        if (!fb) {
          const ok = answer.length >= 3;
          fb = { is_correct: ok, corrected_answer: step.modelEn, feedback: ok ? dict.fb_great : dict.fb_retry, visual_schema: [step.modelEn] };
        }
        if (fb.is_correct) {
          state.student.xp_points += 10;
          updateHud();
          fireCelebration();
        } else {
          state.remediation.push(step);
        }
        showFeedbackDrawer(fb.is_correct, fb.feedback, fb.corrected_answer, fb.visual_schema || []);
      };
    }
  }

  function showFeedbackDrawer(isCorrect, message, correctedEn, schemaList) {
    const dict = I18N[state.lang];
    const drawer = document.getElementById("ai-drawer");
    drawer.className = `ai-drawer ${isCorrect ? "" : "retry"}`;
    document.getElementById("ai-icon").textContent = isCorrect ? "🎉" : "💡";
    document.getElementById("ai-title").textContent = isCorrect ? dict.fb_great : dict.fb_retry;
    document.getElementById("ai-msg").textContent = message;
    document.getElementById("ai-corrected-en").textContent = correctedEn;
    document.getElementById("ai-steps-list").innerHTML = schemaList.map((s) => `<li>${s}</li>`).join("");
    drawer.classList.remove("hidden");

    speakGoogleTTS(message, state.lang);
    document.getElementById("btn-speak-feedback").onclick = () => speakGoogleTTS(message, state.lang);
    document.getElementById("btn-speak-correction").onclick = () => speakGoogleTTS(correctedEn, "en");
  }

  function advanceLessonStep() {
    state.stepIdx++;
    if (state.stepIdx < state.activeLesson.steps.length) {
      renderLessonBody();
      return;
    }
    if (state.remediation.length > 0) {
      state.activeLesson.steps = [...state.remediation];
      state.remediation = [];
      state.stepIdx = 0;
      renderLessonBody();
      return;
    }

    state.completedLessonIds.add(state.activeLesson.id);
    if (state.gender === "girl") state.student.leaves_count += 3;
    else state.student.balls_count += 3;
    updateHud();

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

  document.getElementById("btn-next-ex").onclick = advanceLessonStep;
  document.getElementById("btn-close-lesson").onclick = () => showView("view-world");

  // Contrôle vitesse lente Beginner (🐢)
  document.getElementById("btn-speed").onclick = (e) => {
    state.slowSpeech = !state.slowSpeech;
    e.currentTarget.classList.toggle("active-slow", state.slowSpeech);
  };

  // Profil & Citation
  document.getElementById("btn-profile").onclick = () => {
    document.getElementById("modal-comp-svg").innerHTML = state.companion.svg;
    document.getElementById("modal-player-title").textContent = `${state.name} (${state.age})`;
    document.getElementById("modal-player-stats").textContent = `${state.student.xp_points} XP • ${state.gender === "girl" ? `🌸 ${state.student.leaves_count}` : `⚽ ${state.student.balls_count}`}`;
    const vals = [3, 6, 4, 8, 5, 7, Math.max(3, state.student.leaves_count || state.student.balls_count || 3)];
    document.getElementById("weekly-chart").innerHTML = vals.map((v, i) => `<div class="c-col"><div class="c-bar" style="height:${v * 12}px"></div><small>${i + 1}</small></div>`).join("");
    document.getElementById("modal-profile").classList.remove("hidden");
  };
  document.getElementById("btn-close-modal").onclick = () => document.getElementById("modal-profile").classList.add("hidden");
  document.getElementById("btn-open-quote").onclick = () => {
    document.getElementById("modal-quote").classList.remove("hidden");
    speakGoogleTTS("Every small step in English takes you far!", "en");
  };
  document.getElementById("btn-listen-quote").onclick = () => speakGoogleTTS("Every small step in English takes you far!", "en");
  document.getElementById("btn-close-quote").onclick = () => document.getElementById("modal-quote").classList.add("hidden");
});