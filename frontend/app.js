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
      <path d="M22 38 V24 A18 18 0 0 1 58 24 V38" fill="none" stroke="#94a3b8" stroke-width="8" stroke-linecap="round"/>
      <path d="M22 38 V24 A18 18 0 0 1 58 24 V38" fill="none" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/>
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

  // Correspondance exacte des 9 images (.jpeg) par niveau et chapitre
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
      options: ["Hello", "Goodbye", "Blue"],
      answer: "Hello",
      xp: 25
    },
    2: {
      badge: "Palais Défi 👑",
      title: "Le Palais de la Ville Animée",
      question: "Quelle phrase est correcte pour dire « J'aime l'école » ?",
      options: ["I like school.", "She liking school.", "We is school."],
      answer: "I like school.",
      xp: 35
    },
    3: {
      badge: "Palais Défi 👑",
      title: "Le Palais des Grands Explorateurs",
      question: "Complète : « Yesterday, we ___ to the park. »",
      options: ["went", "go", "going"],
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
        { img: "assets/vocab_boy.png", en: "Boy", phon: "/bɔɪ/", fr: "Un garçon", sub: "A boy • Un garçon" },
        { img: "assets/vocab_cat.png", en: "Cat", phon: "/kæt/", fr: "Un chat", sub: "A cat • Un chat" },
        { img: "assets/vocab_dog.png", en: "Dog", phon: "/dɒɡ/", fr: "Un chien", sub: "A dog • Un chien" },
        { img: "assets/vocab_book.png", en: "Book", phon: "/bʊk/", fr: "Un livre", sub: "A book • Un livre" },
        { img: "assets/vocab_sun.png", en: "Sun", phon: "/sʌn/", fr: "Le soleil", sub: "The sun • Le soleil" }
      ],
      grammarRule: {
        title: "Règle de Grammaire : This is...",
        text: "Pour désigner un objet ou une personne qui est tout près de toi, utilise : <strong>\"This is...\"</strong> !",
        exampleEn: "This is an apple.",
        exampleFr: "Ceci est une pomme.",
        board: "🍎 → \"This is an apple.\""
      },
      grammarBuilder: {
        promptFr: "Ceci est un garçon",
        img: "assets/vocab_boy.png",
        bank: ["boy", "is", "This", "cat", "a"],
        answer: "This is a boy",
        hint: "Commence par 'This' (Ceci) suivi de 'is' (est)."
      },
      speaking: [
        "Hello, my name is Lina.",
        "This is an apple.",
        "This is a boy.",
        "I have a blue book.",
        "Good morning friend!"
      ]
    },
    "1.2": {
      vocab: [
        { emoji: "👋", en: "Hello", phon: "/həˈləʊ/", fr: "Bonjour", sub: "Bonjour • Pour saluer un ami" },
        { emoji: "🌅", en: "Good morning", phon: "/ɡʊd ˈmɔː.nɪŋ/", fr: "Bonjour (matin)", sub: "Bonjour • Le matin" },
        { emoji: "😊", en: "How are you?", phon: "/haʊ ɑː juː/", fr: "Comment vas-tu ?", sub: "Comment vas-tu ?" },
        { emoji: "🙏", en: "Thank you", phon: "/θæŋk juː/", fr: "Merci", sub: "Merci • Mot de politesse" },
        { emoji: "🚪", en: "Goodbye", phon: "/ɡʊdˈbaɪ/", fr: "Au revoir", sub: "Au revoir • Quand on part" }
      ],
      grammarRule: {
        title: "Règle de Grammaire : Saluer et répondre",
        text: "Quand un ami te demande <strong>\"How are you?\"</strong>, réponds avec le sourire : <strong>\"I am fine, thank you!\"</strong>",
        exampleEn: "I am fine, thank you!",
        exampleFr: "Je vais bien, merci !",
        board: "👋 How are you? → \"I am fine!\""
      },
      grammarBuilder: {
        promptFr: "Comment vas-tu ?",
        emoji: "👋",
        bank: ["you?", "are", "How", "hello"],
        answer: "How are you?",
        hint: "Le mot interrogatif 'How' se place en premier."
      },
      speaking: [
        "Hello! Good morning.",
        "How are you today?",
        "I am fine, thank you!",
        "Nice to meet you.",
        "Goodbye, see you soon!"
      ]
    },
    "1.3": {
      vocab: [
        { emoji: "🔴", en: "Red", phon: "/red/", fr: "Rouge", sub: "Rouge • Comme une pomme" },
        { emoji: "🔵", en: "Blue", phon: "/bluː/", fr: "Bleu", sub: "Bleu • Comme le ciel" },
        { emoji: "🟡", en: "Yellow", phon: "/ˈjel.əʊ/", fr: "Jaune", sub: "Jaune • Comme le soleil" },
        { emoji: "🟢", en: "Green", phon: "/ɡriːn/", fr: "Vert", sub: "Vert • Comme l'herbe" },
        { emoji: "⭕", en: "Circle", phon: "/ˈsɜː.kəl/", fr: "Un cercle", sub: "Un cercle • Forme ronde" }
      ],
      grammarRule: {
        title: "Règle de Grammaire : La couleur avant le nom",
        text: "En anglais, la couleur se place <strong>avant</strong> le nom de l'objet : <strong>a red apple</strong> (une pomme rouge).",
        exampleEn: "The sun is yellow.",
        exampleFr: "Le soleil est jaune.",
        board: "☀️ → \"The sun is yellow.\""
      },
      grammarBuilder: {
        promptFr: "Le soleil est jaune",
        img: "assets/vocab_sun.png",
        bank: ["yellow", "is", "sun", "The", "blue"],
        answer: "The sun is yellow",
        hint: "Commence par 'The sun' (Le soleil)."
      },
      speaking: [
        "The sun is yellow.",
        "The sky is blue.",
        "I have a red apple.",
        "The grass is green.",
        "It is a big circle."
      ]
    },
    "2.1": {
      vocab: [
        { emoji: "🎒", en: "Schoolbag", phon: "/ˈskuːl.bæɡ/", fr: "Un cartable", sub: "Un cartable" },
        { emoji: "✏️", en: "Pencil", phon: "/ˈpen.səl/", fr: "Un crayon", sub: "Un crayon" },
        { emoji: "🖊️", en: "Pen", phon: "/pen/", fr: "Un stylo", sub: "Un stylo" },
        { emoji: "📏", en: "Ruler", phon: "/ˈruː.lər/", fr: "Une règle", sub: "Une règle" },
        { img: "assets/vocab_book.png", en: "Book", phon: "/bʊk/", fr: "Un livre", sub: "Un livre" }
      ],
      grammarRule: {
        title: "Règle de Grammaire : I have a...",
        text: "Pour dire ce que tu as dans ton cartable, utilise <strong>\"I have a...\"</strong> (J'ai un/une...).",
        exampleEn: "I have a blue pen.",
        exampleFr: "J'ai un stylo bleu.",
        board: "🖊️ → \"I have a blue pen.\""
      },
      grammarBuilder: {
        promptFr: "J'ai un livre",
        img: "assets/vocab_book.png",
        bank: ["book", "have", "I", "a", "pen"],
        answer: "I have a book",
        hint: "'I' (Je) + 'have' (ai) + 'a' (un) + 'book'."
      },
      speaking: [
        "I have a red schoolbag.",
        "This is my yellow pencil.",
        "I have a blue pen.",
        "My book is on the desk.",
        "I like my school!"
      ]
    },
    "2.2": {
      vocab: [
        { emoji: "🧍", en: "Stand up", phon: "/stænd ʌp/", fr: "Lève-toi", sub: "Lève-toi" },
        { emoji: "🪑", en: "Sit down", phon: "/sɪt daʊn/", fr: "Assieds-toi", sub: "Assieds-toi" },
        { emoji: "👂", en: "Listen", phon: "/ˈlɪs.ən/", fr: "Écoute", sub: "Écoute" },
        { emoji: "📖", en: "Open your book", phon: "/ˈəʊ.pən jɔː bʊk/", fr: "Ouvre ton livre", sub: "Ouvre ton livre" },
        { emoji: "✋", en: "Raise your hand", phon: "/reɪz jɔː hænd/", fr: "Lève la main", sub: "Lève la main" }
      ],
      grammarRule: {
        title: "Règle de Grammaire : Les consignes en classe",
        text: "En anglais, pour donner une consigne polie en classe, on utilise le verbe directement : <strong>Listen!</strong> / <strong>Open your book!</strong>",
        exampleEn: "Please, open your book.",
        exampleFr: "S'il te plaît, ouvre ton livre.",
        board: "📖 → \"Open your book!\""
      },
      grammarBuilder: {
        promptFr: "Ouvre ton livre",
        img: "assets/vocab_book.png",
        bank: ["book", "your", "Open", "pen"],
        answer: "Open your book",
        hint: "Commence par le verbe 'Open' (Ouvre)."
      },
      speaking: [
        "Stand up, please!",
        "Sit down on your chair.",
        "Listen to the teacher.",
        "Open your English book.",
        "Raise your hand to speak."
      ]
    },
    "2.3": {
      vocab: [
        { emoji: "📅", en: "Monday", phon: "/ˈmʌn.deɪ/", fr: "Lundi", sub: "Lundi" },
        { emoji: "📅", en: "Tuesday", phon: "/ˈtjuːz.deɪ/", fr: "Mardi", sub: "Mardi" },
        { emoji: "📅", en: "Wednesday", phon: "/ˈwenz.deɪ/", fr: "Mercredi", sub: "Mercredi" },
        { emoji: "📅", en: "Friday", phon: "/ˈfraɪ.deɪ/", fr: "Vendredi", sub: "Vendredi" },
        { emoji: "🌞", en: "Sunday", phon: "/ˈsʌn.deɪ/", fr: "Dimanche", sub: "Dimanche" }
      ],
      grammarRule: {
        title: "Règle de Grammaire : Les jours de la semaine",
        text: "En anglais, les jours de la semaine commencent toujours par une <strong>majuscule</strong> (Monday, Friday, Sunday).",
        exampleEn: "Today is Monday.",
        exampleFr: "Aujourd'hui c'est lundi.",
        board: "📅 → \"Today is Monday.\""
      },
      grammarBuilder: {
        promptFr: "Aujourd'hui c'est lundi",
        emoji: "📅",
        bank: ["Monday", "is", "Today", "Sunday"],
        answer: "Today is Monday",
        hint: "Commence par 'Today' (Aujourd'hui)."
      },
      speaking: [
        "Today is Monday.",
        "Tomorrow is Tuesday.",
        "I go to school on Wednesday.",
        "I love Friday!",
        "Sunday is a sunny day."
      ]
    },
    "3.1": {
      vocab: [
        { emoji: "👩", en: "Mother", phon: "/ˈmʌð.ər/", fr: "Maman", sub: "Maman / La mère" },
        { emoji: "👨", en: "Father", phon: "/ˈfɑː.ðər/", fr: "Papa", sub: "Papa / Le père" },
        { emoji: "👧", en: "Sister", phon: "/ˈsɪs.tər/", fr: "La sœur", sub: "La sœur" },
        { img: "assets/vocab_boy.png", en: "Brother", phon: "/ˈbrʌð.ər/", fr: "Le frère", sub: "Le frère" },
        { emoji: "👵", en: "Grandma", phon: "/ˈɡræn.mɑː/", fr: "Grand-mère", sub: "Grand-mère" }
      ],
      grammarRule: {
        title: "Règle de Grammaire : She is / He is",
        text: "Pour présenter une fille ou une femme, utilise <strong>She is</strong>. Pour un garçon ou un homme, utilise <strong>He is</strong>.",
        exampleEn: "She is my mother.",
        exampleFr: "Elle est ma mère.",
        board: "👩 → \"She is my mother.\""
      },
      grammarBuilder: {
        promptFr: "Il est mon frère",
        img: "assets/vocab_boy.png",
        bank: ["brother", "my", "is", "He", "She"],
        answer: "He is my brother",
        hint: "Pour un garçon, on commence par 'He'."
      },
      speaking: [
        "I love my family!",
        "She is my mother.",
        "He is my father.",
        "My brother is eight years old.",
        "My sister is very kind."
      ]
    },
    "3.2": {
      vocab: [
        { img: "assets/vocab_cat.png", en: "Cat", phon: "/kæt/", fr: "Un chat", sub: "Un chat" },
        { img: "assets/vocab_dog.png", en: "Dog", phon: "/dɒɡ/", fr: "Un chien", sub: "Un chien" },
        { emoji: "🐄", en: "Cow", phon: "/kaʊ/", fr: "Une vache", sub: "Une vache" },
        { emoji: "🐑", en: "Sheep", phon: "/ʃiːp/", fr: "Un mouton", sub: "Un mouton" },
        { emoji: "🦆", en: "Duck", phon: "/dʌk/", fr: "Un canard", sub: "Un canard" }
      ],
      grammarRule: {
        title: "Règle de Grammaire : It is a...",
        text: "Pour parler d'un animal en anglais, on utilise le pronom <strong>\"It is a...\"</strong> : <strong>It is a cat.</strong>",
        exampleEn: "It is a small cat.",
        exampleFr: "C'est un petit chat.",
        board: "🐱 → \"It is a cat.\""
      },
      grammarBuilder: {
        promptFr: "C'est un chien",
        img: "assets/vocab_dog.png",
        bank: ["dog", "a", "is", "It", "cat"],
        answer: "It is a dog",
        hint: "Commence par 'It' suivi de 'is'."
      },
      speaking: [
        "It is a cute cat.",
        "I have a brown dog.",
        "The cow is on the farm.",
        "The yellow duck can swim.",
        "I love farm animals!"
      ]
    },
    "3.3": {
      vocab: [
        { img: "assets/vocab_apple.png", en: "Apple", phon: "/ˈæp.əl/", fr: "Une pomme", sub: "Une pomme" },
        { emoji: "🍌", en: "Banana", phon: "/bəˈnɑː.nə/", fr: "Une banane", sub: "Une banane" },
        { emoji: "🥛", en: "Milk", phon: "/mɪlk/", fr: "Du lait", sub: "Du lait" },
        { emoji: "👍", en: "I like", phon: "/aɪ laɪk/", fr: "J'aime", sub: "J'aime" },
        { emoji: "👎", en: "I don't like", phon: "/aɪ dəʊnt laɪk/", fr: "Je n'aime pas", sub: "Je n'aime pas" }
      ],
      grammarRule: {
        title: "Règle de Grammaire : I like / I don't like",
        text: "Pour dire ce que tu aimes, dis <strong>\"I like...\"</strong>. Pour dire ce que tu n'aimes pas, dis <strong>\"I don't like...\"</strong>.",
        exampleEn: "I like red apples!",
        exampleFr: "J'aime les pommes rouges !",
        board: "🍎👍 → \"I like apples!\""
      },
      grammarBuilder: {
        promptFr: "J'aime les pommes",
        img: "assets/vocab_apple.png",
        bank: ["apples", "like", "I", "bananas"],
        answer: "I like apples",
        hint: "'I' + 'like' + 'apples'."
      },
      speaking: [
        "I like red apples.",
        "I like yellow bananas.",
        "I drink milk every morning.",
        "I have a green apple.",
        "English is fun!"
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
      streak_consecutive: "7 Jours consécutifs",
      leaves_label: "Feuilles",
      balls_label: "Ballons",
      profile_label: "Profil",
      level_subtitle: "NIVEAU 1 : DÉBUTANT",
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
      label_lang: "Langue d'interface (FR / AR RTL / EN)",
      label_universe: "Univers & Récompenses",
      label_avatar: "Avatar personnalisé",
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
      streak_consecutive: "7 أيام متتالية",
      leaves_label: "أوراق",
      balls_label: "كرات",
      profile_label: "الملف",
      level_subtitle: "المستوى 1 : مبتدئ",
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
      streak_consecutive: "7 Consecutive Days",
      leaves_label: "Leaves",
      balls_label: "Balls",
      profile_label: "Profile",
      level_subtitle: "LEVEL 1: BEGINNER",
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
      btn_save: "Save"
    }
  };

  const state = {
    lang: "fr",
    currentUser: JSON.parse(localStorage.getItem("funglish_user") || "null"),
    pendingEmail: "",
    resetEmail: "",
    selectedProfileGender: "",
    studentName: "Lina",
    studentAge: 8,
    gender: "girl",
    streakDays: 7,
    xp: 120,
    rewards: 4,
    avatar: AVATARS[0],
    activeLevelNum: 1,
    activeChapterNum: 1,
    activeLesson: CHAPTERS_DATA[0].lessons[0],
    unlockedLessons: new Set(["1.1", "2.1", "3.1"]),
    completedLessons: new Set(JSON.parse(localStorage.getItem("funglish_completed") || "[]")),
    skill: "vocabulary",
    slideIdx: 1,
    mistakeSlides: [],
    usedHint: false,
    listenedWords: new Set(),
    slideAnswered: false,
    mediaRecorder: null,
    audioChunks: []
  };

  let verifyPollTimer = null;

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
    document.querySelectorAll(".skill-pill, .skills-bar, .skills-tabs, #skills-bar, #skill-tabs").forEach((el) => {
      el.style.display = "none";
    });
    const counterEl = document.getElementById("slide-counter-label");
    if (counterEl) {
      counterEl.textContent = "Vocabulaire";
    }
  }

  function getChapterBackground(chapterNumber, levelNumber = state.activeLevelNum) {
    const levelMap = CHAPTER_BACKGROUNDS_BY_LEVEL[levelNumber] || CHAPTER_BACKGROUNDS_BY_LEVEL[1];
    return levelMap[chapterNumber] || levelMap[1];
  }

  function persistLessonProgress() {
    localStorage.setItem("funglish_unlocked", JSON.stringify([...state.unlockedLessons]));
    localStorage.setItem("funglish_completed", JSON.stringify([...state.completedLessons]));
  }

  function speak(text) {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "en-US";
      utter.rate = 0.92;
      window.speechSynthesis.speak(utter);
    }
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
          <div class="palace-modal-tag">Niveau ${levelNumber} • Chapitre ${chapterNumber}</div>
          <h3>${cfg.badge} — ${cfg.title}</h3>
        </div>
        <button type="button" class="close-btn" id="close-palace-challenge" aria-label="Fermer">✕</button>
      </div>
      <p class="palace-question">${cfg.question}</p>
      <div id="palace-options-box" class="palace-options"></div>
      <div id="palace-feedback-box" class="hidden"></div>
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
    const letters = ["A", "B", "C"];

    cfg.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mcq-option-row";
      btn.innerHTML = `
        <span class="mcq-option-left">
          <span class="letter-circle">${letters[idx]}</span>
          <span>${opt}</span>
        </span>
      `;
      btn.addEventListener("click", () => {
        optionsBox.querySelectorAll("button").forEach((b) => {
          b.disabled = true;
        });
        feedbackBox.classList.remove("hidden");
        if (opt === cfg.answer) {
          btn.classList.add("ok");
          state.xp += cfg.xp;
          state.rewards += 1;
          updateHud();
          saveProgressToServer();
          feedbackBox.className = "feedback-banner";
          feedbackBox.textContent = `Bravo ! +${cfg.xp} XP gagnés dans ${cfg.title} !`;
        } else {
          btn.classList.add("wrong");
          feedbackBox.className = "feedback-banner error";
          feedbackBox.textContent = `Bonne réponse : ${cfg.answer}`;
        }
      });
      optionsBox.appendChild(btn);
    });
  }

  function updateHud() {
    const dict = I18N[state.lang];
    document.getElementById("hud-streak-text").textContent = `${state.streakDays} ${dict.days_suffix}`;
    document.getElementById("hud-xp").textContent = `${state.xp} XP`;
    const unitLabel = state.gender === "boy" ? dict.balls_label : dict.leaves_label;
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
    if (screenId === "screen-lesson") {
      hideUnwantedLessonBars();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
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
      ch.unlocked = true;
      state.unlockedLessons.add(`${ch.number}.1`);
    });

    container.innerHTML = CHAPTERS_DATA.map((ch) => {
      const badgeHtml = `<span class="badge-status open">${dict.status_open}</span>`;
      const rightInfoHtml = `<span class="commencer-cta">${dict.cta_start}</span>`;

      return `
        <article class="chapter-card is-open" data-chap-num="${ch.number}">
          <div class="card-illustration-zone">
            ${CHAPTER_ILLUSTRATIONS[ch.artKey]}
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
    }).join("");

    container.querySelectorAll(".chapter-card.is-open").forEach((card) => {
      card.addEventListener("click", () => {
        const num = Number(card.dataset.chapNum);
        openChapterCity(num, state.activeLevelNum);
      });
    });
  }

  function openChapterCity(chapterNumber, levelNumber = state.activeLevelNum) {
    state.activeLevelNum = levelNumber;
    state.activeChapterNum = chapterNumber;
    const chapter = CHAPTERS_DATA.find((c) => c.number === chapterNumber) || CHAPTERS_DATA[0];
    const bgSrc = getChapterBackground(chapter.number, levelNumber);
    chapter.cityBg = bgSrc;

    const levelLabels = {
      1: "NIVEAU 1 : DÉBUTANT",
      2: "NIVEAU 2 : INTERMÉDIAIRE",
      3: "NIVEAU 3 : AVANCÉ"
    };

    document.getElementById("city-level-subtitle").textContent =
      `${levelLabels[levelNumber] || levelLabels[1]} • CHAPITRE ${chapter.number}`;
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
      const prevLessonDone = idx === 0 || state.completedLessons.has(chapter.lessons[idx - 1].id);
      const isUnlocked = idx === 0 ? true : (state.unlockedLessons.has(lesson.id) && prevLessonDone);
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
          <span>Bloqué 🔒</span>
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
          mode: "normal",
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

  function renderSlide() {
    hideUnwantedLessonBars();
    const lessonId = state.activeLesson ? state.activeLesson.id : "1.1";
    const pack = LESSON_CONTENT[lessonId] || LESSON_CONTENT["1.1"];
    const chapterObj = CHAPTERS_DATA.find((c) => c.number === state.activeChapterNum) || CHAPTERS_DATA[0];
    const levelNames = {
      1: "NIVEAU 1 : DÉBUTANT",
      2: "NIVEAU 2 : INTERMÉDIAIRE",
      3: "NIVEAU 3 : AVANCÉ"
    };
    const breadcrumbText = `${levelNames[state.activeLevelNum] || levelNames[1]} \u00a0›\u00a0 CHAPITRE ${chapterObj.number} : ${chapterObj.title.toUpperCase()} \u00a0›\u00a0 LEÇON ${lessonId}`;

    document.getElementById("slide-counter-label").textContent = "Vocabulaire";

    document.getElementById("slide-dots-row").innerHTML = [1, 2, 3, 4, 5]
      .map((n) => `<span class="s-dot ${n <= state.slideIdx ? "on" : ""}"></span>`)
      .join("");

    const stage = document.getElementById("slide-stage-card");
    const fb = document.getElementById("slide-feedback");
    const hintBox = document.getElementById("ai-hint-box");
    const hintContent = document.getElementById("ai-hint-content");

    state.usedHint = false;
    state.slideAnswered = false;
    fb.classList.add("hidden");
    hintBox.classList.add("hidden");
    hintContent.classList.add("hidden");

    const defaultNextLabel =
      state.mistakeSlides.length > 0 && state.slideIdx >= 5
        ? "Revoir mes erreurs 🔁"
        : "Suivant →";

    if (state.skill === "vocabulary") {
      if (state.slideIdx === 1) {
        state.listenedWords = new Set();
        const totalWords = pack.vocab.length;

        const refreshListenProgress = () => {
          const heardCount = state.listenedWords.size;
          const allHeard = heardCount >= totalWords;
          const statusEl = document.getElementById("vocab-listen-status");
          if (statusEl) {
            statusEl.textContent = allHeard
              ? `✅ Tous les mots écoutés (${heardCount}/${totalWords})`
              : `🔊 Écoute chaque mot (${heardCount}/${totalWords})`;
          }
          setNextButtonState(allHeard, defaultNextLabel);
        };

        stage.innerHTML = `
          <div style="text-align:left;padding:2px 4px 10px;">
            <div style="font-size:0.74rem;font-weight:800;letter-spacing:0.04em;color:#64748b;margin-bottom:4px;">
              ${breadcrumbText}
            </div>
            <h2 style="margin:0 0 8px;font-size:1.45rem;font-weight:900;color:#0f172a;">
              Mes Mots de Vocabulaire
            </h2>
            <div id="vocab-listen-status" style="background:#eff6ff;color:#1d4ed8;padding:8px 12px;border-radius:10px;font-size:0.84rem;font-weight:800;">
              🔊 Écoute chaque mot (0/${totalWords})
            </div>
          </div>
          <div class="vocab-list-cards" style="gap:10px;">
            ${pack.vocab
              .map((w) => {
                const frTranslation = w.fr || (w.sub && w.sub.includes("•") ? w.sub.split("•")[1].trim() : w.sub || "");
                return `
                <div class="vocab-row-card" data-word="${w.en}" style="display:flex;align-items:center;gap:14px;padding:12px 18px;border-radius:14px;border:1.5px solid #e2e8f0;background:#ffffff;cursor:pointer;">
                  ${
                    w.img
                      ? `<img src="${w.img}" alt="${w.en}" class="vocab-row-img" style="width:44px;height:44px;object-fit:contain;border-radius:10px;flex-shrink:0;" />`
                      : `<div class="vocab-row-emoji" style="width:44px;height:44px;display:flex;align-items:center;justify-content:center;font-size:1.85rem;flex-shrink:0;">${w.emoji || "📘"}</div>`
                  }
                  <div style="min-width:110px;font-size:1.12rem;font-weight:900;color:#0f172a;">
                    ${w.en}
                  </div>
                  <button type="button" class="vocab-audio-icon-btn" data-audio-word="${w.en}" aria-label="Écouter ${w.en}" style="width:36px;height:36px;border-radius:10px;border:none;background:#2563eb;color:#ffffff;display:inline-flex;align-items:center;justify-content:center;font-size:1rem;cursor:pointer;flex-shrink:0;">
                    🔊
                  </button>
                  <div style="font-size:1rem;font-weight:600;color:#334155;">
                    ${frTranslation}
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
      } else {
        setNextButtonState(false, defaultNextLabel);

        const items = pack.vocab;
        const targetItem = items[(state.slideIdx - 2) % items.length];
        const distractors = items.filter((it) => it.en !== targetItem.en).slice(0, 2);
        const options = [targetItem, ...distractors].sort((a, b) => a.en.localeCompare(b.en));
        const letters = ["A", "B", "C"];

        hintBox.classList.remove("hidden");
        document.getElementById("btn-ai-hint").onclick = () => {
          state.usedHint = true;
          const frHint = targetItem.fr || (targetItem.sub && targetItem.sub.includes("•") ? targetItem.sub.split("•")[1].trim() : targetItem.sub);
          hintContent.textContent = `💡 Indice : En français, cela signifie « ${frHint} ».`;
          hintContent.classList.remove("hidden");
        };

        stage.innerHTML = `
          <h3 style="text-align:center">Associe l'image au bon mot !</h3>
          ${
            targetItem.img
              ? `<img src="${targetItem.img}" alt="Illustration" class="mcq-hero-img" />`
              : `<div class="mcq-hero-emoji">${targetItem.emoji || "🌟"}</div>`
          }
          ${options
            .map(
              (o, i) => `
              <button type="button" class="mcq-option-row" data-word="${o.en}">
                <span class="mcq-option-left">
                  <span class="letter-circle">${letters[i]}</span>
                  ${
                    o.img
                      ? `<img src="${o.img}" alt="${o.en}" class="mini-opt-thumb" />`
                      : `<span>${o.emoji || "📘"}</span>`
                  }
                  <span>${o.en}</span>
                </span>
                <span>🔊</span>
              </button>`
            )
            .join("")}
        `;

        stage.querySelectorAll(".mcq-option-row").forEach((btn) => {
          btn.addEventListener("click", async () => {
            const chosen = btn.dataset.word;
            speak(chosen);
            stage.querySelectorAll(".mcq-option-row").forEach((b) => (b.disabled = true));
            state.slideAnswered = true;
            setNextButtonState(true, defaultNextLabel);

            if (chosen === targetItem.en) {
              btn.classList.add("ok");
              state.xp += 10;
              updateHud();
              saveProgressToServer();
              renderFeedback(fb, true, `✅ Bravo, ${state.studentName} ! +10 XP`);
            } else {
              btn.classList.add("wrong");
              if (!state.mistakeSlides.includes(state.slideIdx)) {
                state.mistakeSlides.push(state.slideIdx);
              }
              renderFeedback(fb, false, "❌ Ce n'est pas le bon mot ! Le coach IA t'explique...");
              const aiRes = await evaluateAnswerWithAI(
                "Associer l'image au bon mot anglais",
                chosen,
                targetItem.en,
                `La bonne réponse est « ${targetItem.en} » (${targetItem.fr || targetItem.sub}).`
              );
              renderFeedback(
                fb,
                false,
                `❌ Ce n'est pas « ${chosen} » (c'est « ${targetItem.en} »). Nous le reverrons ensemble !`,
                aiRes.explanation,
                aiRes.visual_schema
              );
            }
          });
        });
      }
      return;
    }

    if (state.skill === "grammar") {
      if (state.slideIdx === 1) {
        setNextButtonState(true, "Continuer →");
        const teacherImg = state.gender === "boy" ? "assets/avatar_sami.png" : "assets/grammar_teacher_lina.png";
        stage.innerHTML = `
          <h3 style="text-align:center">${pack.grammarRule.title}</h3>
          <div class="grammar-layout">
            <img src="${teacherImg}" alt="Avatar" class="grammar-avatar-full" />
            <div>
              <div class="grammar-bubble-box">
                <p>${pack.grammarRule.text}</p>
                <p style="margin-top:8px"><strong>Exemple :</strong><br/><strong>${pack.grammarRule.exampleEn}</strong><br/><small>(${pack.grammarRule.exampleFr})</small></p>
              </div>
              <div class="chalkboard-card">${pack.grammarRule.board}</div>
              <button type="button" id="btn-listen-avatar" style="margin-top:8px;width:100%;padding:8px;border-radius:10px;border:1px solid #cbd5e1;background:#fff;font-weight:700;cursor:pointer">
                🔊 Écouter l'avatar
              </button>
            </div>
          </div>
        `;
        document.getElementById("btn-listen-avatar").addEventListener("click", () => speak(pack.grammarRule.exampleEn));
      } else {
        setNextButtonState(false, defaultNextLabel);

        const gb = pack.grammarBuilder;
        const expectedWords = gb.answer.split(" ");
        let built = [];

        hintBox.classList.remove("hidden");
        document.getElementById("btn-ai-hint").onclick = () => {
          state.usedHint = true;
          hintContent.textContent = `💡 Indice : ${gb.hint}`;
          hintContent.classList.remove("hidden");
        };

        const drawSentenceBuilder = () => {
          const visualHtml = gb.img
            ? `<img src="${gb.img}" alt="Illustration" style="width:95px;height:95px;object-fit:cover;border-radius:50%;margin:10px auto;display:block;border:2px solid #cbd5e1" />`
            : `<div style="font-size:3.5rem;text-align:center;margin:8px 0">${gb.emoji || "🧩"}</div>`;

          stage.innerHTML = `
            <h3 style="text-align:center">Construis la phrase !</h3>
            ${visualHtml}
            <p style="text-align:center;font-size:0.9rem;color:#475569">Complète pour dire <strong>"${gb.promptFr}"</strong> :</p>
            <div class="slots-row">
              ${expectedWords.map((_, pos) => `<span class="slot-box" data-pos="${pos}">${built[pos] || ""}</span>`).join("")}
            </div>
            <div class="word-bank-row">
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
                setNextButtonState(true, defaultNextLabel);
                const candidate = built.join(" ");
                if (candidate === gb.answer) {
                  state.xp += 10;
                  updateHud();
                  saveProgressToServer();
                  renderFeedback(fb, true, `✅ Bravo, ${state.studentName} ! +10 XP`);
                  speak(gb.answer);
                } else {
                  if (!state.mistakeSlides.includes(state.slideIdx)) {
                    state.mistakeSlides.push(state.slideIdx);
                  }
                  const aiRes = await evaluateAnswerWithAI(
                    `Construire la phrase anglaise pour : ${gb.promptFr}`,
                    candidate,
                    gb.answer,
                    `L'ordre exact est : « ${gb.answer} ».`
                  );
                  renderFeedback(
                    fb,
                    false,
                    `❌ Pas tout à fait ! La phrase correcte est « ${gb.answer} ».`,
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
      }
      return;
    }

    setNextButtonState(false, defaultNextLabel);

    const rawPhrase = pack.speaking[state.slideIdx - 1] || pack.speaking[0];
    const phrase = rawPhrase.replace("Lina", state.studentName || "Lina");

    stage.innerHTML = `
      <div style="text-align:center;padding:12px 0">
        <p class="level-subtitle">EXPRESSION ORALE</p>
        <h2 style="margin:14px 0;color:#1d4ed8">${phrase}</h2>
        <p style="font-size:0.86rem;color:#475569;margin-bottom:10px;">Clique sur le micro pour répondre et débloquer Suivant.</p>
        <div style="display:flex;flex-direction:column;gap:10px;align-items:center">
          <button type="button" id="btn-listen-phrase" style="background:#0ea5e9;color:#fff;border:none;border-radius:999px;padding:10px 20px;font-weight:800;cursor:pointer">🔊 Écouter la phrase</button>
          <button type="button" id="btn-mic-speak" style="background:#ef4444;color:#fff;border:none;border-radius:999px;padding:12px 22px;font-weight:800;cursor:pointer">🎤 Répéter la phrase</button>
        </div>
        <div id="speech-words-alignment" style="margin-top:12px;font-size:1.1rem"></div>
      </div>
    `;

    document.getElementById("btn-listen-phrase").addEventListener("click", () => speak(phrase));

    const micBtn = document.getElementById("btn-mic-speak");
    const alignBox = document.getElementById("speech-words-alignment");

    micBtn.addEventListener("click", async () => {
      if (state.mediaRecorder && state.mediaRecorder.state === "recording") {
        state.mediaRecorder.stop();
        micBtn.textContent = "Analyse vocale IA en cours... ⏳";
        return;
      }

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        speak(phrase);
        state.slideAnswered = true;
        setNextButtonState(true, defaultNextLabel);
        state.xp += 10;
        updateHud();
        saveProgressToServer();
        renderFeedback(fb, true, `✅ Bravo, ${state.studentName} ! +10 XP`);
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
          setNextButtonState(true, defaultNextLabel);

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
              state.xp += aiData.score_delta || 10;
              updateHud();
              saveProgressToServer();
              renderFeedback(fb, true, aiData.feedback, aiData.explanation);
            } else {
              renderFeedback(fb, false, aiData.feedback, aiData.explanation);
            }
          } catch {
            speak(phrase);
            state.xp += 10;
            updateHud();
            renderFeedback(fb, true, `✅ Bravo, ${state.studentName} ! +10 XP`);
          } finally {
            micBtn.textContent = "🎤 Répéter la phrase";
          }
        };

        recorder.start();
        micBtn.textContent = "⏹️ Parle maintenant... (Clique pour valider)";
      } catch {
        speak(phrase);
        state.slideAnswered = true;
        setNextButtonState(true, defaultNextLabel);
        renderFeedback(fb, true, `✅ Bravo, ${state.studentName} ! +10 XP`);
      }
    });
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
    state.streakDays = user.streak_days || 1;
    state.rewards = typeof user.rewards === "number" ? user.rewards : 0;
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
    state.lang = lang;
    const dict = I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = dict.dir;
    document.getElementById("public-lang-select").value = lang;
    document.getElementById("field-lang").value = lang;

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
  }

  document.getElementById("btn-exit-dashboard").addEventListener("click", () => openPublicPage("home"));
  document.getElementById("btn-back-chapters").addEventListener("click", () => showScreen("screen-chapters"));
  document.getElementById("btn-back-city").addEventListener("click", () => openChapterCity(state.activeChapterNum, state.activeLevelNum));
  document.getElementById("btn-back-intro").addEventListener("click", () => showScreen("screen-intro"));
  document.getElementById("btn-audio-hint").addEventListener("click", () => {
    if (state.activeLesson) speak(state.activeLesson.title.replace(/^\d+\.\d+\s*/, ""));
  });

  document.getElementById("btn-start-slides").addEventListener("click", () => {
    state.skill = "vocabulary";
    state.slideIdx = 1;
    state.mistakeSlides = [];
    renderSlide();
    showScreen("screen-lesson");
  });

  document.querySelectorAll(".skill-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      state.skill = pill.dataset.skill;
      state.slideIdx = 1;
      state.mistakeSlides = [];
      renderSlide();
    });
  });

  document.getElementById("btn-next-slide").addEventListener("click", () => {
    const nextBtn = document.getElementById("btn-next-slide");
    if (nextBtn && nextBtn.disabled) return;

    if (state.slideIdx < 5) {
      state.slideIdx++;
      renderSlide();
    } else if (state.mistakeSlides.length > 0) {
      state.slideIdx = state.mistakeSlides.shift();
      renderSlide();
    } else if (state.skill === "vocabulary") {
      state.skill = "grammar";
      state.slideIdx = 1;
      renderSlide();
    } else if (state.skill === "grammar") {
      state.skill = "speaking";
      state.slideIdx = 1;
      renderSlide();
    } else {
      const currentChapter = CHAPTERS_DATA.find((c) => c.number === state.activeChapterNum) || CHAPTERS_DATA[0];
      const currentLesson = state.activeLesson || currentChapter.lessons[0];
      state.completedLessons.add(currentLesson.id);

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

      state.xp += 20;
      state.rewards += 2;
      persistLessonProgress();
      updateHud();
      saveProgressToServer();
      renderChapters();
      openChapterCity(state.activeChapterNum, state.activeLevelNum);
    }
  });

  document.getElementById("btn-streak").addEventListener("click", () => {
    document.getElementById("streak-days-dots").classList.toggle("hidden");
  });

  document.getElementById("btn-profile").addEventListener("click", () => {
    document.getElementById("field-name").value = state.studentName;
    const picker = document.getElementById("avatar-choices");
    picker.innerHTML = AVATARS.map(
      (av) => `
      <button type="button" class="avatar-option ${av.id === state.avatar.id ? "selected" : ""}" data-av-id="${av.id}">
        <div style="width:48px;height:48px;margin:0 auto 4px;">${av.img}</div>
        <div style="font-size:0.78rem;font-weight:700">${av.name}</div>
      </button>`
    ).join("");

    picker.querySelectorAll(".avatar-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        picker.querySelectorAll(".avatar-option").forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
        state.avatar = AVATARS.find((a) => a.id === btn.dataset.avId);
      });
    });

    document.getElementById("profile-modal").classList.remove("hidden");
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
    });
  });

  document.getElementById("profile-form").addEventListener("submit", (e) => {
    e.preventDefault();
    state.studentName = document.getElementById("field-name").value.trim() || "Lina";
    const chosenLang = document.getElementById("field-lang").value;
    document.getElementById("profile-modal").classList.add("hidden");
    applyLanguage(chosenLang);
  });

  const urlParams = new URLSearchParams(window.location.search);
  const verifiedEmail = urlParams.get("verified_email");

  if (state.currentUser) {
    hydrateUserSession(state.currentUser);
  }
  updateHeaderAuthButtons();
  updateHud();
  renderChapters();
  hideUnwantedLessonBars();

  if (verifiedEmail) {
    state.pendingEmail = verifiedEmail;
    window.history.replaceState({}, document.title, window.location.pathname);
    openPublicPage("profil-eleve");
  }
})();