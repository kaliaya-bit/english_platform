(function () {
  const API_BASE = window.location.port === "5500"
    ? `${window.location.protocol}//${window.location.hostname}:8000`
    : window.location.origin;

  const AVATARS = [
    {
      id: "girl_pigtails",
      name: "Lina",
      img: `<img src="assets/avatar_lina.png" alt="Lina" style="width:100%;height:100%;object-fit:cover;border-radius:50%;display:block;" />`
    },
    {
      id: "boy_smile",
      name: "Sami",
      img: `<img src="assets/avatar_sami.png" alt="Sami" style="width:100%;height:100%;object-fit:cover;border-radius:50%;display:block;" />`
    }
  ];

  const PADLOCK_SVG = `
    <svg class="big-padlock-badge" viewBox="0 0 80 90">
      <path d="M22 38 V25 A18 18 0 0 1 58 24 V38" fill="none" stroke="#94a3b8" stroke-width="8" stroke-linecap="round"/>
      <path d="M22 38 V25 A18 18 0 0 1 58 24 V38" fill="none" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/>
      <rect x="12" y="36" width="56" height="46" rx="11" fill="#cbd5e1" stroke="#64748b" stroke-width="2.5"/>
      <rect x="16" y="40" width="48" height="38" rx="8" fill="#e2e8f0"/>
      <circle cx="40" cy="55" r="5.5" fill="#334155"/>
      <path d="M37.5 58 L36 69 H44 L42.5 58 Z" fill="#334155"/>
    </svg>
  `;

  const CHAPTER_ILLUSTRATIONS = {
    ch1: `<img src="assets/ch1_banner.png" alt="Greetings, Numbers & Colors" style="width:100%;height:100%;object-fit:cover;display:block;" />`,
    ch2: `<img src="assets/ch2_banner.png" alt="School & Classroom" style="width:100%;height:100%;object-fit:cover;display:block;" />`,
    ch3: `<img src="assets/ch3_banner.png" alt="Family & Animals" style="width:100%;height:100%;object-fit:cover;display:block;" />`
  };

  const CHAPTER_BACKGROUNDS_BY_LEVEL = {
    1: {
      1: "assets/WhatsApp Image 2026-12-12 at 00.08.12.jpeg",
      2: "assets/WhatsApp Image 2026-12-12 at 00.08.28.jpeg",
      3: "assets/WhatsApp Image 2026-12-12 at 00.08.45.jpeg"
    },
    2: {
      1: "assets/WhatsApp Image 2026-12-12 at 00.17.39.jpeg",
      2: "assets/WhatsApp Image 2026-12-12 at 00.17.52.jpeg",
      3: "assets/WhatsApp Image 2026-12-12 at 00.18.03.jpeg"
    },
    3: {
      1: "assets/WhatsApp Image 2026-12-12 at 00.20.06.jpeg",
      2: "assets/WhatsApp Image 2026-12-12 at 00.20.21.jpeg",
      3: "assets/WhatsApp Image 2026-12-12 at 00.20.32.jpeg"
    }
  };

  const PALACE_CHALLENGES_BY_LEVEL = {
    1: {
      badge: "Palais Défi 👑",
      title: "Le Palais des Mots Magiques",
      question: "Comment dit-on « Bonjour » en anglais ?",
      options: [
        { en: "Hello", fr: "Bonjour", ar: "مرحباً" },
        { en: "Goodbye", fr: "Au revoir", ar: "إلى اللقاء" },
        { en: "Blue", fr: "Bleu", ar: "أزرق" }
      ],
      answer: "Hello",
      xp: 25
    },
    2: {
      badge: "Palais Défi 👑",
      title: "Le Palais de la Ville Animée",
      question: "Quelle phrase est correcte pour dire « J'aime l'école » ?",
      options: [
        { en: "I like school.", fr: "J'aime l'école.", ar: "أنا أحب المدرسة." },
        { en: "She liking school.", fr: "Phrase incorrecte", ar: "جملة غير صحيحة" },
        { en: "We is school.", fr: "Phrase incorrecte", ar: "جملة غير صحيحة" }
      ],
      answer: "I like school.",
      xp: 35
    },
    3: {
      badge: "Palais Défi 👑",
      title: "Le Palais des Grands Explorateurs",
      question: "Complète : « Yesterday, we ___ to the park. »",
      options: [
        { en: "went", fr: "sommes allés", ar: "ذهبنا" },
        { en: "go", fr: "aller", ar: "نذهب" },
        { en: "going", fr: "allant", ar: "ذاهبون" }
      ],
      answer: "went",
      xp: 50
    }
  };

  const CHAPTERS_DATA = [
    {
      number: 1,
      level: 1,
      title: "Greetings & Alphabet",
      unlocked: true,
      lessonsCount: 3,
      progressPercent: 0,
      artKey: "ch1",
      cityBg: CHAPTER_BACKGROUNDS_BY_LEVEL[1][1],
      lessons: [
        {
          id: "1.1",
          order: 1,
          title: "1.1 Alphabet & Numbers",
          fullTitle: "Lesson 1.1: Alphabet & Numbers",
          desc: "Apprends à prononcer les lettres de l'alphabet de A à Z et à compter de 1 à 10 en anglais !",
          houseImg: "assets/lessons/lesson_1_1.svg",
          fallbackImg: "assets/lesson_1_1.png",
          activePos: "bottom: 18px; right: 16px;",
          lockedPos: "bottom: 18px; right: 16px;",
          pointClass: "point-right",
          avatarPos: "bottom: 34px; right: 215px;"
        },
        {
          id: "1.2",
          order: 2,
          title: "1.2 Hello & Goodbye",
          fullTitle: "Lesson 1.2: Hello & Goodbye",
          desc: "Apprends à saluer tes amis le matin, dire merci et au revoir en anglais !",
          houseImg: "assets/lessons/lesson_1_2.svg",
          fallbackImg: "assets/ch1_banner.png",
          activePos: "bottom: 175px; left: 16px;",
          lockedPos: "bottom: 175px; left: 16px;",
          pointClass: "point-left",
          avatarPos: "bottom: 195px; left: 205px;"
        },
        {
          id: "1.3",
          order: 3,
          title: "1.3 Colors & Shapes",
          fullTitle: "Lesson 1.3: Colors & Shapes",
          desc: "Découvre la maison arc-en-ciel des couleurs (Red, Blue, Yellow, Green) et des formes !",
          houseImg: "assets/lessons/lesson_1_3.svg",
          fallbackImg: "assets/vocab_sun.png",
          activePos: "top: 92px; right: 16px;",
          lockedPos: "top: 92px; right: 16px;",
          pointClass: "point-right",
          avatarPos: "top: 112px; right: 215px;"
        }
      ]
    },
    {
      number: 2,
      level: 1,
      title: "School & Classroom",
      unlocked: false,
      lessonsCount: 3,
      progressPercent: 0,
      artKey: "ch2",
      cityBg: CHAPTER_BACKGROUNDS_BY_LEVEL[1][2],
      lessons: [
        {
          id: "2.1",
          order: 1,
          title: "2.1 School Things",
          fullTitle: "Lesson 2.1: School Things",
          desc: "Découvre le vocabulaire du cartable : pen, pencil, ruler, eraser et notebook !",
          houseImg: "assets/lessons/lesson_2_1.svg",
          fallbackImg: "assets/vocab_book.png",
          activePos: "bottom: 18px; right: 16px;",
          lockedPos: "bottom: 18px; right: 16px;",
          pointClass: "point-right",
          avatarPos: "bottom: 34px; right: 215px;"
        },
        {
          id: "2.2",
          order: 2,
          title: "2.2 Classroom Actions",
          fullTitle: "Lesson 2.2: Classroom Actions",
          desc: "Apprends les consignes de la classe : stand up, sit down, open your book, listen !",
          houseImg: "assets/lessons/lesson_2_2.svg",
          fallbackImg: "assets/ch2_banner.png",
          activePos: "bottom: 175px; left: 16px;",
          lockedPos: "bottom: 175px; left: 16px;",
          pointClass: "point-left",
          avatarPos: "bottom: 195px; left: 205px;"
        },
        {
          id: "2.3",
          order: 3,
          title: "2.3 Days of the Week",
          fullTitle: "Lesson 2.3: Days of the Week",
          desc: "Chante et retiens les 7 jours de la semaine de Monday à Sunday !",
          houseImg: "assets/lessons/lesson_2_3.svg",
          fallbackImg: "assets/ch2_banner.png",
          activePos: "top: 92px; right: 16px;",
          lockedPos: "top: 92px; right: 16px;",
          pointClass: "point-right",
          avatarPos: "top: 112px; right: 215px;"
        }
      ]
    },
    {
      number: 3,
      level: 1,
      title: "Family & Animals",
      unlocked: false,
      lessonsCount: 3,
      progressPercent: 0,
      artKey: "ch3",
      cityBg: CHAPTER_BACKGROUNDS_BY_LEVEL[1][3],
      lessons: [
        {
          id: "3.1",
          order: 1,
          title: "3.1 My Family",
          fullTitle: "Lesson 3.1: My Family",
          desc: "Présente les membres de ta famille : mother, father, sister, brother, grandma !",
          houseImg: "assets/lessons/lesson_3_1.svg",
          fallbackImg: "assets/ch3_banner.png",
          activePos: "bottom: 18px; right: 16px;",
          lockedPos: "bottom: 18px; right: 16px;",
          pointClass: "point-right",
          avatarPos: "bottom: 34px; right: 215px;"
        },
        {
          id: "3.2",
          order: 2,
          title: "3.2 Farm & Pet Animals",
          fullTitle: "Lesson 3.2: Farm & Pet Animals",
          desc: "Visite la ferme des animaux : cat, dog, cow, sheep, horse et duck !",
          houseImg: "assets/lessons/lesson_3_2.svg",
          fallbackImg: "assets/vocab_cat.png",
          activePos: "bottom: 175px; left: 16px;",
          lockedPos: "bottom: 175px; left: 16px;",
          pointClass: "point-left",
          avatarPos: "bottom: 195px; left: 205px;"
        },
        {
          id: "3.3",
          order: 3,
          title: "3.3 I Like / I Don't Like",
          fullTitle: "Lesson 3.3: I Like / I Don't Like",
          desc: "Exprime tes goûts en anglais avec I like et I don't like !",
          houseImg: "assets/lessons/lesson_3_3.svg",
          fallbackImg: "assets/vocab_apple.png",
          activePos: "top: 92px; right: 16px;",
          lockedPos: "top: 92px; right: 16px;",
          pointClass: "point-right",
          avatarPos: "top: 112px; right: 215px;"
        }
      ]
    }
  ];

  const LESSON_CONTENT = {
    "1.1": {
      vocab: [
        { img: "assets/vocab_boy.png", en: "Boy", fr: "Un garçon", ar: "ولد" },
        { img: "assets/vocab_cat.png", en: "Cat", fr: "Un chat", ar: "قطة" },
        { img: "assets/vocab_dog.png", en: "Dog", fr: "Un chien", ar: "كلب" },
        { img: "assets/vocab_book.png", en: "Book", fr: "Un livre", ar: "كتاب" },
        { img: "assets/vocab_sun.png", en: "Sun", fr: "Le soleil", ar: "الشمس" }
      ],
      grammarRule: {
        title: "Règle de Grammaire : This is...",
        text: "Pour désigner un objet ou une personne qui est tout près de toi, utilise : <strong>\"This is...\"</strong> !",
        exampleEn: "This is an apple.",
        exampleFr: "Ceci est une pomme.",
        exampleAr: "هذه تفاحة.",
        board: "🍎 → \"This is an apple.\""
      },
      grammarBuilder: {
        promptFr: "Ceci est un garçon",
        promptAr: "هذا ولد",
        img: "assets/vocab_boy.png",
        bank: ["boy", "is", "This", "cat", "a"],
        answer: "This is a boy",
        hint: "Commence par le mot démonstratif qui veut dire 'Ceci' suivi du verbe 'être'."
      },
      speaking: [
        { en: "Hello, my name is Lina.", fr: "Bonjour, je m'appelle Lina.", ar: "مرحباً، اسمي لينا." },
        { en: "This is an apple.", fr: "Ceci est une pomme.", ar: "هذه تفاحة." }
      ]
    },
    "1.2": {
      vocab: [
        { emoji: "👋", en: "Hello", fr: "Bonjour", ar: "مرحباً" },
        { emoji: "🌅", en: "Good morning", fr: "Bonjour (le matin)", ar: "صباح الخير" },
        { emoji: "😊", en: "How are you?", fr: "Comment vas-tu ?", ar: "كيف حالك؟" },
        { emoji: "🙏", en: "Thank you", fr: "Merci", ar: "شكراً لك" },
        { emoji: "🚪", en: "Goodbye", fr: "Au revoir", ar: "إلى اللقاء" }
      ],
      grammarRule: {
        title: "Règle de Grammaire : Saluer et répondre",
        text: "Quand un ami te demande <strong>\"How are you?\"</strong>, réponds avec le sourire : <strong>\"I am fine, thank you!\"</strong>",
        exampleEn: "I am fine, thank you!",
        exampleFr: "Je vais bien, merci !",
        exampleAr: "أنا بخير، شكراً لك!",
        board: "👋 How are you? → \"I am fine!\""
      },
      grammarBuilder: {
        promptFr: "Comment vas-tu ?",
        promptAr: "كيف حالك؟",
        emoji: "👋",
        bank: ["you?", "are", "How", "hello"],
        answer: "How are you?",
        hint: "Place le mot interrogatif 'Comment' tout au début."
      },
      speaking: [
        { en: "Hello! Good morning.", fr: "Bonjour ! Bon matin.", ar: "مرحباً! صباح الخير." }
      ]
    },
    "1.3": {
      vocab: [
        { emoji: "🔴", en: "Red", fr: "Rouge", ar: "أحمر" },
        { emoji: "🔵", en: "Blue", fr: "Bleu", ar: "أزرق" },
        { emoji: "🟡", en: "Yellow", fr: "Jaune", ar: "أصفر" },
        { emoji: "🟢", en: "Green", fr: "Vert", ar: "أخضر" },
        { emoji: "⭕", en: "Circle", fr: "Un cercle", ar: "دائرة" }
      ],
      grammarRule: {
        title: "Règle de Grammaire : La couleur avant le nom",
        text: "En anglais, la couleur se place <strong>avant</strong> le nom de l'objet : <strong>a red apple</strong> (une pomme rouge).",
        exampleEn: "The sun is yellow.",
        exampleFr: "Le soleil est jaune.",
        exampleAr: "الشمس صفراء.",
        board: "☀️ → \"The sun is yellow.\""
      },
      grammarBuilder: {
        promptFr: "Le soleil est jaune",
        promptAr: "الشمس صفراء",
        img: "assets/vocab_sun.png",
        bank: ["yellow", "is", "sun", "The", "blue"],
        answer: "The sun is yellow",
        hint: "Commence par l'article 'The' et l'astre qui brille dans le ciel."
      },
      speaking: [
        { en: "The sun is yellow.", fr: "Le soleil est jaune.", ar: "الشمس صفراء." }
      ]
    },
    "2.1": {
      vocab: [
        { emoji: "🎒", en: "Schoolbag", fr: "Un cartable", ar: "حقيبة مدرسية" },
        { emoji: "✏️", en: "Pencil", fr: "Un crayon", ar: "قلم رصاص" },
        { emoji: "🖊️", en: "Pen", fr: "Un stylo", ar: "قلم حبر" },
        { emoji: "📏", en: "Ruler", fr: "Une règle", ar: "مسطرة" },
        { img: "assets/vocab_book.png", en: "Book", fr: "Un livre", ar: "كتاب" }
      ],
      grammarRule: {
        title: "Règle de Grammaire : I have a...",
        text: "Pour dire ce que tu as dans ton cartable, utilise <strong>\"I have a...\"</strong> (J'ai un/une...).",
        exampleEn: "I have a blue pen.",
        exampleFr: "J'ai un stylo bleu.",
        exampleAr: "لدي قلم أزرق.",
        board: "🖊️ → \"I have a blue pen.\""
      },
      grammarBuilder: {
        promptFr: "J'ai un livre",
        promptAr: "لدي كتاب",
        img: "assets/vocab_book.png",
        bank: ["book", "have", "I", "a", "pen"],
        answer: "I have a book",
        hint: "Utilise le pronom 'Je' suivi du verbe 'avoir'."
      },
      speaking: [
        { en: "I have a red schoolbag.", fr: "J'ai un cartable rouge.", ar: "لدي حقيبة حمراء." }
      ]
    },
    "2.2": {
      vocab: [
        { emoji: "🧍", en: "Stand up", fr: "Lève-toi", ar: "قف" },
        { emoji: "🪑", en: "Sit down", fr: "Assieds-toi", ar: "اجلس" },
        { emoji: "👂", en: "Listen", fr: "Écoute", ar: "استمع" },
        { emoji: "📖", en: "Open your book", fr: "Ouvre ton livre", ar: "افتح كتابك" },
        { emoji: "✋", en: "Raise your hand", fr: "Lève la main", ar: "ارفع يدك" }
      ],
      grammarRule: {
        title: "Règle de Grammaire : Les consignes en classe",
        text: "En anglais, pour donner une consigne polie en classe, on utilise le verbe directement : <strong>Listen!</strong> / <strong>Open your book!</strong>",
        exampleEn: "Please, open your book.",
        exampleFr: "S'il te plaît, ouvre ton livre.",
        exampleAr: "من فضلك، افتح كتابك.",
        board: "📖 → \"Open your book!\""
      },
      grammarBuilder: {
        promptFr: "Ouvre ton livre",
        promptAr: "افتح كتابك",
        img: "assets/vocab_book.png",
        bank: ["book", "your", "Open", "pen"],
        answer: "Open your book",
        hint: "Commence par le verbe d'action qui signifie 'Ouvrir'."
      },
      speaking: [
        { en: "Open your English book.", fr: "Ouvre ton livre d'anglais.", ar: "افتح كتاب اللغة الإنجليزية." }
      ]
    },
    "2.3": {
      vocab: [
        { emoji: "📅", en: "Monday", fr: "Lundi", ar: "الإثنين" },
        { emoji: "📅", en: "Tuesday", fr: "Mardi", ar: "الثلاثاء" },
        { emoji: "📅", en: "Wednesday", fr: "Mercredi", ar: "الأربعاء" },
        { emoji: "📅", en: "Friday", fr: "Vendredi", ar: "الجمعة" },
        { emoji: "🌞", en: "Sunday", fr: "Dimanche", ar: "الأحد" }
      ],
      grammarRule: {
        title: "Règle de Grammaire : Les jours de la semaine",
        text: "En anglais, les jours de la semaine commencent toujours par une <strong>majuscule</strong> (Monday, Friday, Sunday).",
        exampleEn: "Today is Monday.",
        exampleFr: "Aujourd'hui c'est lundi.",
        exampleAr: "اليوم هو الإثنين.",
        board: "📅 → \"Today is Monday.\""
      },
      grammarBuilder: {
        promptFr: "Aujourd'hui c'est lundi",
        promptAr: "اليوم هو الإثنين",
        emoji: "📅",
        bank: ["Monday", "is", "Today", "Sunday"],
        answer: "Today is Monday",
        hint: "Place le mot 'Aujourd'hui' au début de la phrase."
      },
      speaking: [
        { en: "Today is Monday.", fr: "Aujourd'hui c'est lundi.", ar: "اليوم هو الإثنين." }
      ]
    },
    "3.1": {
      vocab: [
        { emoji: "👩", en: "Mother", fr: "Maman", ar: "الأم" },
        { emoji: "👨", en: "Father", fr: "Papa", ar: "الأب" },
        { emoji: "👧", en: "Sister", fr: "La sœur", ar: "الأخت" },
        { img: "assets/vocab_boy.png", en: "Brother", fr: "Le frère", ar: "الأخ" },
        { emoji: "👵", en: "Grandma", fr: "Grand-mère", ar: "الجدة" }
      ],
      grammarRule: {
        title: "Règle de Grammaire : She is / He is",
        text: "Pour présenter une fille ou une femme, utilise <strong>She is</strong>. Pour un garçon ou un homme, utilise <strong>He is</strong>.",
        exampleEn: "She is my mother.",
        exampleFr: "Elle est ma mère.",
        exampleAr: "هي أمي.",
        board: "👩 → \"She is my mother.\""
      },
      grammarBuilder: {
        promptFr: "Il est mon frère",
        promptAr: "هو أخي",
        img: "assets/vocab_boy.png",
        bank: ["brother", "my", "is", "He", "She"],
        answer: "He is my brother",
        hint: "Choisis le pronom masculin 'Il' pour commencer."
      },
      speaking: [
        { en: "She is my mother.", fr: "Elle est ma mère.", ar: "هي أمي." }
      ]
    },
    "3.2": {
      vocab: [
        { img: "assets/vocab_cat.png", en: "Cat", fr: "Un chat", ar: "قطة" },
        { img: "assets/vocab_dog.png", en: "Dog", fr: "Un chien", ar: "كلب" },
        { emoji: "🐄", en: "Cow", fr: "Une vache", ar: "بقرة" },
        { emoji: "🐑", en: "Sheep", fr: "Un mouton", ar: "خروف" },
        { emoji: "🦆", en: "Duck", fr: "Un canard", ar: "بطة" }
      ],
      grammarRule: {
        title: "Règle de Grammaire : It is a...",
        text: "Pour parler d'un animal en anglais, on utilise le pronom <strong>\"It is a...\"</strong> : <strong>It is a cat.</strong>",
        exampleEn: "It is a small cat.",
        exampleFr: "C'est un petit chat.",
        exampleAr: "إنها قطة صغيرة.",
        board: "🐱 → \"It is a cat.\""
      },
      grammarBuilder: {
        promptFr: "C'est un chien",
        promptAr: "إنه كلب",
        img: "assets/vocab_dog.png",
        bank: ["dog", "a", "is", "It", "cat"],
        answer: "It is a dog",
        hint: "Pour un animal, on commence par le pronom neutre suivi de 'is'."
      },
      speaking: [
        { en: "It is a cute cat.", fr: "C'est un chat mignon.", ar: "إنها قطة لطيفة." }
      ]
    },
    "3.3": {
      vocab: [
        { img: "assets/vocab_apple.png", en: "Apple", fr: "Une pomme", ar: "تفاحة" },
        { emoji: "🍌", en: "Banana", fr: "Une banane", ar: "موزة" },
        { emoji: "🥛", en: "Milk", fr: "Du lait", ar: "حليب" },
        { emoji: "👍", en: "I like", fr: "J'aime", ar: "أنا أحب" },
        { emoji: "👎", en: "I don't like", fr: "Je n'aime pas", ar: "أنا لا أحب" }
      ],
      grammarRule: {
        title: "Règle de Grammaire : I like / I don't like",
        text: "Pour dire ce que tu aimes, dis <strong>\"I like...\"</strong>. Pour dire ce que tu n'aimes pas, dis <strong>\"I don't like...\"</strong>.",
        exampleEn: "I like red apples!",
        exampleFr: "J'aime les pommes rouges !",
        exampleAr: "أنا أحب التفاح الأحمر!",
        board: "🍎👍 → \"I like apples!\""
      },
      grammarBuilder: {
        promptFr: "J'aime les pommes",
        promptAr: "أنا أحب التفاح",
        img: "assets/vocab_apple.png",
        bank: ["apples", "like", "I", "bananas"],
        answer: "I like apples",
        hint: "Commence par 'Je', puis le verbe 'aimer', puis le fruit rouge."
      },
      speaking: [
        { en: "I like red apples.", fr: "J'aime les pommes rouges.", ar: "أنا أحب التفاح الأحمر." }
      ]
    }
  };

  const I18N = {
    fr: {
      dir: "ltr",
      nav_home: "Accueil",
      nav_about: "À propos",
      nav_contact: "Contact",
      btn_login: "Connexion",
      btn_register: "Inscription",
      btn_my_space: "Mon Espace",
      btn_logout: "Déconnexion",
      footer_tagline: "Learn English, Have Fun!",
      hero_title: "Hello, Young Learners!",
      hero_subtitle: "Your English Journey Starts Here!",
      hero_desc:
        "Explore new lessons, practice your English, and build your skills one step at a time. Funglish makes learning English simple and accessible for every young learner.",
      hero_invite: "Ready to start your English journey?",
      hero_cta: "Start Learning",
      feat1_title: "Interactive Lessons",
      feat1_desc: "Learn step by step!",
      feat2_title: "Useful Exercises",
      feat2_desc: "Practice what you learn!",
      feat3_title: "Track Your Progress",
      feat3_desc: "See how much you improve!",
      about_title: "About Funglish",
      who_title: "Who We Are",
      who_desc:
        "Funglish is an online English learning platform designed especially for 5th-grade primary school students. It provides a simple and interactive learning environment where young learners can develop their English skills step by step.",
      mission_title: "Our Mission",
      mission_desc:
        "Our mission is to make learning English easier and more accessible for every student. We want to help children build their confidence and improve their abilities at their own pace.",
      offer_title: "What We Offer",
      offer1_title: "Structured Lessons",
      offer1_desc: "Organized lessons divided into different levels and chapters.",
      offer2_title: "Interactive Exercises",
      offer2_desc: "Different activities to practice and strengthen English skills.",
      offer3_title: "Level Assessment",
      offer3_desc: "An initial test to identify each student's learning level.",
      offer4_title: "Progress Tracking",
      offer4_desc: "A way for students to follow their learning progress.",
      skills_title: "Skills You Can Develop",
      skill_1: "Vocabulary",
      skill_2: "Listening",
      skill_3: "Speaking",
      skill_4: "Writing",
      skill_5: "Reading",
      skill_6: "Grammar",
      closing_desc:
        "Every new lesson is an opportunity to learn something new. Take your first step and enjoy your English learning journey!",
      closing_title: "Ready to Start Learning?",
      contact_title: "Contact Us",
      touch_title: "Get in Touch!",
      touch_subtitle: "We'd love to hear from you!",
      question_title: "Have a Question?",
      question_desc:
        "If you have any questions, suggestions or need help, feel free to send us a message. We're happy to hear from you!",
      form_send_title: "Send Us a Message",
      label_name: "Your Name",
      label_email: "Your Email",
      label_subject: "Subject",
      label_message: "Your Message",
      btn_send_message: "Send Message",
      err_required: "Ce champ est obligatoire.",
      err_email_invalid: "Veuillez saisir une adresse e-mail valide.",
      contact_sent_ok: "Votre message a bien été envoyé !",
      contact_final: "Thank you for being part of Funglish. We're always happy to hear your feedback!",
      reg_title: "Créer un compte",
      reg_subtitle: "Rejoins l'aventure Funglish !",
      reg_gmail_ph: "Entrez votre adresse Gmail",
      reg_pwd_ph: "Créez un mot de passe",
      reg_confirm_ph: "Confirmez votre mot de passe",
      reg_submit: "Créer mon compte →",
      reg_err_gmail: "Veuillez saisir une adresse @gmail.com valide.",
      reg_err_pwd: "Le mot de passe doit contenir au moins 6 caractères.",
      reg_err_match: "Les deux mots de passe ne correspondent pas.",
      reg_err_exists: "Cette adresse Gmail est déjà inscrite et vérifiée.",
      verify_title: "Vérifie ton adresse e-mail !",
      verify_resend: "Renvoyer l'e-mail",
      verify_change: "Modifier mon adresse e-mail",
      verify_resent_ok: "Un nouveau lien de vérification a été envoyé !",
      or_sep: "OU",
      already_account: "Vous avez déjà un compte ?",
      login_link: "Connectez-vous",
      prof_title: "Félicitations ! Ton compte est prêt !",
      prof_subtitle: "Faisons connaissance ! Complète ton profil pour commencer l'aventure Funglish.",
      prof_name_label: "Nom ou prénom *",
      prof_name_ph: "Comment tu t'appelles ?",
      prof_gender_label: "Genre *",
      prof_girl: "Fille",
      prof_boy: "Garçon",
      prof_age_label: "Âge *",
      prof_age_ph: "Choisis ton âge",
      prof_submit: "Enregistrer et continuer →",
      prof_err_missing: "Merci de remplir tous les champs obligatoires.",
      log_title: "Content de te revoir !",
      log_subtitle: "Connecte-toi pour continuer ton aventure sur Funglish.",
      log_email_ph: "Entre ton adresse e-mail",
      log_pwd_ph: "Entre ton mot de passe",
      log_forgot: "Mot de passe oublié ?",
      log_submit: "Se connecter →",
      log_err_not_found: "Aucun compte ne correspond à cette adresse e-mail. Tu n'as pas encore de compte ? Crée-en un !",
      log_err_wrong_pwd: "Mot de passe incorrect. Réessaie.",
      log_err_unverified: "Ton adresse Gmail n'est pas encore vérifiée. Consulte ta boîte de réception.",
      no_account: "Tu n'as pas encore de compte ?",
      days_suffix: "Jours",
      stars_label: "Étoiles",
      streak_consecutive: "7 Jours consécutifs",
      leaves_label: "Feuilles",
      balls_label: "Ballons",
      profile_label: "Profil",
      level_subtitle: "PARCOURS FUNGLISH",
      page_title: "Mes Chapitres d'Anglais",
      chap_prefix: "CHAPITRE",
      status_open: "OUVERT",
      status_locked: "VERROUILLÉ",
      lessons_word: "Leçons",
      completed_word: "complété",
      cta_start: "Commencer >",
      unlock_hint: (prev) => `Termine le Chapitre ${prev} pour débloquer`,
      modal_profile_title: "Mon Profil & Paramètres",
      label_student_name: "Prénom de l'élève",
      label_lang: "Langue d'interface (FR / AR / EN)",
      label_universe: "Univers & Récompenses",
      label_avatar: "Avatar personnalisé",
      sound_title: "🎵 Sons & Effets",
      sound_description: "🔊 Effets sonores & voix",
      btn_save: "Enregistrer"
    },
    ar: {
      dir: "rtl",
      nav_home: "الرئيسية",
      nav_about: "من نحن",
      nav_contact: "اتصل بنا",
      btn_login: "تسجيل الدخول",
      btn_register: "إنشاء حساب",
      btn_my_space: "مساحتي",
      btn_logout: "تسجيل الخروج",
      footer_tagline: "تعلّم الإنجليزية واستمتع!",
      hero_title: "Hello, Young Learners!",
      hero_subtitle: "Your English Journey Starts Here!",
      hero_desc:
        "اكتشف دروساً جديدة، وتدرّب على اللغة الإنجليزية، وطوّر مهاراتك خطوة بخطوة. تجعل منصة Funglish تعلّم الإنجليزية بسيطاً ومتاحاً لكل متعلم صغير.",
      hero_invite: "هل أنت مستعد لبدء رحلتك في تعلّم الإنجليزية؟",
      hero_cta: "ابدأ التعلّم",
      feat1_title: "دروس تفاعلية",
      feat1_desc: "تعلّم خطوة بخطوة!",
      feat2_title: "تمارين مفيدة",
      feat2_desc: "تدرّب على ما تتعلمه!",
      feat3_title: "تتبّع تقدّمك",
      feat3_desc: "شاهد مدى تحسّن مستواك!",
      about_title: "About Funglish",
      who_title: "Who We Are",
      who_desc:
        "Funglish هي منصة إلكترونية لتعلّم اللغة الإنجليزية مصممة خصيصاً لتلاميذ السنة الخامسة ابتدائي، توفر بيئة تعليمية بسيطة وتفاعلية لتطوير مهاراتهم خطوة بخطوة.",
      mission_title: "Our Mission",
      mission_desc:
        "مهمتنا هي جعل تعلّم الإنجليزية أسهل وأكثر إتاحة لكل تلميذ، ومساعدة الأطفال على بناء ثقتهم بأنفسهم وتطوير قدراتهم بالوتيرة التي تناسبهم.",
      offer_title: "What We Offer",
      offer1_title: "Structured Lessons",
      offer1_desc: "دروس منظمة مقسمة إلى مستويات وفصول مختلفة.",
      offer2_title: "Interactive Exercises",
      offer2_desc: "أنشطة متنوعة للتدرب وتعزيز مهارات اللغة الإنجليزية.",
      offer3_title: "Level Assessment",
      offer3_desc: "اختبار أولي لتحديد المستوى التعليمي لكل تلميذ.",
      offer4_title: "Progress Tracking",
      offer4_desc: "وسيلة تتيح للتلاميذ متابعة تقدمهم في التعلّم.",
      skills_title: "Skills You Can Develop",
      skill_1: "Vocabulary",
      skill_2: "Listening",
      skill_3: "Speaking",
      skill_4: "Writing",
      skill_5: "Reading",
      skill_6: "Grammar",
      closing_desc:
        "كل درس جديد هو فرصة لتعلّم شيء جديد. اخطُ خطوتك الأولى واستمتع برحلتك في تعلّم الإنجليزية!",
      closing_title: "Ready to Start Learning?",
      contact_title: "Contact Us",
      touch_title: "Get in Touch!",
      touch_subtitle: "We'd love to hear from you!",
      question_title: "Have a Question?",
      question_desc:
        "إذا كانت لديك أي أسئلة أو اقتراحات أو كنت بحاجة إلى مساعدة، لا تتردد في إرسال رسالة إلينا. يسعدنا سماع رأيك!",
      form_send_title: "Send Us a Message",
      label_name: "Your Name",
      label_email: "Your Email",
      label_subject: "Subject",
      label_message: "Your Message",
      btn_send_message: "Send Message",
      err_required: "هذا الحقل إجباري.",
      err_email_invalid: "يرجى إدخال بريد إلكتروني صحيح.",
      contact_sent_ok: "تم إرسال رسالتك بنجاح!",
      contact_final: "Thank you for being part of Funglish. We're always happy to hear your feedback!",
      reg_title: "إنشاء حساب",
      reg_subtitle: "انضم إلى مغامرة Funglish!",
      reg_gmail_ph: "أدخل عنوان Gmail الخاص بك",
      reg_pwd_ph: "أنشئ كلمة مرور",
      reg_confirm_ph: "أكّد كلمة المرور",
      reg_submit: "إنشاء حسابي ←",
      reg_err_gmail: "يرجى إدخال عنوان @gmail.com صحيح.",
      reg_err_pwd: "يجب أن تتكون كلمة المرور من 6 أحرف على الأقل.",
      reg_err_match: "كلمتا المرور غير متطابقتين.",
      reg_err_exists: "عنوان Gmail هذا مسجل ومفعّل بالفعل.",
      verify_title: "تحقّق من بريدك الإلكتروني!",
      verify_resend: "إعادة إرسال البريد",
      verify_change: "تعديل عنوان بريدي الإلكتروني",
      verify_resent_ok: "تم إرسال رابط تحقق جديد!",
      or_sep: "أو",
      already_account: "لديك حساب بالفعل؟",
      login_link: "سجّل الدخول",
      prof_title: "تهانينا! حسابك جاهز!",
      prof_subtitle: "لنتعرّف عليك! أكمل ملفك الشخصي لبدء مغامرة Funglish.",
      prof_name_label: "الاسم الأول *",
      prof_name_ph: "ما اسمك؟",
      prof_gender_label: "الجنس *",
      prof_girl: "بنت",
      prof_boy: "ولد",
      prof_age_label: "العمر *",
      prof_age_ph: "اختر عمرك",
      prof_submit: "حفظ والمتابعة ←",
      prof_err_missing: "يرجى ملء جميع الحقول الإجبارية.",
      log_title: "مرحباً بعودتك!",
      log_subtitle: "سجّل الدخول لمواصلة مغامرتك على Funglish.",
      log_email_ph: "أدخل بريدك الإلكتروني",
      log_pwd_ph: "أدخل كلمة المرور",
      log_forgot: "هل نسيت كلمة المرور؟",
      log_submit: "تسجيل الدخول ←",
      log_err_not_found: "لا يوجد حساب مرتبط بهذا البريد الإلكتروني. ليس لديك حساب بعد؟ أنشئ واحداً!",
      log_err_wrong_pwd: "كلمة المرور غير صحيحة. حاول مرة أخرى.",
      log_err_unverified: "لم يتم تفعيل عنوان Gmail الخاص بك بعد. تفقد بريدك الوارد.",
      no_account: "ليس لديك حساب بعد؟",
      days_suffix: "أيام",
      stars_label: "نجوم",
      streak_consecutive: "7 أيام متتالية",
      leaves_label: "أوراق",
      balls_label: "كرات",
      profile_label: "الملف",
      level_subtitle: "مسار FUNGLISH",
      page_title: "فصول اللغة الإنجليزية",
      chap_prefix: "الفصل",
      status_open: "مفتوح",
      status_locked: "مغلق",
      lessons_word: "دروس",
      completed_word: "مكتمل",
      cta_start: "ابدأ الآن >",
      unlock_hint: (prev) => `أكمل الفصل ${prev} لفتح هذا الفصل`,
      modal_profile_title: "ملفي الشخصي والإعدادات",
      label_student_name: "اسم التلميذ",
      label_lang: "لغة الواجهة (FR / AR / EN)",
      label_universe: "العالم والمكافآت",
      label_avatar: "الشخصية المفضلة",
      sound_title: "🎵 الأصوات والمؤثرات",
      sound_description: "🔊 المؤثرات الصوتية والصوت",
      btn_save: "حفظ"
    },
    en: {
      dir: "ltr",
      nav_home: "Accueil",
      nav_about: "À propos",
      nav_contact: "Contact",
      btn_login: "Connexion",
      btn_register: "Inscription",
      btn_my_space: "My Space",
      btn_logout: "Logout",
      footer_tagline: "Learn English, Have Fun!",
      hero_title: "Hello, Young Learners!",
      hero_subtitle: "Your English Journey Starts Here!",
      hero_desc:
        "Explore new lessons, practice your English, and build your skills one step at a time. Funglish makes learning English simple and accessible for every young learner.",
      hero_invite: "Ready to start your English journey?",
      hero_cta: "Start Learning",
      feat1_title: "Interactive Lessons",
      feat1_desc: "Learn step by step!",
      feat2_title: "Useful Exercises",
      feat2_desc: "Practice what you learn!",
      feat3_title: "Track Your Progress",
      feat3_desc: "See how much you improve!",
      about_title: "About Funglish",
      who_title: "Who We Are",
      who_desc:
        "Funglish is an online English learning platform designed especially for 5th-grade primary school students. It provides a simple and interactive learning environment where young learners can develop their English skills step by step.",
      mission_title: "Our Mission",
      mission_desc:
        "Our mission is to make learning English easier and more accessible for every student. We want to help children build their confidence and improve their abilities at their own pace.",
      offer_title: "What We Offer",
      offer1_title: "Structured Lessons",
      offer1_desc: "Organized lessons divided into different levels and chapters.",
      offer2_title: "Interactive Exercises",
      offer2_desc: "Different activities to practice and strengthen English skills.",
      offer3_title: "Level Assessment",
      offer3_desc: "An initial test to identify each student's learning level.",
      offer4_title: "Progress Tracking",
      offer4_desc: "A way for students to follow their learning progress.",
      skills_title: "Skills You Can Develop",
      skill_1: "Vocabulary",
      skill_2: "Listening",
      skill_3: "Speaking",
      skill_4: "Writing",
      skill_5: "Reading",
      skill_6: "Grammar",
      closing_desc:
        "Every new lesson is an opportunity to learn something new. Take your first step and enjoy your English learning journey!",
      closing_title: "Ready to Start Learning?",
      contact_title: "Contact Us",
      touch_title: "Get in Touch!",
      touch_subtitle: "We'd love to hear from you!",
      question_title: "Have a Question?",
      question_desc:
        "If you have any questions, suggestions or need help, feel free to send us a message. We're happy to hear from you!",
      form_send_title: "Send Us a Message",
      label_name: "Your Name",
      label_email: "Your Email",
      label_subject: "Subject",
      label_message: "Your Message",
      btn_send_message: "Send Message",
      err_required: "This field is required.",
      err_email_invalid: "Please enter a valid email address.",
      contact_sent_ok: "Your message has been sent!",
      contact_final: "Thank you for being part of Funglish. We're always happy to hear your feedback!",
      reg_title: "Create an Account",
      reg_subtitle: "Join the Funglish adventure!",
      reg_gmail_ph: "Enter your Gmail address",
      reg_pwd_ph: "Create a password",
      reg_confirm_ph: "Confirm your password",
      reg_submit: "Create my account →",
      reg_err_gmail: "Please enter a valid @gmail.com address.",
      reg_err_pwd: "Password must be at least 6 characters long.",
      reg_err_match: "Passwords do not match.",
      reg_err_exists: "This Gmail address is already registered and verified.",
      verify_title: "Verify your email address!",
      verify_resend: "Resend email",
      verify_change: "Change my email address",
      verify_resent_ok: "A new verification link has been sent!",
      or_sep: "OR",
      already_account: "Already have an account?",
      login_link: "Log in",
      prof_title: "Congratulations! Your account is ready!",
      prof_subtitle: "Let's get to know you! Complete your profile to start your Funglish adventure.",
      prof_name_label: "First Name *",
      prof_name_ph: "What is your name?",
      prof_gender_label: "Gender *",
      prof_girl: "Girl",
      prof_boy: "Boy",
      prof_age_label: "Age *",
      prof_age_ph: "Select your age",
      prof_submit: "Save and continue →",
      prof_err_missing: "Please fill in all required fields.",
      log_title: "Welcome back!",
      log_subtitle: "Log in to continue your adventure on Funglish.",
      log_email_ph: "Enter your email address",
      log_pwd_ph: "Enter your password",
      log_forgot: "Forgot password?",
      log_submit: "Log in →",
      log_err_not_found: "No account matches this email address. Don't have an account yet? Create one!",
      log_err_wrong_pwd: "Incorrect password. Try again.",
      log_err_unverified: "Your Gmail address is not verified yet. Please check your inbox.",
      no_account: "Don't have an account yet?",
      days_suffix: "Days",
      stars_label: "Stars",
      streak_consecutive: "7 Consecutive Days",
      leaves_label: "Leaves",
      balls_label: "Balls",
      profile_label: "Profile",
      level_subtitle: "FUNGLISH JOURNEY",
      page_title: "My English Chapters",
      chap_prefix: "CHAPTER",
      status_open: "OPEN",
      status_locked: "LOCKED",
      lessons_word: "Lessons",
      completed_word: "completed",
      cta_start: "Start >",
      unlock_hint: (prev) => `Finish Chapter ${prev} to unlock`,
      modal_profile_title: "My Profile & Settings",
      label_student_name: "Student Name",
      label_lang: "Interface Language (FR / AR / EN)",
      label_universe: "Universe & Rewards",
      label_avatar: "Custom Avatar",
      sound_title: "🎵 Sounds & Effects",
      sound_description: "🔊 Sound effects & voice",
      btn_save: "Save"
    }
  };

  const savedUnlocked = JSON.parse(localStorage.getItem("funglish_unlocked") || '["1.1"]');
  const state = {
    lang: localStorage.getItem("funglish_lang") || "fr",
    currentUser: JSON.parse(localStorage.getItem("funglish_user") || "null"),
    pendingEmail: "",
    resetEmail: "",
    selectedProfileGender: "",
    studentName: "Lina",
    studentAge: 8,
    gender: "girl",
    streakDays: 0,
    pendingLeafGains: 0,
    xp: 0,
    stars: 0,
    rewards: 0,
    avatar: AVATARS[0],
    activeLevelNum: Number(localStorage.getItem("funglish_level") || "1"),
    activeChapterNum: 1,
    activeLesson: CHAPTERS_DATA[0].lessons[0],
    unlockedLessons: new Set(savedUnlocked.length ? savedUnlocked : ["1.1"]),
    completedLessons: new Set(JSON.parse(localStorage.getItem("funglish_completed") || "[]")),
    lessonQueue: [],
    queueCursor: 0,
    remediationMode: false,
    usedHint: false,
    listenedWords: new Set(),
    slideAnswered: false,
    dynamicPackCache: {},
    mediaRecorder: null,
    audioChunks: [],
    currentAudio: null,
    audioEnabled: localStorage.getItem("funglish_audio_enabled") !== "false"
  };

  let verifyPollTimer = null;

  function getTranslationForCurrentLang(item) {
    if (!item) return "";
    if (state.lang === "ar") {
      return item.ar || item.tr || item.fr || "";
    }
    return item.fr || item.tr || item.ar || "";
  }

  function setNextButtonState(enabled, customLabel) {
    const nextBtn = document.getElementById("btn-next-slide");
    if (!nextBtn) return;
    nextBtn.disabled = !enabled;
    nextBtn.style.opacity = enabled ? "1" : "0.45";
    nextBtn.style.cursor = enabled ? "pointer" : "not-allowed";
    if (customLabel) {
      nextBtn.textContent = customLabel;
    }
  }

  function hideUnwantedLessonBars() {
    document.querySelectorAll(".skill-pill, .skills-bar, .skills-tabs, .skills-switcher, #skills-bar, #skill-tabs").forEach((el) => {
      el.style.display = "none";
    });
    document.querySelectorAll(".level-subtitle, .intro-green-tag").forEach((el) => {
      el.textContent = state.lang === "ar" ? "مسار FUNGLISH" : "PARCOURS FUNGLISH";
    });
  }

  function getChapterBackground(chapterNumber, levelNumber = state.activeLevelNum) {
    const levelMap = CHAPTER_BACKGROUNDS_BY_LEVEL[levelNumber] || CHAPTER_BACKGROUNDS_BY_LEVEL[1];
    return levelMap[chapterNumber] || levelMap[1];
  }

  function persistLessonProgress() {
    localStorage.setItem("funglish_unlocked", JSON.stringify([...state.unlockedLessons]));
    localStorage.setItem("funglish_completed", JSON.stringify([...state.completedLessons]));
    localStorage.setItem("funglish_level", String(state.activeLevelNum));
  }

  function speak(text, slow = false) {
    if (!text || !state.audioEnabled) return;
    if (state.currentAudio) {
      state.currentAudio.pause();
      state.currentAudio = null;
    }
    const charId = state.avatar && state.avatar.id === "boy_smile" ? "boy_smile" : "girl_pigtails";
    const ttsUrl = `${API_BASE}/api/ai/tts?text=${encodeURIComponent(text)}&character_id=${encodeURIComponent(charId)}&lang=en&slow=${slow}`;
    const audio = new Audio(ttsUrl);
    state.currentAudio = audio;
    audio.play().catch(() => {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = "en-US";
        utter.pitch = charId === "boy_smile" ? 1.12 : 1.35;
        utter.rate = slow ? 0.82 : 0.98;
        window.speechSynthesis.speak(utter);
      }
    });
  }

  // Rend un mot/phrase anglais souligné(e) : au clic sur le mot, affiche sa traduction dans la langue choisie sans sélectionner la case ni parler
  function renderClickableEnglish(enText, trText, extraStyle = "") {
    const safeEn = String(enText || "");
    const safeTr = String(trText || "");
    if (!safeTr) {
      return `<span class="clickable-en-word" style="${extraStyle}">${safeEn}</span>`;
    }
    const dirAttr = state.lang === "ar" ? 'dir="rtl"' : 'dir="ltr"';
    return `
      <span class="translatable-block" style="display:inline-flex;flex-direction:column;align-items:flex-start;">
        <span class="clickable-en-word" style="${extraStyle}" title="Clique sur le mot pour voir sa traduction">${safeEn}</span>
        <span class="word-tr-sub hidden" ${dirAttr}>${safeTr}</span>
      </span>
    `;
  }

  function bindClickablePhrases(container) {
    container.querySelectorAll(".translatable-block").forEach((block) => {
      const phraseEl = block.querySelector(".clickable-en-word");
      const bubbleEl = block.querySelector(".word-tr-sub");
      if (!phraseEl || !bubbleEl) return;
      phraseEl.addEventListener("click", (e) => {
        e.stopPropagation();
        bubbleEl.classList.toggle("hidden");
      });
    });
  }

  // Rend une liste de propositions QCM avec le même design encadré (.mcq-option-row) :
  // - Cliquer sur le mot souligné -> affiche la traduction
  // - Cliquer sur le baffle 🔊 -> joue le son anglais
  // - Cliquer sur la case encadrée -> sélectionne la case, puis bouton "Valider" confirme
  function renderFramedMcqExercise({ container, optionsList, correctAnswer, onValidated }) {
    const letters = ["A", "B", "C", "D"];
    let selectedWord = null;
    let locked = false;

    const listHtml = optionsList
      .map((opt, i) => {
        const wordEn = typeof opt === "string" ? opt : opt.en;
        const wordTr = typeof opt === "string" ? "" : getTranslationForCurrentLang(opt);
        return `
          <div class="mcq-option-row" data-word="${wordEn}" dir="ltr">
            <span class="mcq-option-left">
              <span class="letter-circle">${letters[i]}</span>
              ${renderClickableEnglish(wordEn, wordTr)}
            </span>
            <button type="button" class="inline-speaker-btn" data-listen="${wordEn}" title="Écouter en anglais">🔊</button>
          </div>
        `;
      })
      .join("");

    container.innerHTML = `
      <div class="framed-options-wrap">${listHtml}</div>
      <button type="button" class="validate-choice-btn" id="btn-validate-mcq" disabled>Valider ma réponse</button>
    `;

    bindClickablePhrases(container);

    const rows = container.querySelectorAll(".mcq-option-row");
    const validateBtn = container.querySelector("#btn-validate-mcq");

    // 1. Clic sur le baffle -> joue uniquement le son anglais
    container.querySelectorAll(".inline-speaker-btn").forEach((spkBtn) => {
      spkBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        speak(spkBtn.dataset.listen);
      });
    });

    // 2. Clic sur la case encadrée -> sélectionne la case
    rows.forEach((row) => {
      row.addEventListener("click", () => {
        if (locked) return;
        rows.forEach((r) => r.classList.remove("selected-row"));
        row.classList.add("selected-row");
        selectedWord = row.dataset.word;
        validateBtn.disabled = false;
      });
    });

    // 3. Clic sur "Valider ma réponse" -> affiche vert si juste, rouge si faux
    validateBtn.addEventListener("click", () => {
      if (locked || !selectedWord) return;
      locked = true;
      validateBtn.disabled = true;
      rows.forEach((r) => r.classList.add("locked-row"));

      const chosenRow = Array.from(rows).find((r) => r.dataset.word === selectedWord);
      const isCorrect = selectedWord.toLowerCase() === correctAnswer.toLowerCase();

      if (chosenRow) {
        chosenRow.classList.remove("selected-row");
        chosenRow.classList.add(isCorrect ? "ok" : "wrong");
      }

      onValidated(isCorrect, selectedWord);
    });
  }

  function saveProgressToServer() {
    if (!state.currentUser || !state.currentUser.email) return;
    const pct = Math.min(100, Math.round((state.completedLessons.size / 9) * 100));
    fetch(`${API_BASE}/api/auth/progress`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: state.currentUser.email,
        xp: state.xp,
        stars: state.stars,
        rewards: state.rewards,
        progress_percent: pct
      })
    }).catch(() => {});
  }

  function openPalaceChallenge(levelNumber, chapterNumber) {
    const cfg = PALACE_CHALLENGES_BY_LEVEL[levelNumber] || PALACE_CHALLENGES_BY_LEVEL[1];
    const existing = document.getElementById("palace-challenge-modal");
    if (existing) existing.remove();

    const overlay = document.createElement("div");
    overlay.id = "palace-challenge-modal";
    overlay.className = "modal-overlay";

    const modalCard = document.createElement("div");
    modalCard.className = "modal-card palace-modal-card";
    modalCard.innerHTML = `
      <div class="modal-header">
        <div>
          <div class="palace-modal-tag">Chapitre ${chapterNumber}</div>
          <h3>${cfg.badge} — ${cfg.title}</h3>
        </div>
        <button type="button" class="close-btn" id="close-palace-challenge" aria-label="Fermer">✕</button>
      </div>
      <p class="palace-question">${cfg.question}</p>
      <div id="palace-options-box" class="palace-options"></div>
      <div id="palace-feedback-box" class="hidden" style="margin-top:10px;"></div>
    `;

    overlay.appendChild(modalCard);
    document.body.appendChild(overlay);

    const close = () => overlay.remove();
    document.getElementById("close-palace-challenge").addEventListener("click", close);
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) close();
    });

    const optionsBox = document.getElementById("palace-options-box");
    const feedbackBox = document.getElementById("palace-feedback-box");

    renderFramedMcqExercise({
      container: optionsBox,
      optionsList: cfg.options,
      correctAnswer: cfg.answer,
      onValidated: (isCorrect) => {
        feedbackBox.classList.remove("hidden");
        if (isCorrect) {
          awardStars(cfg.xp);
          const leavesToCelebrate = state.pendingLeafGains;
          state.pendingLeafGains = 0;
          updateHud();
          saveProgressToServer();
          feedbackBox.className = "feedback-banner";
          feedbackBox.textContent = `Bravo ! +${cfg.xp} étoiles gagnées dans ${cfg.title} !`;
          if (leavesToCelebrate > 0) showRewardCelebration(leavesToCelebrate);
        } else {
          feedbackBox.className = "feedback-banner error";
          feedbackBox.textContent = `Bonne réponse : ${cfg.answer}`;
        }
      }
    });
  }

  let streakCalendarMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  const localDateKey = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

  async function loadStreakCalendar(year, month) {
    if (!state.currentUser?.email) return;
    const query = new URLSearchParams({ email: state.currentUser.email, year: String(year), month: String(month), today: localDateKey(new Date()) });
    try {
      const response = await fetch(`${API_BASE}/api/auth/activity?${query}`);
      if (!response.ok) throw new Error("activity_load_failed");
      const data = await response.json();
      state.streakDays = data.streak_days || 0;
      document.getElementById("streak-calendar-title").textContent = `${state.streakDays} ${state.streakDays === 1 ? "day" : "days"} streak`;
      document.getElementById("streak-calendar-subtitle").textContent = state.streakDays ? "Great work! Keep your learning streak going." : "Complete a lesson today to start a new streak!";
      document.getElementById("streak-calendar-month").textContent = new Intl.DateTimeFormat(state.lang === "ar" ? "ar" : state.lang === "fr" ? "fr-FR" : "en-US", { month: "long", year: "numeric" }).format(new Date(year, month - 1, 1));
      const grid = document.getElementById("streak-calendar-grid");
      const weekdays = state.lang === "fr" ? ["D", "L", "M", "M", "J", "V", "S"] : ["S", "M", "T", "W", "T", "F", "S"];
      const firstWeekday = new Date(year, month - 1, 1).getDay();
      const daysInMonth = new Date(year, month, 0).getDate();
      const todayKey = localDateKey(new Date());
      const activeDates = new Set(data.activity_dates || []);
      grid.innerHTML = weekdays.map((day) => `<span class="streak-weekday">${day}</span>`).join("");
      for (let i = 0; i < firstWeekday; i++) grid.insertAdjacentHTML("beforeend", '<span class="streak-day empty"></span>');
      for (let day = 1; day <= daysInMonth; day++) {
        const key = localDateKey(new Date(year, month - 1, day));
        const classes = ["streak-day", activeDates.has(key) ? "active" : "", key === todayKey ? "today" : ""].filter(Boolean).join(" ");
        grid.insertAdjacentHTML("beforeend", `<span class="${classes}">${day}</span>`);
      }
      document.getElementById("streak-prev-month").disabled = year <= 2020 && month <= 1;
      document.getElementById("streak-next-month").disabled = year > new Date().getFullYear() || (year === new Date().getFullYear() && month >= new Date().getMonth() + 1);
      updateHud();
      const dots = document.getElementById("streak-days-dots");
      const today = new Date();
      dots.innerHTML = Array.from({ length: 7 }, (_, i) => {
        const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - (6 - i));
        return `<span class="w-dot ${activeDates.has(localDateKey(d)) ? "done" : ""}">${d.toLocaleDateString(state.lang, { weekday: "narrow" })}</span>`;
      }).join("");
    } catch (error) {
      console.error("Impossible de charger le calendrier d'activité", error);
    }
  }

  async function recordLessonActivity() {
    if (!state.currentUser?.email) return;
    const activityDate = localDateKey(new Date());
    try {
      await fetch(`${API_BASE}/api/auth/activity`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: state.currentUser.email, activity_date: activityDate })
      });
      await loadStreakCalendar(new Date().getFullYear(), new Date().getMonth() + 1);
    } catch (error) {
      console.error("Impossible d'enregistrer le jour d'activité", error);
    }
  }
  function updateHud() {
    const dict = I18N[state.lang];
    document.getElementById("hud-streak-text").textContent = `${state.streakDays} ${dict.days_suffix}`;
    const streakHint = dict.streak_consecutive.replace(/^\d+\s*/, "");
    document.getElementById("streak-tooltip-label").textContent = `${state.streakDays} ${streakHint}`;
    document.getElementById("hud-xp").textContent = `${state.stars} ${dict.stars_label}`;
    const isBoy = state.avatar && state.avatar.id === "boy_smile";
    const unitLabel = dict.leaves_label;
    document.getElementById("hud-rewards").textContent = `${state.rewards} ${unitLabel}`;
    document.getElementById("hud-profile-name").textContent = state.studentName || dict.profile_label;
    document.getElementById("hud-avatar-svg").innerHTML = state.avatar.img;
    document.getElementById("city-avatar-pin").innerHTML = state.avatar.img;
    document.getElementById("intro-avatar-pin").innerHTML = state.avatar.img;
  }

  function showScreen(screenId) {
    ["screen-chapters", "screen-city", "screen-intro", "screen-lesson"].forEach((id) => {
      document.getElementById(id).classList.toggle("hidden", id !== screenId);
    });
    hideUnwantedLessonBars();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function isChapterUnlocked(chapterNumber) {
    if (chapterNumber === 1) return true;
    const prevChapter = CHAPTERS_DATA.find((c) => c.number === chapterNumber - 1);
    if (!prevChapter) return false;
    return prevChapter.lessons.every((l) => state.completedLessons.has(l.id));
  }

  function isLessonUnlocked(chapter, lessonIndex) {
    if (!isChapterUnlocked(chapter.number)) return false;
    if (lessonIndex === 0) return true;
    const prevLesson = chapter.lessons[lessonIndex - 1];
    return Boolean(prevLesson && state.completedLessons.has(prevLesson.id));
  }

  function awardStars(amount) {
    const points = Math.max(0, Number(amount) || 0);
    state.xp += points;
    const totalStars = state.stars + points;
    const leavesEarned = Math.floor(totalStars / 50);
    state.stars = totalStars % 50;
    state.rewards += leavesEarned;
    state.pendingLeafGains += leavesEarned;
    return leavesEarned;
  }

  function showRewardCelebration(leavesEarned, onContinue = () => {}) {
    let remainingLeaves = leavesEarned;
    const showSingleLeaf = () => {
      const overlay = document.createElement("div");
      overlay.className = "modal-overlay celebration-overlay";
      overlay.setAttribute("role", "dialog");
      overlay.setAttribute("aria-modal", "true");
      overlay.setAttribute("aria-labelledby", "reward-celebration-title");
      overlay.innerHTML = `
        <section class="celebration-card reward-celebration-card">
          <div class="celebration-ribbon">50 ⭐ = 🍃 1</div>
          <img class="celebration-illustration reward-illustration" src="assets/reward-illustration.png" alt="Les enfants célèbrent la feuille gagnée" />
          <div class="celebration-copy">
            <h2 id="reward-celebration-title">BRAVO !</h2>
            <h3>Tu as obtenu une nouvelle feuille !</h3>
            <p>50 étoiles converties en 1 feuille ! Tu es formidable !<br>Continue comme ça ! 🚀✨</p>
            <button type="button" class="fg-btn-primary celebration-continue">GÉNIAL ! CONTINUER ›</button>
          </div>
        </section>`;
      document.body.appendChild(overlay);
      animateLeafReward(1);
      overlay.querySelector(".celebration-continue").addEventListener("click", () => {
        overlay.remove();
        remainingLeaves -= 1;
        if (remainingLeaves > 0) showSingleLeaf();
        else onContinue();
      });
    };
    if (remainingLeaves > 0) showSingleLeaf();
    else onContinue();
  }
  function animateLeafReward(leavesEarned) {
    const overlay = document.querySelector(".celebration-overlay");
    const hud = overlay || document.querySelector(".hud-center-wrap");
    const leafCounter = document.getElementById("hud-rewards");
    if (!hud || !leafCounter) return;
    const rewardPill = leafCounter.closest(".stat-item");
    rewardPill.classList.remove("reward-leaf-pop");
    void rewardPill.offsetWidth;
    rewardPill.classList.add("reward-leaf-pop");
    window.setTimeout(() => rewardPill.classList.remove("reward-leaf-pop"), 1200);
    const particles = Math.min(12, Math.max(3, leavesEarned * 3));
    for (let i = 0; i < particles; i++) {
      const leaf = document.createElement("span");
      leaf.className = "leaf-reward-particle";
      leaf.textContent = "🍃";
      leaf.style.setProperty("--leaf-x", `${Math.round(Math.random() * 180 - 90)}px`);
      leaf.style.setProperty("--leaf-delay", `${i * 65}ms`);
      hud.appendChild(leaf);
      window.setTimeout(() => leaf.remove(), 1500 + i * 65);
    }
  }
  function showChapterCelebration(chapter, nextStep, onContinue) {
    const overlay = document.createElement("div");
    overlay.className = "modal-overlay celebration-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    const chapterIsFinal = chapter.number === CHAPTERS_DATA.length;
    const nextChapter = CHAPTERS_DATA.find((item) => item.number === chapter.number + 1);
    overlay.innerHTML = `
      <section class="celebration-card chapter-celebration-card" role="document">
        <div class="celebration-ribbon">CHAPITRE ${chapter.number} TERMINÉ ! 🎉</div>
        <img class="celebration-illustration chapter-celebration-illustration" src="assets/chapter-completion-illustration.png" alt="Les enfants célèbrent le chapitre terminé" />
        <div class="celebration-copy">
          <h2>BRAVO !</h2>
          <p>Tu as terminé le Chapitre ${chapter.number} : ${chapter.title} !<br>${chapterIsFinal ? "Le défi final est maintenant débloqué ! 🏆" : `${nextChapter?.title || "Le prochain chapitre"} est maintenant débloqué ! 🔓`}</p>
          <p>Prêt(e) pour la suite de l’aventure ?</p>
          <button type="button" class="fg-btn-primary celebration-continue">${chapterIsFinal ? "ACCÉDER AU QUIZ FINAL ›" : `CONTINUER VERS LE CHAPITRE ${nextChapter?.number || chapter.number + 1} ›`}</button>
        </div>
      </section>`;
    document.body.appendChild(overlay);
    overlay.querySelector(".celebration-continue").addEventListener("click", () => {
      overlay.remove();
      onContinue();
    });
  }
  function renderChapters() {
    const dict = I18N[state.lang];
    const container = document.getElementById("chapters-container");
    if (!container) return;

    CHAPTERS_DATA.forEach((ch) => {
      ch.level = state.activeLevelNum;
      ch.cityBg = getChapterBackground(ch.number, state.activeLevelNum);
      const doneInChap = ch.lessons.filter((l) => state.completedLessons.has(l.id)).length;
      ch.progressPercent = Math.round((doneInChap / ch.lessons.length) * 100);
      ch.unlocked = isChapterUnlocked(ch.number);
      if (ch.unlocked) {
        state.unlockedLessons.add(ch.lessons[0].id);
      }
    });

    const allThreeChaptersDone = CHAPTERS_DATA.every((ch) =>
      ch.lessons.every((l) => state.completedLessons.has(l.id))
    );

    const levelTestBannerHtml = `
      <article class="chapter-card final-quiz-card ${allThreeChaptersDone ? "is-open" : "is-locked"}" id="btn-open-level-test" ${allThreeChaptersDone ? 'role="button" tabindex="0"' : 'aria-disabled="true"'}>
        <div class="card-illustration-zone final-quiz-illustration">
          <img src="assets/final-quiz-banner.png" alt="Trophée du défi final des champions" />
          <span class="final-quiz-lock ${allThreeChaptersDone ? "is-unlocked" : ""}" aria-hidden="true">${allThreeChaptersDone ? "🔓" : "🔒"}</span>
        </div>
        <div class="card-info-zone">
          <div class="card-top-line"><span class="chap-label">DÉFI FINAL</span><span class="badge-status ${allThreeChaptersDone ? "open" : "locked"}">${allThreeChaptersDone ? "DÉBLOQUÉ" : "VERROUILLÉ"}</span></div>
          <div class="chap-title-row"><h2 class="chap-title">Défi des Champions !</h2></div>
          <div class="progress-track"><div class="progress-fill" style="width:0%"></div></div>
          <div class="card-bottom-line"><span class="lessons-meta">🏆 1 Grand Quiz • 0% complété</span><span class="unlock-instruction">${allThreeChaptersDone ? "Commencer le quiz ›" : "Termine le Chapitre 3 pour débloquer"}</span></div>
        </div>
      </article>
    `;
    container.innerHTML =
      CHAPTERS_DATA.map((ch) => {
        const isOpen = ch.unlocked;
        const badgeHtml = isOpen
          ? `<span class="badge-status open">${dict.status_open}</span>`
          : `<span class="badge-status locked">${dict.status_locked}</span>`;
        const rightInfoHtml = isOpen
          ? `<span class="commencer-cta">${dict.cta_start}</span>`
          : `<span class="unlock-instruction">${dict.unlock_hint(ch.number - 1)}</span>`;

        return `
          <article class="chapter-card ${isOpen ? "is-open" : ""}" data-chap-num="${ch.number}" style="${isOpen ? "" : "opacity:0.78;"}">
            <div class="card-illustration-zone">
              ${CHAPTER_ILLUSTRATIONS[ch.artKey]}
              ${isOpen ? "" : PADLOCK_SVG}
            </div>
            <div class="card-info-zone">
              <div class="card-top-line">
                <span class="chap-label">${dict.chap_prefix} ${ch.number}</span>
                ${badgeHtml}
              </div>
              <div class="chap-title-row">
                <h2 class="chap-title">${ch.title}</h2>
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="width:${ch.progressPercent}%"></div>
              </div>
              <div class="card-bottom-line">
                <span class="lessons-meta">📖 ${ch.lessonsCount} ${dict.lessons_word} • ${ch.progressPercent}% ${dict.completed_word}</span>
                ${rightInfoHtml}
              </div>
            </div>
          </article>
        `;
      }).join("") + levelTestBannerHtml;

    container.querySelectorAll(".chapter-card.is-open[data-chap-num]").forEach((card) => {
      card.addEventListener("click", () => {
        const num = Number(card.dataset.chapNum);
        openChapterCity(num, state.activeLevelNum);
      });
    });

    const levelTestCard = document.getElementById("btn-open-level-test");
    if (levelTestCard && allThreeChaptersDone) {
      levelTestCard.addEventListener("click", () => openLevelAssessmentModal());
      levelTestCard.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openLevelAssessmentModal();
        }
      });
    }
  }

  function openChapterCity(chapterNumber, levelNumber = state.activeLevelNum) {
    state.activeLevelNum = levelNumber;
    state.activeChapterNum = chapterNumber;
    const chapter = CHAPTERS_DATA.find((c) => c.number === chapterNumber) || CHAPTERS_DATA[0];
    const bgSrc = getChapterBackground(chapter.number, levelNumber);
    chapter.cityBg = bgSrc;

    document.getElementById("city-level-subtitle").textContent = `PARCOURS FUNGLISH • CHAPITRE ${chapter.number}`;
    document.getElementById("city-screen-title").textContent = `Mon Parcours : ${chapter.title}`;

    const bgImg = document.getElementById("city-bg-image");
    bgImg.src = bgSrc;
    const mapContainer = document.getElementById("city-map-container");
    if (mapContainer) {
      mapContainer.style.backgroundImage = "none";
      mapContainer.style.backgroundColor = "#e8f5e9";

      const oldPalace = mapContainer.querySelector(".palace-challenge-btn");
      if (oldPalace) oldPalace.remove();

      const palaceBtn = document.createElement("button");
      palaceBtn.type = "button";
      palaceBtn.className = "palace-challenge-btn";
      palaceBtn.innerHTML = `<span class="palace-crown">👑</span><span>Palais Défi 👑</span>`;
      palaceBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openPalaceChallenge(levelNumber, chapter.number);
      });
      mapContainer.appendChild(palaceBtn);
    }

    const layer = document.getElementById("city-nodes-layer");
    layer.innerHTML = "";

    const firstLesson = chapter.lessons[0];
    let currentAvatarPos = firstLesson.avatarPos;

    chapter.lessons.forEach((lesson, idx) => {
      const isUnlocked = isLessonUnlocked(chapter, idx);
      const isDone = state.completedLessons.has(lesson.id);

      if (isUnlocked && !isDone) {
        currentAvatarPos = lesson.avatarPos;
      }

      if (isUnlocked) {
        const card = document.createElement("div");
        card.className = `map-active-lesson-card ${isDone ? "is-done" : ""}`;
        card.style.cssText = lesson.activePos;
        card.innerHTML = `
          <span class="start-badge-pill ${isDone ? "done" : ""}">${isDone ? "TERMINÉ ✓" : "START"}</span>
          <img src="${lesson.houseImg}" onerror="this.src='${lesson.fallbackImg}'" alt="${lesson.title}" class="mini-lesson-thumb" />
          <h3>${lesson.title}</h3>
          <span class="commencer-blue">${isDone ? "REVOIR >" : "COMMENCER >"}</span>
        `;
        card.addEventListener("click", () => openLessonIntro(lesson));
        layer.appendChild(card);
      } else {
        const lockedCard = document.createElement("div");
        lockedCard.className = `map-locked-card ${lesson.pointClass}`;
        lockedCard.style.cssText = lesson.lockedPos;
        lockedCard.innerHTML = `
          <strong>${lesson.title}</strong>
          <span>Termine ${chapter.lessons[idx - 1].id} 🔒</span>
        `;
        layer.appendChild(lockedCard);
      }
    });

    document.getElementById("city-avatar-pin").style.cssText = currentAvatarPos;
    showScreen("screen-city");
  }

  function openLessonIntro(lesson) {
    state.activeLesson = lesson;
    document.getElementById("intro-lesson-badge").textContent = `LEÇON ${lesson.id}`;
    document.getElementById("intro-big-title").innerHTML = lesson.fullTitle.replace(": ", ":<br />");
    const introImg = document.getElementById("intro-center-img");
    introImg.src = lesson.houseImg;
    introImg.onerror = () => { introImg.src = lesson.fallbackImg; };
    document.getElementById("intro-desc-text").textContent = lesson.desc;
    document.getElementById("lesson-top-title").textContent = `Leçon ${lesson.id} • ${lesson.title.replace(/^\d+\.\d+\s*/, "")}`;
    showScreen("screen-intro");
  }

  async function fetchAILessonPack(lesson) {
    const cacheKey = `${state.activeLevelNum}_${lesson.id}_${state.lang}`;
    if (state.dynamicPackCache[cacheKey]) {
      return state.dynamicPackCache[cacheKey];
    }
    try {
      const res = await fetch(`${API_BASE}/api/ai/lesson-pack`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chapter_id: state.activeChapterNum,
          lesson_order: lesson.order || 1,
          lesson_title: lesson.title,
          level_order: state.activeLevelNum || 1,
          age: state.studentAge || 8,
          language: state.lang
        })
      });
      if (res.ok) {
        const data = await res.json();
        state.dynamicPackCache[cacheKey] = data;
        return data;
      }
    } catch {}
    return null;
  }

  function buildLessonExercises(lesson, aiPack) {
    const local = LESSON_CONTENT[lesson.id] || LESSON_CONTENT["1.1"];
    const vocabList = local.vocab;
    const exercises = [];

    // 1. Cartes vocabulaire
    exercises.push({
      id: "vocab_cards",
      type: "vocab_cards",
      skillLabel: "Vocabulaire",
      vocab: vocabList
    });

    // 2. QCM Image -> Mot (design encadré d'origine + mot souligné traduisible + baffle séparé + bouton Valider)
    const target1 = vocabList[1] || vocabList[0];
    const dist1 = vocabList.filter((v) => v.en !== target1.en).slice(0, 2);
    exercises.push({
      id: "mcq_img_1",
      type: "mcq_no_spoiler",
      skillLabel: "Observation",
      target: target1,
      options: [target1, ...dist1].sort((a, b) => a.en.localeCompare(b.en))
    });

    // 3. Matching (Anglais à gauche / Traduction à droite, vert si juste / rouge si faux)
    const pairs = (aiPack && Array.isArray(aiPack.matching_pairs) && aiPack.matching_pairs.length >= 3)
      ? aiPack.matching_pairs.slice(0, 4)
      : vocabList.slice(0, 4).map((v) => ({ en: v.en, fr: v.fr, ar: v.ar }));
    exercises.push({
      id: "matching_1",
      type: "matching",
      skillLabel: "Association",
      pairs
    });

    // 4. Écoute et choisis
    const targetAudio = vocabList[2] || vocabList[0];
    const distAudio = vocabList.filter((v) => v.en !== targetAudio.en).slice(0, 2);
    exercises.push({
      id: "listen_1",
      type: "listen_choose",
      skillLabel: "Écoute",
      target: targetAudio,
      options: [targetAudio, ...distAudio].sort((a, b) => a.en.localeCompare(b.en))
    });

    // 5. Intrus logique
    const oddData = (aiPack && aiPack.odd_one_out && Array.isArray(aiPack.odd_one_out.items))
      ? aiPack.odd_one_out
      : {
          question_fr: "Trouve le mot intrus qui n'appartient pas au même groupe !",
          question_ar: "اكتشف الكلمة الدخيلة التي لا تنتمي إلى نفس المجموعة!",
          items: [
            vocabList[0],
            vocabList[1],
            vocabList[2],
            { en: "Blue", fr: "Bleu", ar: "أزرق" }
          ],
          answer: "Blue",
          hint_fr: "Trois mots appartiennent au thème de la leçon, et un seul est une couleur.",
          hint_ar: "ثلاث كلمات تنتمي لموضوع الدرس، وكلمة واحدة فقط هي لون.",
          explanation_fr: "« Blue » est une couleur, alors que les autres mots sont du thème.",
          explanation_ar: "كلمة « Blue » تعني أزرق (لون)، بينما الكلمات الأخرى من موضوع الدرس."
        };
    exercises.push({
      id: "odd_1",
      type: "odd_one_out",
      skillLabel: "Logique",
      data: oddData
    });

    // 6. Règle de grammaire
    exercises.push({
      id: "grammar_rule",
      type: "grammar_rule",
      skillLabel: "Grammaire",
      rule: local.grammarRule
    });

    // 7. Construction de phrase dans l'ordre
    exercises.push({
      id: "word_order_1",
      type: "word_order",
      skillLabel: "Construction",
      builder: local.grammarBuilder
    });

    // 8. Expression orale
    const speakItem = local.speaking[0];
    const avatarName = state.avatar.name;
    exercises.push({
      id: "speaking_1",
      type: "speaking",
      skillLabel: "Expression Orale",
      phraseEn: speakItem.en.replace("Lina", avatarName),
      phraseFr: speakItem.fr.replace("Lina", avatarName),
      phraseAr: (speakItem.ar || speakItem.fr).replace("لينا", avatarName)
    });

    return exercises;
  }

  async function evaluateAnswerWithAI(question, studentAnswer, expectedAnswer, fallbackTip) {
    try {
      const res = await fetch(`${API_BASE}/api/ai/evaluate-text`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          student_answer: studentAnswer,
          expected_answer: expectedAnswer,
          language: state.lang,
          age: state.studentAge || 8,
          level_order: state.activeLevelNum || 1,
          mode: state.remediationMode ? "remediation" : "normal",
          used_hint: state.usedHint
        })
      });
      if (res.ok) return await res.json();
    } catch {}
    return { explanation: fallbackTip, visual_schema: [] };
  }

  function renderFeedback(fbEl, isOk, headerText, explanation = "", schema = []) {
    fbEl.className = `feedback-banner ${isOk ? "" : "error"}`;
    const schemaHtml =
      Array.isArray(schema) && schema.length > 0
        ? `<div class="ai-schema-list">${schema.map((s) => `<div>• ${s}</div>`).join("")}</div>`
        : "";
    fbEl.innerHTML = `<div>${headerText}</div>${explanation ? `<div style="margin-top:4px;font-weight:600">${explanation}</div>` : ""}${schemaHtml}`;
    fbEl.classList.remove("hidden");
  }

  function recordMistakeForEndOfLesson(exercise) {
    const alreadyQueued = state.lessonQueue
      .slice(state.queueCursor + 1)
      .some((item) => item.id === exercise.id);
    if (!alreadyQueued) {
      state.lessonQueue.push({ ...exercise, isRetry: true });
    }
  }

  function renderSlide() {
    hideUnwantedLessonBars();
    const currentExercise = state.lessonQueue[state.queueCursor];
    if (!currentExercise) return;

    const totalSteps = state.lessonQueue.length;
    const currentStepNum = state.queueCursor + 1;
    const lessonId = state.activeLesson ? state.activeLesson.id : "1.1";
    const chapterObj = CHAPTERS_DATA.find((c) => c.number === state.activeChapterNum) || CHAPTERS_DATA[0];

    const breadcrumbText = `CHAPITRE ${chapterObj.number} : ${chapterObj.title.toUpperCase()} \u00a0›\u00a0 LEÇON ${lessonId}`;
    const counterLabel = document.getElementById("slide-counter-label");
    counterLabel.textContent = currentExercise.isRetry
      ? `🔁 Correction d'erreur • ${currentExercise.skillLabel} (${currentStepNum}/${totalSteps})`
      : `${currentExercise.skillLabel} (${currentStepNum}/${totalSteps})`;

    document.getElementById("slide-dots-row").innerHTML = state.lessonQueue
      .map((_, idx) => `<span class="s-dot ${idx <= state.queueCursor ? "on" : ""}"></span>`)
      .join("");

    const stage = document.getElementById("slide-stage-card");
    const fb = document.getElementById("slide-feedback");
    const hintBox = document.getElementById("ai-hint-box");
    const hintContent = document.getElementById("ai-hint-content");
    const hintBtn = document.getElementById("btn-ai-hint");
    if (hintBtn) hintBtn.textContent = `💡 Indice de ${state.avatar.name}`;

    state.usedHint = false;
    state.slideAnswered = false;
    fb.classList.add("hidden");
    hintBox.classList.add("hidden");
    hintContent.classList.add("hidden");

    const isLastStep = state.queueCursor >= totalSteps - 1;
    const nextLabel = isLastStep ? "Terminer la leçon ✓" : "Suivant →";

    // === TYPE 1 : CARTES VOCABULAIRE ===
    if (currentExercise.type === "vocab_cards") {
      state.listenedWords = new Set();
      const totalWords = currentExercise.vocab.length;

      const refreshListenProgress = () => {
        const heardCount = state.listenedWords.size;
        const allHeard = heardCount >= totalWords;
        const statusEl = document.getElementById("vocab-listen-status");
        if (statusEl) {
          statusEl.textContent = allHeard
            ? `✅ Tous les mots écoutés (${heardCount}/${totalWords})`
            : `🔊 Écoute chaque mot avec la voix de ${state.avatar.name} (${heardCount}/${totalWords})`;
        }
        setNextButtonState(allHeard, nextLabel);
      };

      stage.innerHTML = `
        <div style="text-align:left;padding:2px 4px 10px;">
          <div style="font-size:0.74rem;font-weight:800;letter-spacing:0.04em;color:#64748b;margin-bottom:4px;">
            ${breadcrumbText}
          </div>
          <h2 style="margin:0 0 8px;font-size:1.4rem;font-weight:900;color:#0f172a;">
            Mes Mots de Vocabulaire
          </h2>
          <div id="vocab-listen-status" style="background:#eff6ff;color:#1d4ed8;padding:8px 12px;border-radius:10px;font-size:0.84rem;font-weight:800;">
            🔊 Écoute chaque mot (0/${totalWords})
          </div>
        </div>
        <div class="vocab-list-cards" style="gap:10px;">
          ${currentExercise.vocab
            .map((w) => {
              const translation = getTranslationForCurrentLang(w);
              return `
              <div class="vocab-row-card" data-word="${w.en}" style="display:flex;align-items:center;gap:14px;padding:12px 18px;border-radius:14px;border:1.5px solid #e2e8f0;background:#ffffff;cursor:pointer;">
                ${
                  w.img
                    ? `<img src="${w.img}" alt="${w.en}" class="vocab-row-img" style="width:44px;height:44px;object-fit:contain;border-radius:10px;flex-shrink:0;" />`
                    : `<div class="vocab-row-emoji" style="width:44px;height:44px;display:flex;align-items:center;justify-content:center;font-size:1.85rem;flex-shrink:0;">${w.emoji || "📘"}</div>`
                }
                <div style="min-width:120px;font-size:1.12rem;font-weight:900;color:#0f172a;">
                  ${w.en}
                </div>
                <button type="button" class="vocab-audio-icon-btn" data-audio-word="${w.en}" aria-label="Écouter ${w.en}" style="width:36px;height:36px;border-radius:10px;border:none;background:#2563eb;color:#ffffff;display:inline-flex;align-items:center;justify-content:center;font-size:1rem;cursor:pointer;flex-shrink:0;">
                  🔊
                </button>
                <div style="font-size:1rem;font-weight:600;color:#334155;">
                  ${translation}
                </div>
              </div>`;
            })
            .join("")}
        </div>
      `;

      refreshListenProgress();

      const markWordHeard = (word, rowEl) => {
        speak(word);
        state.listenedWords.add(word);
        if (rowEl) {
          rowEl.style.borderColor = "#22c55e";
          rowEl.style.background = "#f0fdf4";
          const audioBtn = rowEl.querySelector(".vocab-audio-icon-btn");
          if (audioBtn) {
            audioBtn.style.background = "#16a34a";
            audioBtn.textContent = "✓";
          }
        }
        refreshListenProgress();
      };

      stage.querySelectorAll(".vocab-row-card").forEach((row) => {
        const word = row.dataset.word;
        row.addEventListener("click", () => markWordHeard(word, row));
        const btn = row.querySelector(".vocab-audio-icon-btn");
        if (btn) {
          btn.addEventListener("click", (e) => {
            e.stopPropagation();
            markWordHeard(word, row);
          });
        }
      });
      return;
    }

    // === TYPE 2 : QCM IMAGE -> MOT (DESIGN ENCADRÉ D'ORIGINE + BOUTON VALIDER) ===
    if (currentExercise.type === "mcq_no_spoiler") {
      setNextButtonState(false, nextLabel);
      const targetItem = currentExercise.target;

      hintBox.classList.remove("hidden");
      hintBtn.onclick = () => {
        state.usedHint = true;
        const firstLetter = targetItem.en.charAt(0).toUpperCase();
        hintContent.textContent = `💡 Indice de ${state.avatar.name} : Le mot anglais commence par la lettre « ${firstLetter} » et compte ${targetItem.en.length} lettres.`;
        hintContent.classList.remove("hidden");
      };

      stage.innerHTML = `
        <h3 style="text-align:center">Observe bien et choisis le bon mot en anglais !</h3>
        ${
          targetItem.img
            ? `<img src="${targetItem.img}" alt="Illustration" class="mcq-hero-img" />`
            : `<div class="mcq-hero-emoji">${targetItem.emoji || "🌟"}</div>`
        }
        <div id="mcq-framed-box"></div>
      `;

      renderFramedMcqExercise({
        container: document.getElementById("mcq-framed-box"),
        optionsList: currentExercise.options,
        correctAnswer: targetItem.en,
        onValidated: async (isCorrect, chosen) => {
          state.slideAnswered = true;
          setNextButtonState(true, nextLabel);

          if (isCorrect) {
            awardStars(10);
            updateHud();
            saveProgressToServer();
            renderFeedback(fb, true, `✅ Bravo, ${state.studentName} ! +10 étoiles`);
          } else {
            recordMistakeForEndOfLesson(currentExercise);
            renderFeedback(fb, false, `❌ Ce n'est pas le bon mot ! ${state.avatar.name} t'explique...`);
            const aiRes = await evaluateAnswerWithAI(
              "Associer l'image au bon mot anglais",
              chosen,
              targetItem.en,
              `La bonne réponse est « ${targetItem.en} » (${getTranslationForCurrentLang(targetItem)}). Nous reverrons cette question à la fin de la leçon !`
            );
            renderFeedback(
              fb,
              false,
              `❌ Ce n'est pas « ${chosen} ». Tu la referas à la fin de la leçon pour valider !`,
              aiRes.explanation,
              aiRes.visual_schema
            );
          }
        }
      });
      return;
    }

    // === TYPE 3 : MATCHING (VERT AVEC VERT / ROUGE SI FAUX, ANGLAIS À GAUCHE) ===
    if (currentExercise.type === "matching") {
      setNextButtonState(false, nextLabel);
      const pairs = currentExercise.pairs;
      const leftItems = [...pairs].sort(() => Math.random() - 0.5);
      const rightItems = [...pairs].sort(() => Math.random() - 0.5);

      let selectedEn = null;
      let matchedCount = 0;
      let hadError = false;

      stage.innerHTML = `
        <h3 style="text-align:center">Relie chaque mot anglais à sa traduction !</h3>
        <div class="matching-grid" dir="ltr">
          <div class="matching-col" id="match-left">
            ${leftItems
              .map(
                (p) => `
                <div class="match-card-btn" data-en="${p.en}">
                  <span>${p.en}</span>
                  <button type="button" class="inline-speaker-btn" data-listen="${p.en}" title="Écouter en anglais">🔊</button>
                </div>`
              )
              .join("")}
          </div>
          <div class="matching-col" id="match-right">
            ${rightItems
              .map((p) => {
                const tr = getTranslationForCurrentLang(p);
                return `<button type="button" class="match-card-btn" data-tr="${tr}" style="justify-content:center;">${tr}</button>`;
              })
              .join("")}
          </div>
        </div>
      `;

      const leftCards = stage.querySelectorAll("#match-left .match-card-btn");
      const rightBtns = stage.querySelectorAll("#match-right .match-card-btn");

      // Baffle dans la case de gauche -> joue uniquement l'anglais
      stage.querySelectorAll("#match-left .inline-speaker-btn").forEach((spk) => {
        spk.addEventListener("click", (e) => {
          e.stopPropagation();
          speak(spk.dataset.listen);
        });
      });

      // Sélection de la case anglaise à gauche
      leftCards.forEach((card) => {
        card.addEventListener("click", () => {
          if (card.classList.contains("matched")) return;
          leftCards.forEach((c) => c.classList.remove("selected"));
          card.classList.add("selected");
          selectedEn = card.dataset.en;
        });
      });

      // Association avec la case à droite (vert si juste, rouge si faux)
      rightBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          if (!selectedEn || btn.classList.contains("matched")) return;
          const expectedPair = pairs.find((p) => p.en === selectedEn);
          const expectedTr = getTranslationForCurrentLang(expectedPair);
          const leftCard = Array.from(leftCards).find((c) => c.dataset.en === selectedEn);

          if (expectedPair && expectedTr === btn.dataset.tr) {
            btn.classList.add("matched");
            if (leftCard) {
              leftCard.classList.remove("selected");
              leftCard.classList.add("matched");
            }
            selectedEn = null;
            matchedCount++;

            if (matchedCount === pairs.length) {
              state.slideAnswered = true;
              setNextButtonState(true, nextLabel);
              awardStars(12);
              updateHud();
              saveProgressToServer();
              renderFeedback(fb, true, `✅ Excellent travail d'association, ${state.studentName} ! +12 étoiles`);
            }
          } else {
            btn.classList.add("wrong");
            if (leftCard) leftCard.classList.add("wrong");
            if (!hadError) {
              hadError = true;
              recordMistakeForEndOfLesson(currentExercise);
            }
            renderFeedback(
              fb,
              false,
              `❌ « ${selectedEn} » ne correspond pas à « ${btn.dataset.tr} ». Réessaie !`
            );
            setTimeout(() => {
              btn.classList.remove("wrong");
              if (leftCard) leftCard.classList.remove("wrong");
            }, 650);
          }
        });
      });
      return;
    }

    // === TYPE 4 : ÉCOUTE ET CHOISIS (DESIGN ENCADRÉ + BOUTON VALIDER) ===
    if (currentExercise.type === "listen_choose") {
      setNextButtonState(false, nextLabel);
      const target = currentExercise.target;

      hintBox.classList.remove("hidden");
      hintBtn.onclick = () => {
        state.usedHint = true;
        speak(target.en, true);
        hintContent.textContent = `💡 Indice de ${state.avatar.name} : Écoute bien la prononciation lente qui vient d'être jouée !`;
        hintContent.classList.remove("hidden");
      };

      stage.innerHTML = `
        <h3 style="text-align:center">Écoute attentivement et choisis le bon mot !</h3>
        <div style="text-align:center;margin:16px 0;">
          <button type="button" id="btn-play-target-audio" class="fg-cta-btn" style="border-radius:999px;padding:14px 28px;">
            🔊 Écouter la voix de ${state.avatar.name}
          </button>
        </div>
        <div id="listen-framed-box"></div>
      `;

      document.getElementById("btn-play-target-audio").addEventListener("click", () => speak(target.en));
      setTimeout(() => speak(target.en), 250);

      renderFramedMcqExercise({
        container: document.getElementById("listen-framed-box"),
        optionsList: currentExercise.options,
        correctAnswer: target.en,
        onValidated: (isCorrect, chosen) => {
          state.slideAnswered = true;
          setNextButtonState(true, nextLabel);

          if (isCorrect) {
            awardStars(10);
            updateHud();
            saveProgressToServer();
            renderFeedback(fb, true, `✅ Parfait ! Tu as bien reconnu « ${target.en} » (${getTranslationForCurrentLang(target)}). +10 étoiles`);
          } else {
            recordMistakeForEndOfLesson(currentExercise);
            renderFeedback(
              fb,
              false,
              `❌ Tu as choisi « ${chosen} », mais le mot prononcé était « ${target.en} » (${getTranslationForCurrentLang(target)}). Nous le referons à la fin !`
            );
          }
        }
      });
      return;
    }

    // === TYPE 5 : INTRUS LOGIQUE (DESIGN ENCADRÉ + BOUTON VALIDER) ===
    if (currentExercise.type === "odd_one_out") {
      setNextButtonState(false, nextLabel);
      const odd = currentExercise.data;
      const qText = state.lang === "ar" ? (odd.question_ar || odd.question_fr) : odd.question_fr;
      const hintText = state.lang === "ar" ? (odd.hint_ar || odd.hint_fr) : odd.hint_fr;
      const explText = state.lang === "ar" ? (odd.explanation_ar || odd.explanation_fr) : odd.explanation_fr;

      hintBox.classList.remove("hidden");
      hintBtn.onclick = () => {
        state.usedHint = true;
        hintContent.textContent = `💡 Indice de ${state.avatar.name} : ${hintText}`;
        hintContent.classList.remove("hidden");
      };

      stage.innerHTML = `
        <h3 style="text-align:center">${qText}</h3>
        <div id="odd-framed-box"></div>
      `;

      renderFramedMcqExercise({
        container: document.getElementById("odd-framed-box"),
        optionsList: odd.items,
        correctAnswer: odd.answer,
        onValidated: (isCorrect, chosen) => {
          state.slideAnswered = true;
          setNextButtonState(true, nextLabel);

          if (isCorrect) {
            awardStars(12);
            updateHud();
            saveProgressToServer();
            renderFeedback(fb, true, `✅ Bravo, quel esprit logique ! +12 étoiles`, explText);
          } else {
            recordMistakeForEndOfLesson(currentExercise);
            renderFeedback(
              fb,
              false,
              `❌ « ${chosen} » fait bien partie du groupe. L'intrus était « ${odd.answer} ». Nous la reverrons à la fin !`,
              explText
            );
          }
        }
      });
      return;
    }

    // === TYPE 6 : RÈGLE DE GRAMMAIRE (AVATAR DYNAMIQUE LINA OU SAMI + PHRASE SOULIGNÉE TRADUISIBLE) ===
    if (currentExercise.type === "grammar_rule") {
      setNextButtonState(true, nextLabel);
      const isBoy = state.avatar && state.avatar.id === "boy_smile";
      const teacherImg = isBoy ? "assets/avatar_sami.png" : "assets/grammar_teacher_lina.png";
      const trExample = state.lang === "ar"
        ? (currentExercise.rule.exampleAr || currentExercise.rule.exampleFr)
        : currentExercise.rule.exampleFr;

      stage.innerHTML = `
        <h3 style="text-align:center">${currentExercise.rule.title}</h3>
        <div class="grammar-layout">
          <img src="${teacherImg}" alt="${state.avatar.name}" class="grammar-avatar-full" style="border-radius:18px;object-fit:cover;" />
          <div>
            <div class="grammar-bubble-box">
              <p>${currentExercise.rule.text}</p>
              <p style="margin-top:8px">
                <strong>Exemple avec ${state.avatar.name} :</strong><br/>
                ${renderClickableEnglish(currentExercise.rule.exampleEn, trExample)}
              </p>
            </div>
            <div class="chalkboard-card">${currentExercise.rule.board}</div>
            <button type="button" id="btn-listen-avatar" style="margin-top:8px;width:100%;padding:8px;border-radius:10px;border:1px solid #cbd5e1;background:#fff;font-weight:700;cursor:pointer">
              🔊 Écouter ${state.avatar.name}
            </button>
          </div>
        </div>
      `;
      bindClickablePhrases(stage);
      document.getElementById("btn-listen-avatar").addEventListener("click", () => speak(currentExercise.rule.exampleEn));
      return;
    }

    // === TYPE 7 : CONSTRUCTION DE PHRASE ===
    if (currentExercise.type === "word_order") {
      setNextButtonState(false, nextLabel);
      const gb = currentExercise.builder;
      const expectedWords = gb.answer.split(" ");
      const promptTarget = state.lang === "ar" ? (gb.promptAr || gb.promptFr) : gb.promptFr;
      let built = [];

      hintBox.classList.remove("hidden");
      hintBtn.onclick = () => {
        state.usedHint = true;
        hintContent.textContent = `💡 Indice de ${state.avatar.name} : ${gb.hint}`;
        hintContent.classList.remove("hidden");
      };

      const drawSentenceBuilder = () => {
        const visualHtml = gb.img
          ? `<img src="${gb.img}" alt="Illustration" style="width:95px;height:95px;object-fit:cover;border-radius:50%;margin:10px auto;display:block;border:2px solid #cbd5e1" />`
          : `<div style="font-size:3.5rem;text-align:center;margin:8px 0">${gb.emoji || "🧩"}</div>`;

        stage.innerHTML = `
          <h3 style="text-align:center">Construis la phrase !</h3>
          ${visualHtml}
          <p style="text-align:center;font-size:0.9rem;color:#475569">Remets les mots dans l'ordre pour dire <strong>"${promptTarget}"</strong> :</p>
          <div class="slots-row" dir="ltr">
            ${expectedWords.map((_, pos) => `<span class="slot-box" data-pos="${pos}">${built[pos] || ""}</span>`).join("")}
          </div>
          <div class="word-bank-row" dir="ltr">
            ${gb.bank
              .filter((w) => !built.includes(w))
              .map((w) => `<button type="button" class="word-chip-btn" data-word="${w}">${w}</button>`)
              .join("")}
          </div>
        `;

        stage.querySelectorAll(".word-chip-btn").forEach((b) => {
          b.addEventListener("click", async () => {
            if (state.slideAnswered) return;
            if (built.length < expectedWords.length) {
              speak(b.dataset.word);
              built.push(b.dataset.word);
            }
            drawSentenceBuilder();

            if (built.length === expectedWords.length) {
              state.slideAnswered = true;
              setNextButtonState(true, nextLabel);
              const candidate = built.join(" ");
              if (candidate === gb.answer) {
                awardStars(10);
                updateHud();
                saveProgressToServer();
                renderFeedback(fb, true, `✅ Bravo, ${state.studentName} ! +10 étoiles`);
                speak(gb.answer);
              } else {
                recordMistakeForEndOfLesson(currentExercise);
                const aiRes = await evaluateAnswerWithAI(
                  `Construire la phrase anglaise pour : ${promptTarget}`,
                  candidate,
                  gb.answer,
                  `L'ordre exact est : « ${gb.answer} ». Nous la referons à la fin de la leçon !`
                );
                renderFeedback(
                  fb,
                  false,
                  `❌ Pas tout à fait ! La phrase correcte est « ${gb.answer} ». Nous la reverrons à la fin !`,
                  aiRes.explanation,
                  aiRes.visual_schema
                );
              }
            }
          });
        });

        stage.querySelectorAll(".slot-box").forEach((s) => {
          s.addEventListener("click", () => {
            if (state.slideAnswered) return;
            const p = Number(s.dataset.pos);
            if (built[p]) {
              built.splice(p, 1);
              drawSentenceBuilder();
            }
          });
        });
      };
      drawSentenceBuilder();
      return;
    }

    // === TYPE 8 : EXPRESSION ORALE AVEC TRADUCTION AU CLIC ===
    setNextButtonState(false, nextLabel);
    const phrase = currentExercise.phraseEn;
    const translation = state.lang === "ar" ? currentExercise.phraseAr : currentExercise.phraseFr;

    stage.innerHTML = `
      <div style="text-align:center;padding:12px 0">
        <p class="level-subtitle">EXPRESSION ORALE</p>
        <div style="margin:14px 0;">
          ${renderClickableEnglish(phrase, translation, "font-size:1.5rem;font-weight:900;")}
        </div>
        <p style="font-size:0.86rem;color:#475569;margin-bottom:12px;">Clique sur le micro pour répéter à voix haute.</p>
        <div style="display:flex;flex-direction:column;gap:10px;align-items:center">
          <button type="button" id="btn-listen-phrase" style="background:#0ea5e9;color:#fff;border:none;border-radius:999px;padding:10px 20px;font-weight:800;cursor:pointer">🔊 Écouter ${state.avatar.name}</button>
          <button type="button" id="btn-mic-speak" style="background:#ef4444;color:#fff;border:none;border-radius:999px;padding:12px 22px;font-weight:800;cursor:pointer">🎤 Répéter la phrase</button>
        </div>
        <div id="speech-words-alignment" style="margin-top:12px;font-size:1.1rem"></div>
      </div>
    `;

    bindClickablePhrases(stage);
    document.getElementById("btn-listen-phrase").addEventListener("click", () => speak(phrase));

    const micBtn = document.getElementById("btn-mic-speak");
    const alignBox = document.getElementById("speech-words-alignment");

    micBtn.addEventListener("click", async () => {
      if (state.mediaRecorder && state.mediaRecorder.state === "recording") {
        state.mediaRecorder.stop();
        micBtn.textContent = "Analyse vocale en cours... ⏳";
        return;
      }

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        speak(phrase);
        state.slideAnswered = true;
        setNextButtonState(true, nextLabel);
        awardStars(10);
        updateHud();
        saveProgressToServer();
        renderFeedback(fb, true, `✅ Bravo, ${state.studentName} ! +10 étoiles`);
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        state.audioChunks = [];
        const recorder = new MediaRecorder(stream);
        state.mediaRecorder = recorder;

        recorder.ondataavailable = (ev) => {
          if (ev.data.size > 0) state.audioChunks.push(ev.data);
        };

        recorder.onstop = async () => {
          stream.getTracks().forEach((t) => t.stop());
          state.slideAnswered = true;
          setNextButtonState(true, nextLabel);

          const blob = new Blob(state.audioChunks, { type: "audio/webm" });
          const formData = new FormData();
          formData.append("audio", blob, "speaking.webm");
          formData.append("expected_sentence", phrase);
          formData.append("language", state.lang);
          formData.append("age", String(state.studentAge || 8));

          try {
            const res = await fetch(`${API_BASE}/api/ai/speak`, {
              method: "POST",
              body: formData
            });
            const aiData = await res.json();
            if (Array.isArray(aiData.word_alignment)) {
              alignBox.innerHTML = aiData.word_alignment
                .map((w) => `<span class="${w.correct ? "word-ok" : "word-bad"}">${w.word}</span>`)
                .join(" ");
            }
            if (aiData.is_correct) {
              awardStars(aiData.score_delta || 10);
              updateHud();
              saveProgressToServer();
              renderFeedback(fb, true, aiData.feedback, aiData.explanation);
            } else {
              recordMistakeForEndOfLesson(currentExercise);
              renderFeedback(fb, false, aiData.feedback, aiData.explanation);
            }
          } catch {
            speak(phrase);
            awardStars(10);
            updateHud();
            renderFeedback(fb, true, `✅ Bravo, ${state.studentName} ! +10 étoiles`);
          } finally {
            micBtn.textContent = "🎤 Répéter la phrase";
          }
        };

        recorder.start();
        micBtn.textContent = "⏹️ Parle maintenant... (Clique pour valider)";
      } catch {
        speak(phrase);
        state.slideAnswered = true;
        setNextButtonState(true, nextLabel);
        renderFeedback(fb, true, `✅ Bravo, ${state.studentName} ! +10 étoiles`);
      }
    });
  }

  // === TEST DE FIN DES 3 CHAPITRES ===
  async function openLevelAssessmentModal() {
    const existing = document.getElementById("level-assessment-modal");
    if (existing) existing.remove();

    const overlay = document.createElement("div");
    overlay.id = "level-assessment-modal";
    overlay.className = "modal-overlay";

    const card = document.createElement("div");
    card.className = "modal-card";
    card.style.maxWidth = "520px";
    card.innerHTML = `<div style="text-align:center;padding:24px;font-weight:800;">🌟 ${state.avatar.name} prépare ton défi personnalisé sur les 3 chapitres...</div>`;
    overlay.appendChild(card);
    document.body.appendChild(overlay);

    let testData = null;
    try {
      const res = await fetch(`${API_BASE}/api/ai/level-test`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          completed_level: state.activeLevelNum,
          age: state.studentAge || 8,
          language: state.lang
        })
      });
      if (res.ok) testData = await res.json();
    } catch {}

    if (!testData || !Array.isArray(testData.questions) || testData.questions.length === 0) {
      testData = {
        title: "Défi Final des 3 Chapitres 🌟",
        pass_score: 4,
        questions: [
          {
            id: 1,
            prompt: "Comment dit-on « Bonjour » le matin en anglais ?",
            english_sentence: "Good morning!",
            translation: state.lang === "ar" ? "صباح الخير!" : "Bonjour (le matin) !",
            options: [
              { en: "Good morning", tr: state.lang === "ar" ? "صباح الخير" : "Bonjour (matin)" },
              { en: "Goodbye", tr: state.lang === "ar" ? "إلى اللقاء" : "Au revoir" },
              { en: "Thank you", tr: state.lang === "ar" ? "شكراً لك" : "Merci" }
            ],
            answer: "Good morning",
            hint: "On utilise le mot 'morning' qui signifie matin.",
            explanation: "« Good morning » sert à saluer le matin."
          },
          {
            id: 2,
            prompt: "Quel mot désigne un animal domestique qui aboie ?",
            options: [
              { en: "Dog", tr: state.lang === "ar" ? "كلب" : "Chien" },
              { en: "Book", tr: state.lang === "ar" ? "كتاب" : "Livre" },
              { en: "Sun", tr: state.lang === "ar" ? "شمس" : "Soleil" }
            ],
            answer: "Dog",
            hint: "Ce mot commence par D et a 3 lettres.",
            explanation: "« Dog » signifie chien."
          },
          {
            id: 3,
            prompt: "Complète la phrase : « She ___ my mother. »",
            english_sentence: "She is my mother.",
            translation: state.lang === "ar" ? "هي أمي." : "Elle est ma mère.",
            options: [
              { en: "is", tr: state.lang === "ar" ? "تكون" : "est" },
              { en: "are", tr: state.lang === "ar" ? "يكونون" : "sont" },
              { en: "am", tr: state.lang === "ar" ? "أكون" : "suis" }
            ],
            answer: "is",
            hint: "Avec 'She', on utilise la 3e personne du singulier du verbe être.",
            explanation: "On dit toujours « She is »."
          },
          {
            id: 4,
            prompt: "Quel jour de la semaine vient après Tuesday ?",
            options: [
              { en: "Wednesday", tr: state.lang === "ar" ? "الأربعاء" : "Mercredi" },
              { en: "Monday", tr: state.lang === "ar" ? "الإثنين" : "Lundi" },
              { en: "Sunday", tr: state.lang === "ar" ? "الأحد" : "Dimanche" }
            ],
            answer: "Wednesday",
            hint: "C'est le milieu de la semaine (mercredi).",
            explanation: "L'ordre est Monday, Tuesday, Wednesday."
          },
          {
            id: 5,
            prompt: "Comment exprimer que tu aimes les pommes ?",
            english_sentence: "I like apples.",
            translation: state.lang === "ar" ? "أنا أحب التفاح." : "J'aime les pommes.",
            options: [
              { en: "I like apples", tr: state.lang === "ar" ? "أنا أحب التفاح" : "J'aime les pommes" },
              { en: "I don't like apples", tr: state.lang === "ar" ? "أنا لا أحب التفاح" : "Je n'aime pas les pommes" },
              { en: "Open your book", tr: state.lang === "ar" ? "افتح كتابك" : "Ouvre ton livre" }
            ],
            answer: "I like apples",
            hint: "Utilise le verbe 'like'.",
            explanation: "« I like apples » signifie « J'aime les pommes »."
          }
        ]
      };
    }

    let qIdx = 0;
    let score = 0;

    const renderQuestion = () => {
      if (qIdx >= testData.questions.length) {
        const passed = score >= (testData.pass_score || 4);
        if (passed) {
          state.activeLevelNum = Math.min(3, state.activeLevelNum + 1);
          state.completedLessons.clear();
          state.unlockedLessons = new Set(["1.1"]);
          awardStars(50);
          
          persistLessonProgress();
          updateHud();
          saveProgressToServer();
          renderChapters();
        }
        card.innerHTML = `
          <div style="text-align:center;padding:12px;">
            <div style="font-size:3rem;margin-bottom:8px;">${passed ? "🏆" : "💪"}</div>
            <h2 style="margin-bottom:8px;">${passed ? "Félicitations ! Parcours validé !" : "Presque réussi !"}</h2>
            <p style="font-size:1rem;color:#334155;margin-bottom:16px;">
              Score obtenu : <strong>${score} / ${testData.questions.length}</strong><br/>
              ${
                passed
                  ? `${state.avatar.name} a débloqué la nouvelle étape de ton aventure avec de nouveaux décors !`
                  : "Révise encore un petit peu tes chapitres et retente le défi !"
              }
            </p>
            <button type="button" id="btn-close-level-result" class="save-cta">Continuer →</button>
          </div>
        `;
        document.getElementById("btn-close-level-result").addEventListener("click", () => {
          overlay.remove();
          const leavesToCelebrate = state.pendingLeafGains;
          state.pendingLeafGains = 0;
          if (leavesToCelebrate > 0) showRewardCelebration(leavesToCelebrate);
        });
        return;
      }

      const q = testData.questions[qIdx];
      card.innerHTML = `
        <div class="modal-header">
          <div>
            <div class="palace-modal-tag">Question ${qIdx + 1} / ${testData.questions.length}</div>
            <h3>${testData.title}</h3>
          </div>
          <button type="button" class="close-btn" id="btn-close-test">✕</button>
        </div>
        <p style="font-weight:800;font-size:1rem;margin-bottom:8px;">${q.prompt}</p>
        ${q.english_sentence ? `<div style="margin-bottom:10px;">${renderClickableEnglish(q.english_sentence, q.translation || "")}</div>` : ""}
        <div id="test-options-list"></div>
        <div style="margin-top:10px;">
          <button type="button" id="btn-test-hint" class="ai-hint-btn">💡 Indice de ${state.avatar.name}</button>
          <p id="test-hint-txt" class="ai-hint-content hidden">${q.hint || ""}</p>
        </div>
        <div id="test-fb" class="hidden" style="margin-top:10px;"></div>
        <button type="button" id="btn-test-next" class="save-cta hidden" style="margin-top:10px;">Question suivante →</button>
      `;

      bindClickablePhrases(card);
      document.getElementById("btn-close-test").addEventListener("click", () => overlay.remove());
      document.getElementById("btn-test-hint").addEventListener("click", () => {
        document.getElementById("test-hint-txt").classList.remove("hidden");
      });

      const fbEl = document.getElementById("test-fb");
      const nextEl = document.getElementById("btn-test-next");

      renderFramedMcqExercise({
        container: document.getElementById("test-options-list"),
        optionsList: q.options,
        correctAnswer: q.answer,
        onValidated: (isCorrect) => {
          fbEl.classList.remove("hidden");
          nextEl.classList.remove("hidden");
          if (isCorrect) {
            score++;
            fbEl.className = "feedback-banner";
            fbEl.textContent = `✅ Bonne réponse ! ${q.explanation || ""}`;
          } else {
            fbEl.className = "feedback-banner error";
            fbEl.textContent = `❌ La bonne réponse était « ${q.answer} ». ${q.explanation || ""}`;
          }
        }
      });

      nextEl.addEventListener("click", () => {
        qIdx++;
        renderQuestion();
      });
    };

    renderQuestion();
  }

  function openPublicPage(pageId) {
    document.getElementById("public-header").classList.remove("hidden");
    document.getElementById("public-footer").classList.remove("hidden");
    document.getElementById("learning-app-shell").classList.add("hidden");

    const pages = ["home", "about", "contact", "inscription", "profil-eleve", "connexion"];
    pages.forEach((p) => {
      document.getElementById(`page-${p}`).classList.toggle("hidden", p !== pageId);
    });

    document.querySelectorAll(".fg-nav-link").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.nav === pageId);
    });

    updateHeaderAuthButtons();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateHeaderAuthButtons() {
    const isLogged = Boolean(state.currentUser && state.currentUser.full_name);
    document.getElementById("btn-header-login").classList.toggle("hidden", isLogged);
    document.getElementById("btn-header-register").classList.toggle("hidden", isLogged);
    document.getElementById("btn-header-space").classList.toggle("hidden", !isLogged);
  }

  function hydrateUserSession(user) {
    state.currentUser = user;
    localStorage.setItem("funglish_user", JSON.stringify(user));
    state.studentName = user.full_name || "Lina";
    state.studentAge = user.age || 8;
    state.gender = user.gender === "boy" ? "boy" : "girl";
    state.avatar = state.gender === "boy" ? AVATARS[1] : AVATARS[0];
    state.xp = typeof user.xp === "number" ? user.xp : 0;
    state.stars = typeof user.stars === "number" ? user.stars : 0;
    state.streakDays = user.streak_days || 0;
    state.rewards = typeof user.rewards === "number" ? user.rewards : 0;
    loadStreakCalendar(new Date().getFullYear(), new Date().getMonth() + 1);
    updateHeaderAuthButtons();
    updateHud();
    renderChapters();
  }

  function enterLearningSpace() {
    document.getElementById("public-header").classList.add("hidden");
    document.getElementById("public-footer").classList.add("hidden");
    ["home", "about", "contact", "inscription", "profil-eleve", "connexion"].forEach((p) => {
      document.getElementById(`page-${p}`).classList.add("hidden");
    });
    document.getElementById("learning-app-shell").classList.remove("hidden");
    updateHud();
    renderChapters();
    showScreen("screen-chapters");
  }

  document.getElementById("brand-home-link").addEventListener("click", () => openPublicPage("home"));
  document.querySelectorAll(".fg-nav-link").forEach((btn) => {
    btn.addEventListener("click", () => openPublicPage(btn.dataset.nav));
  });
  document.getElementById("btn-header-login").addEventListener("click", () => openPublicPage("connexion"));
  document.getElementById("btn-header-register").addEventListener("click", () => openPublicPage("inscription"));
  document.getElementById("btn-header-space").addEventListener("click", enterLearningSpace);

  const handleStartLearning = () => {
    if (state.currentUser && state.currentUser.full_name) {
      enterLearningSpace();
    } else {
      openPublicPage("inscription");
    }
  };
  document.getElementById("btn-hero-start").addEventListener("click", handleStartLearning);
  document.getElementById("btn-about-start").addEventListener("click", handleStartLearning);

  document.getElementById("public-lang-select").addEventListener("change", (e) => {
    applyLanguage(e.target.value);
  });

  document.querySelectorAll(".fg-eye-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.togglePwd);
      target.type = target.type === "password" ? "text" : "password";
    });
  });

  document.getElementById("contact-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const dict = I18N[state.lang];
    const name = document.getElementById("c-name").value.trim();
    const email = document.getElementById("c-email").value.trim();
    const subject = document.getElementById("c-subject").value.trim();
    const message = document.getElementById("c-message").value.trim();

    document.getElementById("err-c-name").textContent = name ? "" : dict.err_required;
    document.getElementById("err-c-email").textContent = !email
      ? dict.err_required
      : !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)
      ? dict.err_email_invalid
      : "";
    document.getElementById("err-c-subject").textContent = subject ? "" : dict.err_required;
    document.getElementById("err-c-message").textContent = message ? "" : dict.err_required;

    if (!name || !email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || !subject || !message) return;

    const res = await fetch(`${API_BASE}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, subject, message })
    });
    if (res.ok) {
      document.getElementById("contact-ok-banner").classList.remove("hidden");
      e.target.reset();
    }
  });

  function startPollingEmailVerification(email) {
    if (verifyPollTimer) clearInterval(verifyPollTimer);
    verifyPollTimer = setInterval(async () => {
      try {
        const res = await fetch(`${API_BASE}/api/auth/status?email=${encodeURIComponent(email)}`);
        const data = await res.json();
        if (data.verified) {
          clearInterval(verifyPollTimer);
          state.pendingEmail = email;
          openPublicPage("profil-eleve");
        }
      } catch {}
    }, 3000);
  }

  document.getElementById("register-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const dict = I18N[state.lang];
    const email = document.getElementById("reg-email").value.trim().toLowerCase();
    const password = document.getElementById("reg-pwd").value;
    const confirm_password = document.getElementById("reg-confirm").value;

    const validGmail = /^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(email);
    const validPwd = password.length >= 6;
    const validMatch = password === confirm_password;

    document.getElementById("err-reg-email").textContent = validGmail ? "" : dict.reg_err_gmail;
    document.getElementById("err-reg-pwd").textContent = validPwd ? "" : dict.reg_err_pwd;
    document.getElementById("err-reg-confirm").textContent = validMatch ? "" : dict.reg_err_match;

    if (!validGmail || !validPwd || !validMatch) return;

    const res = await fetch(`${API_BASE}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, confirm_password })
    });
    const data = await res.json();
    if (!res.ok) {
      if (data.detail === "email_already_verified") {
        document.getElementById("err-reg-email").textContent = dict.reg_err_exists;
      }
      return;
    }

    state.pendingEmail = email;
    document.getElementById("reg-form-view").classList.add("hidden");
    document.getElementById("reg-verify-view").classList.remove("hidden");
    document.getElementById("verify-message-text").textContent =
      `Un e-mail de vérification a été envoyé à ${email}. Consulte ta boîte de réception et clique sur le lien pour confirmer que tu es bien le propriétaire de cette adresse.`;

    const devBox = document.getElementById("dev-verify-box");
    if (data.dev_verify_url) {
      devBox.innerHTML = `Lien de vérification : <a href="${data.dev_verify_url}" target="_blank">${data.dev_verify_url}</a>`;
      devBox.classList.remove("hidden");
    } else {
      devBox.classList.add("hidden");
    }

    startPollingEmailVerification(email);
  });

  document.getElementById("btn-resend-email").addEventListener("click", async () => {
    const dict = I18N[state.lang];
    const res = await fetch(`${API_BASE}/api/auth/resend`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: state.pendingEmail })
    });
    if (res.ok) {
      const banner = document.getElementById("verify-info-banner");
      banner.textContent = dict.verify_resent_ok;
      banner.classList.remove("hidden");
    }
  });

  document.getElementById("btn-change-email").addEventListener("click", () => {
    if (verifyPollTimer) clearInterval(verifyPollTimer);
    document.getElementById("reg-verify-view").classList.add("hidden");
    document.getElementById("reg-form-view").classList.remove("hidden");
  });

  document.getElementById("link-to-login").addEventListener("click", () => openPublicPage("connexion"));

  window.handleGoogleCredentialResponse = async function (response) {
    const res = await fetch(`${API_BASE}/api/auth/google`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ credential: response.credential })
    });
    const data = await res.json();
    if (!res.ok) return;

    state.pendingEmail = data.user.email;
    if (data.needs_profile) {
      if (data.user.full_name) document.getElementById("prof-name").value = data.user.full_name;
      openPublicPage("profil-eleve");
    } else {
      hydrateUserSession(data.user);
      enterLearningSpace();
    }
  };

  const ageSelect = document.getElementById("prof-age");
  ageSelect.innerHTML =
    `<option value="">--</option>` +
    Array.from({ length: 15 }, (_, i) => i + 5)
      .map((age) => `<option value="${age}">${age} ans</option>`)
      .join("");

  document.querySelectorAll(".fg-gender-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".fg-gender-card").forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
      state.selectedProfileGender = btn.dataset.gender;
    });
  });

  document.getElementById("student-profile-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const dict = I18N[state.lang];
    const full_name = document.getElementById("prof-name").value.trim();
    const age = Number(document.getElementById("prof-age").value);

    if (!full_name || !state.selectedProfileGender || !age) {
      document.getElementById("err-prof-form").textContent = dict.prof_err_missing;
      return;
    }
    document.getElementById("err-prof-form").textContent = "";

    const res = await fetch(`${API_BASE}/api/auth/profile`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: state.pendingEmail,
        full_name,
        gender: state.selectedProfileGender,
        age
      })
    });
    const data = await res.json();
    if (!res.ok) return;

    const welcome = document.getElementById("prof-welcome-banner");
    welcome.textContent = `Bravo, ${full_name} ! Bienvenue sur Funglish !`;
    welcome.classList.remove("hidden");

    setTimeout(() => {
      hydrateUserSession(data.user);
      enterLearningSpace();
    }, 900);
  });

  document.getElementById("login-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const dict = I18N[state.lang];
    const email = document.getElementById("log-email").value.trim().toLowerCase();
    const password = document.getElementById("log-pwd").value;
    const globalErr = document.getElementById("err-log-global");

    document.getElementById("err-log-email").textContent = email ? "" : dict.err_required;
    document.getElementById("err-log-pwd").textContent = password ? "" : dict.err_required;
    globalErr.classList.add("hidden");

    if (!email || !password) return;

    const res = await fetch(`${API_BASE}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (!res.ok) {
      if (data.detail === "account_not_found") globalErr.textContent = dict.log_err_not_found;
      else if (data.detail === "wrong_password") globalErr.textContent = dict.log_err_wrong_pwd;
      else if (data.detail === "email_not_verified") globalErr.textContent = dict.log_err_unverified;
      else globalErr.textContent = dict.err_required;
      globalErr.classList.remove("hidden");
      return;
    }

    if (!data.user.gender || !data.user.age) {
      state.pendingEmail = data.user.email;
      openPublicPage("profil-eleve");
      return;
    }

    hydrateUserSession(data.user);
    enterLearningSpace();
  });

  function showForgotFeedback(isOk, text) {
    const fb = document.getElementById("fp-feedback");
    fb.classList.remove("hidden");
    fb.style.background = isOk ? "#dcfce7" : "#fee2e2";
    fb.style.color = isOk ? "#166534" : "#991b1b";
    fb.textContent = text;
  }

  document.getElementById("link-forgot-password").addEventListener("click", () => {
    const box = document.getElementById("forgot-password-box");
    const isHidden = box.classList.contains("hidden");
    box.classList.toggle("hidden", !isHidden);
    if (isHidden) {
      const currentLoginEmail = document.getElementById("log-email").value.trim();
      if (currentLoginEmail) {
        document.getElementById("fp-email").value = currentLoginEmail;
      }
      document.getElementById("forgot-step-email").classList.remove("hidden");
      document.getElementById("forgot-step-code").classList.add("hidden");
      document.getElementById("fp-feedback").classList.add("hidden");
    }
  });

  document.getElementById("btn-send-reset-code").addEventListener("click", async () => {
    const emailInput = document.getElementById("fp-email");
    const errEl = document.getElementById("err-fp-email");
    const email = emailInput.value.trim().toLowerCase();

    errEl.textContent = "";
    document.getElementById("fp-feedback").classList.add("hidden");

    if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      errEl.textContent = "Veuillez saisir une adresse e-mail valide.";
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/api/auth/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });
      const data = await res.json();

      if (!res.ok) {
        if (data.detail === "account_not_found") {
          showForgotFeedback(false, "Aucun compte trouvé avec cette adresse e-mail.");
        } else if (data.detail === "google_account_no_password") {
          showForgotFeedback(false, "Ce compte utilise la connexion Google sans mot de passe.");
        } else {
          showForgotFeedback(false, "Impossible d'envoyer le code pour le moment.");
        }
        return;
      }

      state.resetEmail = email;
      document.getElementById("forgot-step-code").classList.remove("hidden");

      if (data.dev_reset_code) {
        showForgotFeedback(
          true,
          `Code à 6 chiffres généré (SMTP non configuré) : ${data.dev_reset_code}. Entre-le ci-dessous.`
        );
      } else {
        showForgotFeedback(
          true,
          `Un code à 6 chiffres a été envoyé à ${email}. Vérifie ta boîte mail.`
        );
      }
    } catch {
      showForgotFeedback(false, "Erreur réseau lors de l'envoi du code.");
    }
  });

  document.getElementById("btn-confirm-reset-pwd").addEventListener("click", async () => {
    const email = (state.resetEmail || document.getElementById("fp-email").value.trim().toLowerCase());
    const code = document.getElementById("fp-code").value.trim();
    const newPassword = document.getElementById("fp-new-pwd").value;
    const confirmPassword = document.getElementById("fp-confirm-pwd").value;

    if (!/^\d{6}$/.test(code)) {
      showForgotFeedback(false, "Le code doit contenir exactement 6 chiffres.");
      return;
    }
    if (newPassword.length < 6) {
      showForgotFeedback(false, "Le mot de passe doit contenir au moins 6 caractères.");
      return;
    }
    if (newPassword !== confirmPassword) {
      showForgotFeedback(false, "Les deux mots de passe ne correspondent pas.");
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/api/auth/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          code,
          new_password: newPassword,
          confirm_password: confirmPassword
        })
      });
      const data = await res.json();

      if (!res.ok) {
        if (data.detail === "invalid_or_wrong_code" || data.detail === "invalid_code") {
          showForgotFeedback(false, "Code incorrect.");
        } else if (data.detail === "code_expired") {
          showForgotFeedback(false, "Ce code a expiré. Demande un nouveau code.");
        } else if (data.detail === "password_mismatch") {
          showForgotFeedback(false, "Les deux mots de passe ne correspondent pas.");
        } else if (data.detail === "weak_password") {
          showForgotFeedback(false, "Le mot de passe doit contenir au moins 6 caractères.");
        } else {
          showForgotFeedback(false, "Impossible de réinitialiser le mot de passe.");
        }
        return;
      }

      document.getElementById("log-email").value = email;
      document.getElementById("log-pwd").value = "";
      document.getElementById("fp-code").value = "";
      document.getElementById("fp-new-pwd").value = "";
      document.getElementById("fp-confirm-pwd").value = "";
      document.getElementById("forgot-step-code").classList.add("hidden");
      showForgotFeedback(true, "✅ Mot de passe modifié ! Tu peux maintenant te connecter.");
    } catch {
      showForgotFeedback(false, "Erreur réseau lors de la réinitialisation.");
    }
  });

  document.getElementById("link-to-register").addEventListener("click", () => openPublicPage("inscription"));

  function applyLanguage(lang) {
    state.lang = lang || "fr";
    localStorage.setItem("funglish_lang", state.lang);
    const dict = I18N[state.lang] || I18N.fr;
    document.documentElement.lang = state.lang;
    document.documentElement.dir = dict.dir;
    const pubSel = document.getElementById("public-lang-select");
    if (pubSel) pubSel.value = state.lang;
    const fieldSel = document.getElementById("field-lang");
    if (fieldSel) fieldSel.value = state.lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });
    document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
      const k = el.getAttribute("data-i18n-ph");
      if (dict[k]) el.setAttribute("placeholder", dict[k]);
    });

    updateHud();
    renderChapters();

    const lessonScreen = document.getElementById("screen-lesson");
    if (lessonScreen && !lessonScreen.classList.contains("hidden") && state.lessonQueue.length > 0) {
      renderSlide();
    }
  }

  document.getElementById("btn-exit-dashboard").addEventListener("click", () => openPublicPage("home"));
  document.getElementById("btn-back-chapters").addEventListener("click", () => {
    renderChapters();
    showScreen("screen-chapters");
  });
  document.getElementById("btn-back-city").addEventListener("click", () => openChapterCity(state.activeChapterNum, state.activeLevelNum));
  document.getElementById("btn-back-intro").addEventListener("click", () => showScreen("screen-intro"));
  document.getElementById("btn-audio-hint").addEventListener("click", () => {
    if (state.activeLesson) speak(state.activeLesson.title.replace(/^\d+\.\d+\s*/, ""));
  });

  document.getElementById("btn-start-slides").addEventListener("click", async () => {
    const startBtn = document.getElementById("btn-start-slides");
    const prevTxt = startBtn.textContent;
    startBtn.textContent = `${state.avatar.name} prépare ta leçon... ✨`;
    startBtn.disabled = true;

    const aiPack = await fetchAILessonPack(state.activeLesson);
    state.lessonQueue = buildLessonExercises(state.activeLesson, aiPack);
    state.queueCursor = 0;

    startBtn.textContent = prevTxt;
    startBtn.disabled = false;

    renderSlide();
    showScreen("screen-lesson");
  });

  document.getElementById("btn-next-slide").addEventListener("click", () => {
    const nextBtn = document.getElementById("btn-next-slide");
    if (nextBtn && nextBtn.disabled) return;

    if (state.queueCursor + 1 < state.lessonQueue.length) {
      state.queueCursor++;
      renderSlide();
    } else {
      const currentChapter = CHAPTERS_DATA.find((c) => c.number === state.activeChapterNum) || CHAPTERS_DATA[0];
      const currentLesson = state.activeLesson || currentChapter.lessons[0];
      const wasAlreadyCompleted = state.completedLessons.has(currentLesson.id);
      state.completedLessons.add(currentLesson.id);
      recordLessonActivity();

      const lessonIdx = currentChapter.lessons.findIndex((l) => l.id === currentLesson.id);
      if (lessonIdx + 1 < currentChapter.lessons.length) {
        state.unlockedLessons.add(currentChapter.lessons[lessonIdx + 1].id);
      } else {
        const nextChapter = CHAPTERS_DATA.find((c) => c.number === currentChapter.number + 1);
        if (nextChapter) {
          nextChapter.unlocked = true;
          state.unlockedLessons.add(nextChapter.lessons[0].id);
        }
      }

      awardStars(20);
      
      persistLessonProgress();
      updateHud();
      saveProgressToServer();
      renderChapters();

      const chapterJustCompleted = !wasAlreadyCompleted && currentChapter.lessons.every((lesson) => state.completedLessons.has(lesson.id));
      const allChaptersDone = CHAPTERS_DATA.every((chapter) => chapter.lessons.every((lesson) => state.completedLessons.has(lesson.id)));
      const continueAfterLesson = () => {
        if (chapterJustCompleted) {
          showChapterCelebration(currentChapter, null, () => {
            showScreen("screen-chapters");
            renderChapters();
            if (currentChapter.number < CHAPTERS_DATA.length) openChapterCity(currentChapter.number + 1, state.activeLevelNum);
            else openLevelAssessmentModal();
          });
        } else if (allChaptersDone) {
          showScreen("screen-chapters");
        } else {
          openChapterCity(state.activeChapterNum, state.activeLevelNum);
        }
      };
      const leavesToCelebrate = state.pendingLeafGains;
      state.pendingLeafGains = 0;
      if (leavesToCelebrate > 0) showRewardCelebration(leavesToCelebrate, continueAfterLesson);
      else continueAfterLesson();
    }
  });

  const streakModal = document.getElementById("streak-calendar-modal");
  document.getElementById("btn-streak").addEventListener("click", () => {
    loadStreakCalendar(new Date().getFullYear(), new Date().getMonth() + 1);
    document.getElementById("streak-tooltip").classList.toggle("is-open");
  });
  document.getElementById("btn-streak-more").addEventListener("click", (event) => {
    event.stopPropagation();
    streakCalendarMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
    streakModal.classList.remove("hidden");
    loadStreakCalendar(streakCalendarMonth.getFullYear(), streakCalendarMonth.getMonth() + 1);
  });
  document.getElementById("btn-close-streak-calendar").addEventListener("click", () => streakModal.classList.add("hidden"));
  streakModal.addEventListener("click", (event) => { if (event.target === streakModal) streakModal.classList.add("hidden"); });
  document.getElementById("streak-prev-month").addEventListener("click", () => {
    streakCalendarMonth.setMonth(streakCalendarMonth.getMonth() - 1);
    loadStreakCalendar(streakCalendarMonth.getFullYear(), streakCalendarMonth.getMonth() + 1);
  });
  document.getElementById("streak-next-month").addEventListener("click", () => {
    streakCalendarMonth.setMonth(streakCalendarMonth.getMonth() + 1);
    loadStreakCalendar(streakCalendarMonth.getFullYear(), streakCalendarMonth.getMonth() + 1);
  });

  document.getElementById("btn-profile").addEventListener("click", () => {
    document.getElementById("field-name").value = state.studentName;
    const fieldLangEl = document.getElementById("field-lang");
    if (fieldLangEl) fieldLangEl.value = state.lang;
    const profileDict = I18N[state.lang] || I18N.fr;
    document.getElementById("profile-modal-stars").textContent = `⭐ ${state.stars} ${profileDict.stars_label}`;
    document.getElementById("profile-modal-leaves").textContent = `🍃 ${state.rewards} ${profileDict.leaves_label}`;
    const levelNames = {
      fr: ["Débutant", "Intermédiaire", "Avancé"],
      en: ["Beginner", "Intermediate", "Advanced"],
      ar: ["مبتدئ", "متوسط", "متقدم"]
    };
    const levelPrefix = state.lang === "fr" ? "Niveau" : state.lang === "ar" ? "المستوى" : "Level";
    const currentLevelName = (levelNames[state.lang] || levelNames.fr)[Math.max(0, Math.min(2, state.activeLevelNum - 1))];
    document.getElementById("profile-modal-level").textContent = `${levelPrefix} ${state.activeLevelNum} : ${currentLevelName}`;
    document.getElementById("profile-sound-toggle").checked = state.audioEnabled;

    const picker = document.getElementById("avatar-choices");
    picker.innerHTML = AVATARS.map(
      (av) => `
      <button type="button" class="avatar-option ${av.id === state.avatar.id ? "selected" : ""}" data-av-id="${av.id}">
        <div class="profile-avatar-preview">${av.img}</div>
        <div class="profile-avatar-name">${av.name}</div>
      </button>`
    ).join("");

    picker.querySelectorAll(".avatar-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        picker.querySelectorAll(".avatar-option").forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
        state.avatar = AVATARS.find((a) => a.id === btn.dataset.avId);
        state.gender = state.avatar.id === "boy_smile" ? "boy" : "girl";
      });
    });

    document.getElementById("profile-modal").classList.remove("hidden");
  });

  document.getElementById("profile-sound-toggle").addEventListener("change", (event) => {
    state.audioEnabled = event.target.checked;
    localStorage.setItem("funglish_audio_enabled", String(state.audioEnabled));
    if (!state.audioEnabled) {
      if (state.currentAudio) {
        state.currentAudio.pause();
        state.currentAudio = null;
      }
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    }
  });

  document.getElementById("btn-close-modal").addEventListener("click", () => {
    document.getElementById("profile-modal").classList.add("hidden");
  });

  document.getElementById("btn-logout-account").addEventListener("click", () => {
    localStorage.removeItem("funglish_user");
    state.currentUser = null;
    document.getElementById("profile-modal").classList.add("hidden");
    openPublicPage("home");
  });

  document.querySelectorAll(".univ-choice").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".univ-choice").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.gender = btn.dataset.gender;
      state.avatar = state.gender === "boy" ? AVATARS[1] : AVATARS[0];
    });
  });

  document.getElementById("profile-form").addEventListener("submit", (e) => {
    e.preventDefault();
    state.studentName = document.getElementById("field-name").value.trim() || state.avatar.name;
    const chosenLang = document.getElementById("field-lang").value;
    document.getElementById("profile-modal").classList.add("hidden");
    applyLanguage(chosenLang);
  });

  const urlParams = new URLSearchParams(window.location.search);
  const verifiedEmail = urlParams.get("verified_email");

  if (state.currentUser) {
    hydrateUserSession(state.currentUser);
  }
  applyLanguage(state.lang);
  updateHeaderAuthButtons();
  hideUnwantedLessonBars();

  if (verifiedEmail) {
    state.pendingEmail = verifiedEmail;
    window.history.replaceState({}, document.title, window.location.pathname);
    openPublicPage("profil-eleve");
  }
})();
























