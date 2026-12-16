(function () {
  const API_BASE = ["5500", "9000"].includes(window.location.port)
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

  const CHAPTER_BANNER_IMAGES = {
    "2-1": "assets/chapter_4_banner.png", "2-2": "assets/chapter_5_banner.png", "2-3": "assets/chapter_6_banner.png",
    "3-1": "assets/chapter_7_banner.png", "3-2": "assets/chapter_8_banner.png", "3-3": "assets/chapter_9_banner.png"
  };

  const CHAPTER_BACKGROUNDS_BY_LEVEL = {1: ['assets/lvl1_ch1.jpg', 'assets/lvl1_ch2.jpg', 'assets/lvl1_ch3.jpg'], 2: ['assets/lvl2_ch1.jpg', 'assets/lvl2_ch2.jpg', 'assets/lvl2_ch3.jpg'], 3: ['assets/lvl3_ch1.jpg', 'assets/lvl3_ch2.jpg', 'assets/lvl3_ch3.jpg']};

  const PALACE_CHALLENGES_BY_LEVEL = {
    1: {
      badge: "Palais Défi 👑",
      title_fr: "Le Palais des Mots Magiques",
      title_ar: "قصر الكلمات السحرية",
      question_fr: "Comment dit-on « Bonjour » en anglais ?",
      question_ar: "كيف نقول « مرحباً » بالإنجليزية؟",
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
      title_fr: "Le Palais du Quotidien",
      title_ar: "قصر الحياة اليومية",
      question_fr: "Comment dit-on « Il est huit heures » en anglais ?",
      question_ar: "كيف نقول « الساعة الثامنة » بالإنجليزية؟",
      options: [
        { en: "It is eight o'clock.", fr: "Il est huit heures.", ar: "الساعة الثامنة تماماً." },
        { en: "It is blue pen.", fr: "C'est un stylo bleu.", ar: "هذا قلم أزرق." },
        { en: "Goodbye Monday.", fr: "Au revoir lundi.", ar: "إلى اللقاء يا إثنين." }
      ],
      answer: "It is eight o'clock.",
      xp: 35
    },
    3: {
      badge: "Palais Défi 👑",
      title_fr: "Le Palais des Grands Explorateurs",
      title_ar: "قصر المستكشفين الكبار",
      question_fr: "Complète : « Yesterday, we ___ by plane. »",
      question_ar: "أكمل الجملة: « Yesterday, we ___ by plane. »",
      options: [
        { en: "traveled", fr: "avons voyagé", ar: "سافرنا" },
        { en: "traveling", fr: "voyageant", ar: "مسافرون" },
        { en: "apples", fr: "pommes", ar: "تفاح" }
      ],
      answer: "traveled",
      xp: 50
    }
  };

  // === PROGRAMME COMPLET DES 3 NIVEAUX (9 CHAPITRES / 27 LEÇONS) ===
  const CURRICULUM_BY_LEVEL = {
    1: [
      {
        number: 1,
        level: 1,
        title: "Greetings, Numbers & Colors",
        artKey: "ch1",
        lessons: [
          {
            id: "1.1",
            order: 1,
            title: "1.1 Alphabet & Numbers (1 to 10)",
            fullTitle: "Lesson 1.1: Alphabet & Numbers (1 to 10)",
            desc_fr: "Apprends les lettres de l'alphabet (A, B, C...) et les nombres de 1 à 10 (One to Ten) en anglais !",
            desc_ar: "تعلّم حروف الأبجدية الإنجليزية والأرقام من 1 إلى 10!",
            houseImg: "assets/lessons/lesson_1_1.svg",
            fallbackImg: "assets/lesson_1_1.png",
            activePos: "bottom: 18px; right: 16px;",
            lockedPos: "bottom: 18px; right: 16px;",
            pointClass: "point-right",
            avatarPos: "left: 72%; top: 72%;"
          },
          {
            id: "1.2",
            order: 2,
            title: "1.2 Hello & Goodbye",
            fullTitle: "Lesson 1.2: Hello & Goodbye",
            desc_fr: "Apprends à saluer tes amis le matin, demander comment ça va et dire au revoir en anglais !",
            desc_ar: "تعلّم كيف تُحيّي أصدقاءك في الصباح وتقول وداعاً بالإنجليزية!",
            houseImg: "assets/lessons/lesson_1_2.svg",
            fallbackImg: "assets/ch1_banner.png",
            activePos: "bottom: 175px; left: 16px;",
            lockedPos: "bottom: 175px; left: 16px;",
            pointClass: "point-left",
            avatarPos: "left: 28%; top: 78%;"
          },
          {
            id: "1.3",
            order: 3,
            title: "1.3 Colors & Shapes",
            fullTitle: "Lesson 1.3: Colors & Shapes",
            desc_fr: "Découvre les couleurs (Red, Blue, Yellow, Green) et les formes géométriques (Circle, Square, Triangle, Star) !",
            desc_ar: "اكتشف الألوان والأشكال الهندسية بالإنجليزية!",
            houseImg: "assets/lessons/lesson_1_3.svg",
            fallbackImg: "assets/vocab_sun.png",
            activePos: "top: 48px; right: 16px;",
            lockedPos: "top: 48px; right: 16px;",
            pointClass: "point-right",
            avatarPos: "left: 67%; top: 44%;"
          }
        ]
      },
      {
        number: 2,
        level: 1,
        title: "School & Classroom",
        artKey: "ch2",
        lessons: [
          {
            id: "2.1",
            order: 1,
            title: "2.1 School Things",
            fullTitle: "Lesson 2.1: School Things",
            desc_fr: "Découvre les fournitures scolaires : schoolbag, pen, pencil, ruler, eraser et book !",
            desc_ar: "تعلّم أسماء الأدوات المدرسية في الحقيبة!",
            houseImg: "assets/lessons/lesson_2_1.svg",
            fallbackImg: "assets/vocab_book.png",
            activePos: "bottom: 18px; right: 16px;",
            lockedPos: "bottom: 18px; right: 16px;",
            pointClass: "point-right",
            avatarPos: "left: 72%; top: 72%;"
          },
          {
            id: "2.2",
            order: 2,
            title: "2.2 Classroom Actions",
            fullTitle: "Lesson 2.2: Classroom Actions",
            desc_fr: "Comprends les consignes de la classe : stand up, sit down, listen, read et raise your hand !",
            desc_ar: "تعلّم أوامر وأفعال القسم بالإنجليزية!",
            houseImg: "assets/lessons/lesson_2_2.svg",
            fallbackImg: "assets/ch2_banner.png",
            activePos: "bottom: 175px; left: 16px;",
            lockedPos: "bottom: 175px; left: 16px;",
            pointClass: "point-left",
            avatarPos: "left: 28%; top: 78%;"
          },
          {
            id: "2.3",
            order: 3,
            title: "2.3 Days of the Week",
            fullTitle: "Lesson 2.3: Days of the Week",
            desc_fr: "Retiens tous les jours de la semaine de Monday à Sunday en anglais !",
            desc_ar: "احفظ أيام الأسبوع السبعة من Monday إلى Sunday!",
            houseImg: "assets/lessons/lesson_2_3.svg",
            fallbackImg: "assets/ch2_banner.png",
            activePos: "top: 48px; right: 16px;",
            lockedPos: "top: 48px; right: 16px;",
            pointClass: "point-right",
            avatarPos: "left: 67%; top: 44%;"
          }
        ]
      },
      {
        number: 3,
        level: 1,
        title: "Family & Animals",
        artKey: "ch3",
        lessons: [
          {
            id: "3.1",
            order: 1,
            title: "3.1 My Family",
            fullTitle: "Lesson 3.1: My Family",
            desc_fr: "Présente les membres de ta famille : mother, father, sister, brother, grandma et grandpa !",
            desc_ar: "قدّم أفراد عائلتك باللغة الإنجليزية!",
            houseImg: "assets/lessons/lesson_3_1.svg",
            fallbackImg: "assets/ch3_banner.png",
            activePos: "bottom: 18px; right: 16px;",
            lockedPos: "bottom: 18px; right: 16px;",
            pointClass: "point-right",
            avatarPos: "left: 72%; top: 72%;"
          },
          {
            id: "3.2",
            order: 2,
            title: "3.2 Farm & Pet Animals",
            fullTitle: "Lesson 3.2: Farm & Pet Animals",
            desc_fr: "Découvre les animaux de compagnie et de la ferme : cat, dog, cow, sheep, horse et duck !",
            desc_ar: "تعرّف على الحيوانات الأليفة وحيوانات المزرعة!",
            houseImg: "assets/lessons/lesson_3_2.svg",
            fallbackImg: "assets/vocab_cat.png",
            activePos: "bottom: 175px; left: 16px;",
            lockedPos: "bottom: 175px; left: 16px;",
            pointClass: "point-left",
            avatarPos: "left: 28%; top: 78%;"
          },
          {
            id: "3.3",
            order: 3,
            title: "3.3 I Like / I Don't Like",
            fullTitle: "Lesson 3.3: I Like / I Don't Like",
            desc_fr: "Exprime ce que tu aimes et ce que tu n'aimes pas en anglais avec I like et I don't like !",
            desc_ar: "عبّر عما تحب وما لا تحب بالإنجليزية!",
            houseImg: "assets/lessons/lesson_3_3.svg",
            fallbackImg: "assets/vocab_apple.png",
            activePos: "top: 48px; right: 16px;",
            lockedPos: "top: 48px; right: 16px;",
            pointClass: "point-right",
            avatarPos: "left: 67%; top: 44%;"
          }
        ]
      }
    ],
    2: [
      {
        number: 1,
        level: 2,
        title: "Daily Routines & Time",
        artKey: "ch1",
        lessons: [
          {
            id: "4.1",
            order: 1,
            title: "4.1 Morning Routine",
            fullTitle: "Lesson 4.1: Morning Routine",
            desc_fr: "Décris tes actions du matin : wake up, brush my teeth, wash my face, eat breakfast, go to school !",
            desc_ar: "صف روتينك الصباحي باللغة الإنجليزية!",
            houseImg: "assets/lessons/lesson_4_1.svg",
            fallbackImg: "assets/lesson_1_1.png",
            activePos: "bottom: 18px; right: 16px;",
            lockedPos: "bottom: 18px; right: 16px;",
            pointClass: "point-right",
            avatarPos: "left: 72%; top: 72%;"
          },
          {
            id: "4.2",
            order: 2,
            title: "4.2 Telling the Time",
            fullTitle: "Lesson 4.2: Telling the Time",
            desc_fr: "Apprends à demander et dire l'heure en anglais : o'clock, half past, morning, afternoon !",
            desc_ar: "تعلّم كيف تسأل وتخبر عن الوقت بالإنجليزية!",
            houseImg: "assets/lessons/lesson_4_2.svg",
            fallbackImg: "assets/ch1_banner.png",
            activePos: "bottom: 175px; left: 16px;",
            lockedPos: "bottom: 175px; left: 16px;",
            pointClass: "point-left",
            avatarPos: "left: 28%; top: 78%;"
          },
          {
            id: "4.3",
            order: 3,
            title: "4.3 After School Activities",
            fullTitle: "Lesson 4.3: After School Activities",
            desc_fr: "Parle de tes activités après l'école : do homework, play football, draw, read a story !",
            desc_ar: "تحدث عن أنشطتك بعد المدرسة بالإنجليزية!",
            houseImg: "assets/lessons/lesson_4_3.svg",
            fallbackImg: "assets/vocab_sun.png",
            activePos: "top: 48px; right: 16px;",
            lockedPos: "top: 48px; right: 16px;",
            pointClass: "point-right",
            avatarPos: "left: 67%; top: 44%;"
          }
        ]
      },
      {
        number: 2,
        level: 2,
        title: "Clothes, Body & Feelings",
        artKey: "ch2",
        lessons: [
          {
            id: "5.1",
            order: 1,
            title: "5.1 Parts of the Body",
            fullTitle: "Lesson 5.1: Parts of the Body",
            desc_fr: "Nomme les parties du corps en anglais : head, eyes, nose, mouth, hands, legs !",
            desc_ar: "تعرّف على أجزاء الجسم بالإنجليزية!",
            houseImg: "assets/lessons/lesson_5_1.svg",
            fallbackImg: "assets/vocab_boy.png",
            activePos: "bottom: 18px; right: 16px;",
            lockedPos: "bottom: 18px; right: 16px;",
            pointClass: "point-right",
            avatarPos: "left: 72%; top: 72%;"
          },
          {
            id: "5.2",
            order: 2,
            title: "5.2 Clothes & Weather",
            fullTitle: "Lesson 5.2: Clothes & Weather",
            desc_fr: "Associe les vêtements à la météo : sunny, rainy, cold, coat, T-shirt, shoes !",
            desc_ar: "اربط الملابس بحالة الطقس بالإنجليزية!",
            houseImg: "assets/lessons/lesson_5_2.svg",
            fallbackImg: "assets/ch2_banner.png",
            activePos: "bottom: 175px; left: 16px;",
            lockedPos: "bottom: 175px; left: 16px;",
            pointClass: "point-left",
            avatarPos: "left: 28%; top: 78%;"
          },
          {
            id: "5.3",
            order: 3,
            title: "5.3 How Do You Feel?",
            fullTitle: "Lesson 5.3: How Do You Feel?",
            desc_fr: "Exprime tes émotions en anglais : happy, sad, tired, hungry, excited !",
            desc_ar: "عبّر عن مشاعرك وأحاسيسك بالإنجليزية!",
            houseImg: "assets/lessons/lesson_5_3.svg",
            fallbackImg: "assets/ch2_banner.png",
            activePos: "top: 48px; right: 16px;",
            lockedPos: "top: 48px; right: 16px;",
            pointClass: "point-right",
            avatarPos: "left: 67%; top: 44%;"
          }
        ]
      },
      {
        number: 3,
        level: 2,
        title: "Home, Town & Directions",
        artKey: "ch3",
        lessons: [
          {
            id: "6.1",
            order: 1,
            title: "6.1 Rooms & Furniture",
            fullTitle: "Lesson 6.1: Rooms & Furniture",
            desc_fr: "Explore les pièces de la maison et les meubles : bedroom, kitchen, living room, bed, table !",
            desc_ar: "اكتشف غرف المنزل والأثاث بالإنجليزية!",
            houseImg: "assets/lessons/lesson_6_1.svg",
            fallbackImg: "assets/ch3_banner.png",
            activePos: "bottom: 18px; right: 16px;",
            lockedPos: "bottom: 18px; right: 16px;",
            pointClass: "point-right",
            avatarPos: "left: 72%; top: 72%;"
          },
          {
            id: "6.2",
            order: 2,
            title: "6.2 Places in Town",
            fullTitle: "Lesson 6.2: Places in Town",
            desc_fr: "Découvre les lieux de la ville : school, hospital, park, library, bakery !",
            desc_ar: "تعرّف على الأماكن المهمة في المدينة!",
            houseImg: "assets/lessons/lesson_6_2.svg",
            fallbackImg: "assets/ch3_banner.png",
            activePos: "bottom: 175px; left: 16px;",
            lockedPos: "bottom: 175px; left: 16px;",
            pointClass: "point-left",
            avatarPos: "left: 28%; top: 78%;"
          },
          {
            id: "6.3",
            order: 3,
            title: "6.3 Prepositions & Directions",
            fullTitle: "Lesson 6.3: Prepositions & Directions",
            desc_fr: "Indique où se trouvent les objets et le chemin : in, on, under, next to, turn left, go straight !",
            desc_ar: "تعلّم حروف المكان والاتجاهات بالإنجليزية!",
            houseImg: "assets/lessons/lesson_6_3.svg",
            fallbackImg: "assets/ch3_banner.png",
            activePos: "top: 48px; right: 16px;",
            lockedPos: "top: 48px; right: 16px;",
            pointClass: "point-right",
            avatarPos: "left: 67%; top: 44%;"
          }
        ]
      }
    ],
    3: [
      {
        number: 1,
        level: 3,
        title: "Jobs, Hobbies & Communication",
        artKey: "ch1",
        lessons: [
          {
            id: "7.1",
            order: 1,
            title: "7.1 Jobs & Occupations",
            fullTitle: "Lesson 7.1: Jobs & Occupations",
            desc_fr: "Découvre les métiers : teacher, doctor, firefighter, chef, pilot, engineer !",
            desc_ar: "تعرّف على المهن والوظائف بالإنجليزية!",
            houseImg: "assets/lessons/lesson_7_1.svg",
            fallbackImg: "assets/lesson_1_1.png",
            activePos: "bottom: 18px; right: 16px;",
            lockedPos: "bottom: 18px; right: 16px;",
            pointClass: "point-right",
            avatarPos: "left: 72%; top: 72%;"
          },
          {
            id: "7.2",
            order: 2,
            title: "7.2 Hobbies & Talents",
            fullTitle: "Lesson 7.2: Hobbies & Talents",
            desc_fr: "Exprime tes talents avec can / can't : swimming, painting, playing guitar, coding !",
            desc_ar: "تحدث عن هواياتك ومواهبك باستخدام can / can't!",
            houseImg: "assets/lessons/lesson_7_2.svg",
            fallbackImg: "assets/ch1_banner.png",
            activePos: "bottom: 175px; left: 16px;",
            lockedPos: "bottom: 175px; left: 16px;",
            pointClass: "point-left",
            avatarPos: "left: 28%; top: 78%;"
          },
          {
            id: "7.3",
            order: 3,
            title: "7.3 Introducing Yourself & Others",
            fullTitle: "Lesson 7.3: Introducing Yourself & Others",
            desc_fr: "Présente-toi et présente ton ami(e) avec aisance en anglais (nom, âge, pays, passions) !",
            desc_ar: "قدّم نفسك وقدّم صديقك بطلاقة بالإنجليزية!",
            houseImg: "assets/lessons/lesson_7_3.svg",
            fallbackImg: "assets/vocab_sun.png",
            activePos: "top: 48px; right: 16px;",
            lockedPos: "top: 48px; right: 16px;",
            pointClass: "point-right",
            avatarPos: "left: 67%; top: 44%;"
          }
        ]
      },
      {
        number: 2,
        level: 3,
        title: "Food, Health & Environment",
        artKey: "ch2",
        lessons: [
          {
            id: "8.1",
            order: 1,
            title: "8.1 Healthy Food & Meals",
            fullTitle: "Lesson 8.1: Healthy Food & Meals",
            desc_fr: "Apprends les aliments sains et les repas : breakfast, lunch, dinner, vegetables, fruit, water !",
            desc_ar: "تعلّم الطعام الصحي والوجبات بالإنجليزية!",
            houseImg: "assets/lessons/lesson_8_1.svg",
            fallbackImg: "assets/vocab_apple.png",
            activePos: "bottom: 18px; right: 16px;",
            lockedPos: "bottom: 18px; right: 16px;",
            pointClass: "point-right",
            avatarPos: "left: 72%; top: 72%;"
          },
          {
            id: "8.2",
            order: 2,
            title: "8.2 At the Market & Shopping",
            fullTitle: "Lesson 8.2: At the Market & Shopping",
            desc_fr: "Fais tes courses au marché en anglais : How much is it?, basket, price, buy, fresh !",
            desc_ar: "تعلّم التسوق في السوق وطلب الأسعار بالإنجليزية!",
            houseImg: "assets/lessons/lesson_8_2.svg",
            fallbackImg: "assets/ch2_banner.png",
            activePos: "bottom: 175px; left: 16px;",
            lockedPos: "bottom: 175px; left: 16px;",
            pointClass: "point-left",
            avatarPos: "left: 28%; top: 78%;"
          },
          {
            id: "8.3",
            order: 3,
            title: "8.3 Protecting Nature",
            fullTitle: "Lesson 8.3: Protecting Nature",
            desc_fr: "Protège la planète en anglais : plant trees, recycle, save water, clean planet !",
            desc_ar: "تعلّم مفردات حماية الطبيعة والبيئة بالإنجليزية!",
            houseImg: "assets/lessons/lesson_8_3.svg",
            fallbackImg: "assets/ch2_banner.png",
            activePos: "top: 48px; right: 16px;",
            lockedPos: "top: 48px; right: 16px;",
            pointClass: "point-right",
            avatarPos: "left: 67%; top: 44%;"
          }
        ]
      },
      {
        number: 3,
        level: 3,
        title: "Travel, Holidays & World Culture",
        artKey: "ch3",
        lessons: [
          {
            id: "9.1",
            order: 1,
            title: "9.1 Means of Transport",
            fullTitle: "Lesson 9.1: Means of Transport",
            desc_fr: "Découvre les moyens de transport : plane, train, bus, bicycle, boat, car !",
            desc_ar: "تعرّف على وسائل النقل والمواصلات بالإنجليزية!",
            houseImg: "assets/lessons/lesson_9_1.svg",
            fallbackImg: "assets/ch3_banner.png",
            activePos: "bottom: 18px; right: 16px;",
            lockedPos: "bottom: 18px; right: 16px;",
            pointClass: "point-right",
            avatarPos: "left: 72%; top: 72%;"
          },
          {
            id: "9.2",
            order: 2,
            title: "9.2 Holidays & Weather Abroad",
            fullTitle: "Lesson 9.2: Holidays & Weather Abroad",
            desc_fr: "Parle des vacances et du climat dans le monde : beach, mountains, suitcase, passport, sunny !",
            desc_ar: "تحدث عن العطلات والطقس حول العالم بالإنجليزية!",
            houseImg: "assets/lessons/lesson_9_2.svg",
            fallbackImg: "assets/ch3_banner.png",
            activePos: "bottom: 175px; left: 16px;",
            lockedPos: "bottom: 175px; left: 16px;",
            pointClass: "point-left",
            avatarPos: "left: 28%; top: 78%;"
          },
          {
            id: "9.3",
            order: 3,
            title: "9.3 Talking About a Trip",
            fullTitle: "Lesson 9.3: Talking About a Trip",
            desc_fr: "Raconte un voyage au passé en anglais : visited, traveled, took photos, wonderful trip !",
            desc_ar: "احكِ عن رحلة قمت بها في الماضي بالإنجليزية!",
            houseImg: "assets/lessons/lesson_9_3.svg",
            fallbackImg: "assets/ch3_banner.png",
            activePos: "top: 48px; right: 16px;",
            lockedPos: "top: 48px; right: 16px;",
            pointClass: "point-right",
            avatarPos: "left: 67%; top: 44%;"
          }
        ]
      }
    ]
  };

  // Les cartes du parcours utilisent les illustrations fournies, dans l'ordre
  // du programme. Il y a 26 images pour 27 leçons : l'illustration des goûts
  // est aussi utilisée pour la leçon sur les émotions.
  Object.values(CURRICULUM_BY_LEVEL)
    .flat()
    .flatMap((chapter) => chapter.lessons)
    .forEach((lesson) => {
      const illustration = `assets/lesson_tiles/lesson_${lesson.id.replace(".", "_")}.png`;
      lesson.houseImg = illustration;
      lesson.fallbackImg = illustration;
    });

  function getActiveChaptersList() {
    return CURRICULUM_BY_LEVEL[state.activeLevelNum] || CURRICULUM_BY_LEVEL[1];
  }

  // === CONTENU PÉDAGOGIQUE STRICTEMENT ALIGNÉ AVEC LE TITRE DE CHAQUE LEÇON ===
  const LESSON_CONTENT = {
    // --- NIVEAU 1 : Vocabulary • Listening • Speaking (8 mots = 2 slides de 4 mots) ---
    "1.1": {
      vocab: [
        { emoji: "A-G", en: "A, B, C, D, E, F, G", fr: "Lettres A à G", ar: "الحروف A إلى G" },
        { emoji: "H-N", en: "H, I, J, K, L, M, N", fr: "Lettres H à N", ar: "الحروف H إلى N" },
        { emoji: "O-T", en: "O, P, Q, R, S, T", fr: "Lettres O à T", ar: "الحروف O إلى T" },
        { emoji: "U-Z", en: "U, V, W, X, Y, Z", fr: "Lettres U à Z", ar: "الحروف U إلى Z" },
        { emoji: "1-3", en: "One, Two, Three", fr: "Nombres 1, 2, 3", ar: "الأرقام 1، 2، 3" },
        { emoji: "4-6", en: "Four, Five, Six", fr: "Nombres 4, 5, 6", ar: "الأرقام 4، 5، 6" },
        { emoji: "7-8", en: "Seven, Eight", fr: "Nombres 7, 8", ar: "الأرقام 7، 8" },
        { emoji: "9-10", en: "Nine, Ten", fr: "Nombres 9, 10", ar: "الأرقام 9، 10" }
      ],
      odd: {
        question_fr: "Trouve le mot intrus qui n'est pas un chiffre en anglais !",
        question_ar: "اكتشف الكلمة الدخيلة التي ليست رقماً بالإنجليزية!",
        items: [
          { en: "One", fr: "Un (1)", ar: "واحد" },
          { en: "Four", fr: "Quatre (4)", ar: "أربعة" },
          { en: "Ten", fr: "Dix (10)", ar: "عشرة" },
          { en: "Red", fr: "Rouge (couleur)", ar: "أحمر (لون)" }
        ],
        answer: "Red",
        hint_fr: "Trois mots sont des nombres de 1 à 10, un seul est une couleur.",
        hint_ar: "ثلاث كلمات هي أرقام من 1 إلى 10، وكلمة واحدة فقط هي لون.",
        explanation_fr: "« Red » est une couleur, tandis que One, Four et Ten sont des nombres.",
        explanation_ar: "كلمة « Red » تعني أحمر (لون)، بينما البقية أرقام."
      },
      grammarBuilder: {
        promptFr: "Je sais compter de un à dix",
        promptAr: "أستطيع العدّ من واحد إلى عشرة",
        emoji: "🔢",
        bank: ["ten", "to", "one", "from", "count", "I"],
        answer: "I count from one to ten",
        hint_fr: "Commence par le pronom « I » puis le verbe « count » (compter).",
        hint_ar: "ابدأ بالضمير « I » ثم الفعل « count » (أعدّ)."
      },
      speaking: [
        { en: "A, B, C, D, E, F, G.", fr: "A, B, C, D, E, F, G.", ar: "A, B, C, D, E, F, G." },
        { en: "One, two, three, four, five.", fr: "Un, deux, trois, quatre, cinq.", ar: "واحد، اثنان، ثلاثة، أربعة، خمسة." },
        { en: "Six, seven, eight, nine, ten.", fr: "Six, sept, huit, neuf, dix.", ar: "ستة، سبعة، ثمانية، تسعة، عشرة." },
        { en: "I know the English alphabet.", fr: "Je connais l'alphabet anglais.", ar: "أنا أعرف الأبجدية الإنجليزية." },
        { en: "I can count from one to ten.", fr: "Je sais compter de un à dix.", ar: "أستطيع العد من واحد إلى عشرة." }
      ]
    },
    "1.2": {
      vocab: [
        { emoji: "👋", en: "Hello", fr: "Bonjour / Salut", ar: "مرحباً" },
        { emoji: "🌅", en: "Good morning", fr: "Bonjour (le matin)", ar: "صباح الخير" },
        { emoji: "☀️", en: "Good afternoon", fr: "Bon après-midi", ar: "مساء الخير" },
        { emoji: "🌙", en: "Good night", fr: "Bonne nuit", ar: "تصبح على خير" },
        { emoji: "😊", en: "How are you?", fr: "Comment vas-tu ?", ar: "كيف حالك؟" },
        { emoji: "👍", en: "I am fine", fr: "Je vais bien", ar: "أنا بخير" },
        { emoji: "🙏", en: "Thank you", fr: "Merci", ar: "شكراً لك" },
        { emoji: "🚪", en: "Goodbye", fr: "Au revoir", ar: "إلى اللقاء" }
      ],
      odd: {
        question_fr: "Trouve le mot intrus qui n'est pas une salutation !",
        question_ar: "اكتشف الكلمة الدخيلة التي ليست تحية!",
        items: [
          { en: "Hello", fr: "Bonjour", ar: "مرحباً" },
          { en: "Good morning", fr: "Bonjour (matin)", ar: "صباح الخير" },
          { en: "Goodbye", fr: "Au revoir", ar: "إلى اللقاء" },
          { en: "Pencil", fr: "Crayon", ar: "قلم رصاص" }
        ],
        answer: "Pencil",
        hint_fr: "Trois expressions servent à saluer ou dire au revoir.",
        hint_ar: "ثلاث عبارات تُستخدم للتحية أو الوداع.",
        explanation_fr: "« Pencil » est un crayon, ce n'est pas une salutation.",
        explanation_ar: "كلمة « Pencil » تعني قلم رصاص وليست تحية."
      },
      grammarBuilder: {
        promptFr: "Bonjour, comment vas-tu ?",
        promptAr: "مرحباً، كيف حالك؟",
        emoji: "👋",
        bank: ["you?", "are", "How", "Hello,"],
        answer: "Hello, How are you?",
        hint_fr: "Commence par la salutation « Hello, » puis « How are you? ».",
        hint_ar: "ابدأ بالتحية « Hello, » ثم « How are you? »."
      },
      speaking: [
        { en: "Hello! Good morning.", fr: "Bonjour ! Bon matin.", ar: "مرحباً! صباح الخير." },
        { en: "How are you today?", fr: "Comment vas-tu aujourd'hui ?", ar: "كيف حالك اليوم؟" },
        { en: "I am fine, thank you!", fr: "Je vais bien, merci !", ar: "أنا بخير، شكراً لك!" },
        { en: "Nice to meet you!", fr: "Enchanté de te rencontrer !", ar: "سعيد بلقائك!" },
        { en: "Goodbye! See you soon.", fr: "Au revoir ! À bientôt.", ar: "إلى اللقاء! أراك قريباً." }
      ]
    },
    "1.3": {
      vocab: [
        { colorHex: "#ef4444", en: "Red", fr: "Rouge", ar: "أحمر" },
        { colorHex: "#3b82f6", en: "Blue", fr: "Bleu", ar: "أزرق" },
        { colorHex: "#facc15", en: "Yellow", fr: "Jaune", ar: "أصفر" },
        { colorHex: "#22c55e", en: "Green", fr: "Vert", ar: "أخضر" },
        { emoji: "⭕", en: "Circle", fr: "Un cercle", ar: "دائرة" },
        { emoji: "🟦", en: "Square", fr: "Un carré", ar: "مربع" },
        { emoji: "🔺", en: "Triangle", fr: "Un triangle", ar: "مثلث" },
        { emoji: "⭐", en: "Star", fr: "Une étoile", ar: "نجمة" }
      ],
      odd: {
        question_fr: "Trouve le mot intrus (qui n'est ni une couleur ni une forme) !",
        question_ar: "اكتشف الكلمة الدخيلة (ليست لوناً ولا شكلاً)!",
        items: [
          { en: "Red", fr: "Rouge", ar: "أحمر", colorHex: "#ef4444" },
          { en: "Circle", fr: "Cercle", ar: "دائرة" },
          { en: "Yellow", fr: "Jaune", ar: "أصفر", colorHex: "#facc15" },
          { en: "Dog", fr: "Chien", ar: "كلب" }
        ],
        answer: "Dog",
        hint_fr: "Trois mots parlent des couleurs et des formes, un seul est un animal.",
        hint_ar: "ثلاث كلمات تتعلق بالألوان والأشكال، وكلمة واحدة فقط حيوان.",
        explanation_fr: "« Dog » est un animal, alors que Red, Circle et Yellow sont des couleurs et formes.",
        explanation_ar: "كلمة « Dog » تعني كلب (حيوان)، بينما البقية ألوان وأشكال."
      },
      grammarBuilder: {
        promptFr: "Le soleil est un cercle jaune",
        promptAr: "الشمس دائرة صفراء",
        img: "assets/vocab_sun.png",
        bank: ["circle", "yellow", "a", "is", "sun", "The"],
        answer: "The sun is a yellow circle",
        hint_fr: "Commence par « The sun is » puis « a yellow circle ».",
        hint_ar: "ابدأ بـ « The sun is » ثم « a yellow circle »."
      },
      speaking: [
        { en: "The sun is yellow.", fr: "Le soleil est jaune.", ar: "الشمس صفراء." },
        { en: "The sky is blue.", fr: "Le ciel est bleu.", ar: "السماء زرقاء." },
        { en: "It is a red circle.", fr: "C'est un cercle rouge.", ar: "إنها دائرة حمراء." },
        { en: "I see a green triangle.", fr: "Je vois un triangle vert.", ar: "أرى مثلثاً أخضر." },
        { en: "The yellow star shines.", fr: "L'étoile jaune brille.", ar: "النجمة الصفراء تلمع." }
      ]
    },
    "2.1": {
      vocab: [
        { emoji: "🎒", en: "Schoolbag", fr: "Un cartable", ar: "حقيبة مدرسية" },
        { emoji: "✏️", en: "Pencil", fr: "Un crayon", ar: "قلم رصاص" },
        { emoji: "🖊️", en: "Pen", fr: "Un stylo", ar: "قلم حبر" },
        { emoji: "📏", en: "Ruler", fr: "Une règle", ar: "مسطرة" },
        { img: "assets/vocab_book.png", en: "Book", fr: "Un livre", ar: "كتاب" },
        { emoji: "📓", en: "Notebook", fr: "Un cahier", ar: "دفتر" },
        { emoji: "🧽", en: "Eraser", fr: "Une gomme", ar: "ممحاة" },
        { emoji: "✂️", en: "Scissors", fr: "Des ciseaux", ar: "مقص" }
      ],
      odd: {
        question_fr: "Trouve le mot intrus qui ne va pas dans le cartable !",
        question_ar: "اكتشف الكلمة الدخيلة التي لا توضع في الحقيبة المدرسية!",
        items: [
          { en: "Pen", fr: "Stylo", ar: "قلم حبر" },
          { en: "Ruler", fr: "Règle", ar: "مسطرة" },
          { en: "Notebook", fr: "Cahier", ar: "دفتر" },
          { en: "Banana", fr: "Banane", ar: "موزة" }
        ],
        answer: "Banana",
        hint_fr: "Trois mots sont des fournitures scolaires.",
        hint_ar: "ثلاث كلمات هي أدوات مدرسية.",
        explanation_fr: "« Banana » est un fruit, pas une fourniture scolaire.",
        explanation_ar: "كلمة « Banana » فاكهة وليست أداة مدرسية."
      },
      grammarBuilder: {
        promptFr: "J'ai un crayon et une règle",
        promptAr: "لدي قلم رصاص ومسطرة",
        emoji: "🎒",
        bank: ["ruler", "a", "and", "pencil", "a", "have", "I"],
        answer: "I have a pencil and a ruler",
        hint_fr: "Commence par « I have » (J'ai).",
        hint_ar: "ابدأ بعبارة « I have » (لدي)."
      },
      speaking: [
        { en: "I have a blue schoolbag.", fr: "J'ai un cartable bleu.", ar: "لدي حقيبة مدرسية زرقاء." },
        { en: "This is my pencil.", fr: "Ceci est mon crayon.", ar: "هذا قلمي الرصاص." },
        { en: "Where is my ruler?", fr: "Où est ma règle ?", ar: "أين مسطرتي؟" },
        { en: "I write in my notebook.", fr: "J'écris dans mon cahier.", ar: "أكتب في دفتري." },
        { en: "I have a pen and an eraser.", fr: "J'ai un stylo et une gomme.", ar: "لدي قلم وممحاة." }
      ]
    },
    "2.2": {
      vocab: [
        { emoji: "🧍", en: "Stand up", fr: "Lève-toi", ar: "قف" },
        { emoji: "🪑", en: "Sit down", fr: "Assieds-toi", ar: "اجلس" },
        { emoji: "👂", en: "Listen", fr: "Écoute", ar: "استمع" },
        { emoji: "📖", en: "Open your book", fr: "Ouvre ton livre", ar: "افتح كتابك" },
        { emoji: "📕", en: "Close your book", fr: "Ferme ton livre", ar: "أغلق كتابك" },
        { emoji: "✋", en: "Raise your hand", fr: "Lève la main", ar: "ارفع يدك" },
        { emoji: "👀", en: "Look at the board", fr: "Regarde le tableau", ar: "انظر إلى السبورة" },
        { emoji: "✍️", en: "Write", fr: "Écris", ar: "اكتب" }
      ],
      odd: {
        question_fr: "Trouve l'intrus qui n'est pas une action de classe !",
        question_ar: "اكتشف الكلمة الدخيلة التي ليست أمراً في القسم!",
        items: [
          { en: "Stand up", fr: "Lève-toi", ar: "قف" },
          { en: "Listen", fr: "Écoute", ar: "استمع" },
          { en: "Sit down", fr: "Assieds-toi", ar: "اجلس" },
          { en: "Cow", fr: "Vache", ar: "بقرة" }
        ],
        answer: "Cow",
        hint_fr: "Trois expressions sont des consignes du professeur en classe.",
        hint_ar: "ثلاث عبارات هي تعليمات المعلم في القسم.",
        explanation_fr: "« Cow » est une vache, pas une action de classe.",
        explanation_ar: "كلمة « Cow » تعني بقرة وليست فعلاً في القسم."
      },
      grammarBuilder: {
        promptFr: "Ouvre ton livre et écoute",
        promptAr: "افتح كتابك واستمع",
        img: "assets/vocab_book.png",
        bank: ["listen", "and", "book", "your", "Open"],
        answer: "Open your book and listen",
        hint_fr: "Commence par le verbe « Open ».",
        hint_ar: "ابدأ بالفعل « Open »."
      },
      speaking: [
        { en: "Stand up, please!", fr: "Lève-toi, s'il te plaît !", ar: "قف من فضلك!" },
        { en: "Sit down quietly.", fr: "Assieds-toi calmement.", ar: "اجلس بهدوء." },
        { en: "Open your English book.", fr: "Ouvre ton livre d'anglais.", ar: "افتح كتاب الإنجليزية." },
        { en: "Listen to the teacher.", fr: "Écoute le professeur.", ar: "استمع إلى المعلم." },
        { en: "Raise your hand to speak.", fr: "Lève la main pour parler.", ar: "ارفع يدك للتحدث." }
      ]
    },
    "2.3": {
      vocab: [
        { emoji: "📅", en: "Monday", fr: "Lundi", ar: "الإثنين" },
        { emoji: "📅", en: "Tuesday", fr: "Mardi", ar: "الثلاثاء" },
        { emoji: "📅", en: "Wednesday", fr: "Mercredi", ar: "الأربعاء" },
        { emoji: "📅", en: "Thursday", fr: "Jeudi", ar: "الخميس" },
        { emoji: "📅", en: "Friday", fr: "Vendredi", ar: "الجمعة" },
        { emoji: "🎉", en: "Saturday", fr: "Samedi", ar: "السبت" },
        { emoji: "🌞", en: "Sunday", fr: "Dimanche", ar: "الأحد" },
        { emoji: "🗓️", en: "Week", fr: "Une semaine", ar: "أسبوع" }
      ],
      odd: {
        question_fr: "Trouve le mot intrus qui n'est pas un jour de la semaine !",
        question_ar: "اكتشف الكلمة الدخيلة التي ليست يوماً من أيام الأسبوع!",
        items: [
          { en: "Monday", fr: "Lundi", ar: "الإثنين" },
          { en: "Friday", fr: "Vendredi", ar: "الجمعة" },
          { en: "Sunday", fr: "Dimanche", ar: "الأحد" },
          { en: "Green", fr: "Vert", ar: "أخضر" }
        ],
        answer: "Green",
        hint_fr: "Les jours de la semaine en anglais se terminent tous par « -day ».",
        hint_ar: "أيام الأسبوع بالإنجليزية تنتهي جميعها بـ « -day ».",
        explanation_fr: "« Green » est une couleur, pas un jour de la semaine.",
        explanation_ar: "كلمة « Green » لون وليست يوماً من أيام الأسبوع."
      },
      grammarBuilder: {
        promptFr: "Aujourd'hui c'est lundi",
        promptAr: "اليوم هو الإثنين",
        emoji: "📅",
        bank: ["Monday", "is", "Today", "Sunday"],
        answer: "Today is Monday",
        hint_fr: "Commence par « Today » (Aujourd'hui).",
        hint_ar: "ابدأ بكلمة « Today » (اليوم)."
      },
      speaking: [
        { en: "Today is Monday.", fr: "Aujourd'hui c'est lundi.", ar: "اليوم هو الإثنين." },
        { en: "Tomorrow is Tuesday.", fr: "Demain c'est mardi.", ar: "غداً هو الثلاثاء." },
        { en: "We have English on Wednesday.", fr: "Nous avons anglais mercredi.", ar: "لدينا إنجليزية يوم الأربعاء." },
        { en: "Friday is my favorite day.", fr: "Vendredi est mon jour préféré.", ar: "الجمعة هو يومي المفضل." },
        { en: "There are seven days in a week.", fr: "Il y a sept jours dans une semaine.", ar: "يوجد سبعة أيام في الأسبوع." }
      ]
    },
    "3.1": {
      vocab: [
        { emoji: "👩", en: "Mother", fr: "Maman / Mère", ar: "الأم" },
        { emoji: "👨", en: "Father", fr: "Papa / Père", ar: "الأب" },
        { emoji: "👧", en: "Sister", fr: "La sœur", ar: "الأخت" },
        { img: "assets/vocab_boy.png", en: "Brother", fr: "Le frère", ar: "الأخ" },
        { emoji: "👵", en: "Grandma", fr: "Grand-mère", ar: "الجدة" },
        { emoji: "👴", en: "Grandpa", fr: "Grand-père", ar: "الجد" },
        { emoji: "👶", en: "Baby", fr: "Le bébé", ar: "الطفل الرضيع" },
        { emoji: "👨‍👩‍👧‍👦", en: "Family", fr: "La famille", ar: "العائلة" }
      ],
      odd: {
        question_fr: "Trouve l'intrus qui n'est pas un membre de la famille !",
        question_ar: "اكتشف الكلمة الدخيلة التي ليست فرداً من العائلة!",
        items: [
          { en: "Mother", fr: "Mère", ar: "الأم" },
          { en: "Brother", fr: "Frère", ar: "الأخ" },
          { en: "Grandma", fr: "Grand-mère", ar: "الجدة" },
          { en: "Eraser", fr: "Gomme", ar: "ممحاة" }
        ],
        answer: "Eraser",
        hint_fr: "Trois mots désignent des personnes de la famille.",
        hint_ar: "ثلاث كلمات تدل على أفراد من العائلة.",
        explanation_fr: "« Eraser » est une gomme, pas un membre de la famille.",
        explanation_ar: "كلمة « Eraser » تعني ممحاة وليست فرداً من العائلة."
      },
      grammarBuilder: {
        promptFr: "Elle est ma mère et il est mon père",
        promptAr: "هي أمي وهو أبي",
        emoji: "👨‍👩‍👧‍👦",
        bank: ["father", "my", "is", "he", "and", "mother", "my", "is", "She"],
        answer: "She is my mother and he is my father",
        hint_fr: "Utilise « She is » pour une femme et « he is » pour un homme.",
        hint_ar: "استخدم « She is » للمؤنث و « he is » للمذكر."
      },
      speaking: [
        { en: "I love my family.", fr: "J'aime ma famille.", ar: "أنا أحب عائلتي." },
        { en: "She is my mother.", fr: "Elle est ma mère.", ar: "هي أمي." },
        { en: "He is my father.", fr: "Il est mon père.", ar: "هو أبي." },
        { en: "My sister is very kind.", fr: "Ma sœur est très gentille.", ar: "أختي لطيفة جداً." },
        { en: "My grandpa tells nice stories.", fr: "Mon grand-père raconte de belles histoires.", ar: "جدي يروي قصصاً جميلة." }
      ]
    },
    "3.2": {
      vocab: [
        { img: "assets/vocab_cat.png", en: "Cat", fr: "Un chat", ar: "قطة" },
        { img: "assets/vocab_dog.png", en: "Dog", fr: "Un chien", ar: "كلب" },
        { emoji: "🐄", en: "Cow", fr: "Une vache", ar: "بقرة" },
        { emoji: "🐑", en: "Sheep", fr: "Un mouton", ar: "خروف" },
        { emoji: "🐎", en: "Horse", fr: "Un cheval", ar: "حصان" },
        { emoji: "🦆", en: "Duck", fr: "Un canard", ar: "بطة" },
        { emoji: "🐇", en: "Rabbit", fr: "Un lapin", ar: "أرنب" },
        { emoji: "🐓", en: "Chicken", fr: "Une poule / Un poulet", ar: "دجاجة" }
      ],
      odd: {
        question_fr: "Trouve l'intrus qui n'est pas un animal !",
        question_ar: "اكتشف الكلمة الدخيلة التي ليست حيواناً!",
        items: [
          { en: "Cat", fr: "Chat", ar: "قطة" },
          { en: "Horse", fr: "Cheval", ar: "حصان" },
          { en: "Duck", fr: "Canard", ar: "بطة" },
          { en: "Monday", fr: "Lundi", ar: "الإثنين" }
        ],
        answer: "Monday",
        hint_fr: "Trois mots sont des animaux de la ferme ou domestiques.",
        hint_ar: "ثلاث كلمات هي حيوانات أليفة أو حيوانات مزرعة.",
        explanation_fr: "« Monday » est un jour de la semaine, pas un animal.",
        explanation_ar: "كلمة « Monday » يوم من أيام الأسبوع وليست حيواناً."
      },
      grammarBuilder: {
        promptFr: "Le cheval et la vache sont à la ferme",
        promptAr: "الحصان والبقرة في المزرعة",
        emoji: "🐄",
        bank: ["farm", "the", "on", "are", "cow", "and", "horse", "The"],
        answer: "The horse and cow are on the farm",
        hint_fr: "Commence par « The horse and cow ».",
        hint_ar: "ابدأ بعبارة « The horse and cow »."
      },
      speaking: [
        { en: "It is a cute cat.", fr: "C'est un chat mignon.", ar: "إنها قطة لطيفة." },
        { en: "The dog is my pet.", fr: "Le chien est mon animal de compagnie.", ar: "الكلب هو حيواني الأليف." },
        { en: "The cow gives milk.", fr: "La vache donne du lait.", ar: "البقرة تعطينا الحليب." },
        { en: "The duck swims in the water.", fr: "Le canard nage dans l'eau.", ar: "البطة تسبح في الماء." },
        { en: "I see a white rabbit.", fr: "Je vois un lapin blanc.", ar: "أرى أرنباً أبيض." }
      ]
    },
    "3.3": {
      vocab: [
        { img: "assets/vocab_apple.png", en: "Apple", fr: "Une pomme", ar: "تفاحة" },
        { emoji: "🍌", en: "Banana", fr: "Une banane", ar: "موزة" },
        { emoji: "🥛", en: "Milk", fr: "Du lait", ar: "حليب" },
        { emoji: "🍓", en: "Strawberry", fr: "Une fraise", ar: "فراولة" },
        { emoji: "🥕", en: "Carrot", fr: "Une carotte", ar: "جزرة" },
        { emoji: "🧀", en: "Cheese", fr: "Du fromage", ar: "جبن" },
        { emoji: "👍", en: "I like", fr: "J'aime", ar: "أنا أحب" },
        { emoji: "👎", en: "I don't like", fr: "Je n'aime pas", ar: "أنا لا أحب" }
      ],
      odd: {
        question_fr: "Trouve le mot intrus qui ne se mange pas !",
        question_ar: "اكتشف الكلمة الدخيلة التي لا تُؤكل!",
        items: [
          { en: "Apple", fr: "Pomme", ar: "تفاحة" },
          { en: "Banana", fr: "Banane", ar: "موزة" },
          { en: "Cheese", fr: "Fromage", ar: "جبن" },
          { en: "Ruler", fr: "Règle", ar: "مسطرة" }
        ],
        answer: "Ruler",
        hint_fr: "Trois mots sont des aliments délicieux.",
        hint_ar: "ثلاث كلمات هي أطعمة لذيذة.",
        explanation_fr: "« Ruler » est une règle d'école, pas un aliment.",
        explanation_ar: "كلمة « Ruler » تعني مسطرة وليست طعاماً."
      },
      grammarBuilder: {
        promptFr: "J'aime les pommes mais je n'aime pas le lait",
        promptAr: "أحب التفاح ولكن لا أحب الحليب",
        img: "assets/vocab_apple.png",
        bank: ["milk", "like", "don't", "I", "but", "apples", "like", "I"],
        answer: "I like apples but I don't like milk",
        hint_fr: "Commence par « I like apples » puis ajoute « but I don't like milk ».",
        hint_ar: "ابدأ بـ « I like apples » ثم أضف « but I don't like milk »."
      },
      speaking: [
        { en: "I like red apples.", fr: "J'aime les pommes rouges.", ar: "أنا أحب التفاح الأحمر." },
        { en: "I like sweet bananas.", fr: "J'aime les bananes sucrées.", ar: "أنا أحب الموز الحلو." },
        { en: "I don't like sour milk.", fr: "Je n'aime pas le lait aigre.", ar: "أنا لا أحب الحليب الحامض." },
        { en: "Do you like strawberries?", fr: "Aimes-tu les fraises ?", ar: "هل تحب الفراولة؟" },
        { en: "Yes, I like carrots and cheese.", fr: "Oui, j'aime les carottes et le fromage.", ar: "نعم، أحب الجزر والجبن." }
      ]
    },

    // --- NIVEAU 2 : Vocabulary • Listening • Speaking • Writing ---
    "4.1": {
      vocab: [
        { emoji: "⏰", en: "Wake up", fr: "Se réveiller", ar: "يستيقظ" },
        { emoji: "🪥", en: "Brush my teeth", fr: "Me brosser les dents", ar: "أفرّش أسناني" },
        { emoji: "🧼", en: "Wash my face", fr: "Me laver le visage", ar: "أغسل وجهي" },
        { emoji: "👕", en: "Get dressed", fr: "M'habiller", ar: "أرتدي ملابسي" },
        { emoji: "🥣", en: "Eat breakfast", fr: "Prendre le petit-déjeuner", ar: "أتناول الفطور" },
        { emoji: "🎒", en: "Pack my bag", fr: "Préparer mon sac", ar: "أحضّر حقيبتي" },
        { emoji: "🏫", en: "Go to school", fr: "Aller à l'école", ar: "أذهب إلى المدرسة" },
        { emoji: "🌅", en: "Morning", fr: "Le matin", ar: "الصباح" }
      ],
      odd: {
        question_fr: "Trouve l'intrus qui n'est pas une action du matin !",
        question_ar: "اكتشف الكلمة الدخيلة التي ليست من روتين الصباح!",
        items: [
          { en: "Wake up", fr: "Se réveiller", ar: "يستيقظ" },
          { en: "Brush my teeth", fr: "Brosser mes dents", ar: "أفرّش أسناني" },
          { en: "Eat breakfast", fr: "Prendre le petit-déjeuner", ar: "أتناول الفطور" },
          { en: "Elephant", fr: "Éléphant", ar: "فيل" }
        ],
        answer: "Elephant",
        hint_fr: "Trois actions font partie de la routine matinale.",
        hint_ar: "ثلاثة أفعال تنتمي إلى الروتين الصباحي.",
        explanation_fr: "« Elephant » est un animal, pas une action du matin.",
        explanation_ar: "كلمة « Elephant » حيوان وليست فعلاً صباحياً."
      },
      grammarBuilder: {
        promptFr: "Je me brosse les dents chaque matin",
        promptAr: "أفرّش أسناني كل صباح",
        emoji: "🪥",
        bank: ["morning", "every", "teeth", "my", "brush", "I"],
        answer: "I brush my teeth every morning",
        hint_fr: "Commence par « I brush my teeth ».",
        hint_ar: "ابدأ بعبارة « I brush my teeth »."
      },
      writing: {
        prompt_fr: "Écris en anglais la phrase pour dire : « Je vais à l'école le matin. »",
        prompt_ar: "اكتب بالإنجليزية الجملة التي تعني: « أذهب إلى المدرسة في الصباح. »",
        answer: "I go to school in the morning",
        hint_fr: "Utilise : I go to school + in the morning.",
        hint_ar: "استخدم: I go to school + in the morning."
      },
      speaking: [
        { en: "I wake up early every morning.", fr: "Je me réveille tôt chaque matin.", ar: "أستيقظ باكراً كل صباح." },
        { en: "I wash my face and brush my teeth.", fr: "Je me lave le visage et je me brosse les dents.", ar: "أغسل وجهي وأفرش أسناني." },
        { en: "I eat a healthy breakfast.", fr: "Je prends un petit-déjeuner sain.", ar: "أتناول فطوراً صحياً." },
        { en: "I get dressed for school.", fr: "Je m'habille pour l'école.", ar: "أرتدي ملابسي للمدرسة." },
        { en: "I go to school with my friends.", fr: "Je vais à l'école avec mes amis.", ar: "أذهب إلى المدرسة مع أصدقائي." }
      ]
    },
    "4.2": {
      vocab: [
        { emoji: "🕐", en: "O'clock", fr: "Heure pile", ar: "تماماً (للساعة)" },
        { emoji: "🕡", en: "Half past", fr: "Et demie", ar: "والنصف" },
        { emoji: "⌚", en: "Watch", fr: "Une montre", ar: "ساعة يد" },
        { emoji: "🕰️", en: "Clock", fr: "Une horloge", ar: "ساعة حائط" },
        { emoji: "🌞", en: "Noon", fr: "Midi", ar: "الظهيرة" },
        { emoji: "🌇", en: "Afternoon", fr: "L'après-midi", ar: "بعد الظهر" },
        { emoji: "🌆", en: "Evening", fr: "Le soir", ar: "المساء" },
        { emoji: "❓", en: "What time is it?", fr: "Quelle heure est-il ?", ar: "كم الساعة؟" }
      ],
      odd: {
        question_fr: "Trouve l'intrus qui ne sert pas à parler du temps ou de l'heure !",
        question_ar: "اكتشف الكلمة الدخيلة التي لا تتعلق بالوقت أو الساعة!",
        items: [
          { en: "O'clock", fr: "Heure pile", ar: "تماماً" },
          { en: "Clock", fr: "Horloge", ar: "ساعة حائط" },
          { en: "Afternoon", fr: "Après-midi", ar: "بعد الظهر" },
          { en: "Apple", fr: "Pomme", ar: "تفاحة" }
        ],
        answer: "Apple",
        hint_fr: "Trois mots sont liés à l'heure et aux moments de la journée.",
        hint_ar: "ثلاث كلمات مرتبطة بالساعة وأوقات اليوم.",
        explanation_fr: "« Apple » est un fruit, pas un mot lié à l'heure.",
        explanation_ar: "كلمة « Apple » فاكهة وليست مرتبطة بالوقت."
      },
      grammarBuilder: {
        promptFr: "Il est huit heures pile",
        promptAr: "الساعة الثامنة تماماً",
        emoji: "🕗",
        bank: ["o'clock", "eight", "is", "It"],
        answer: "It is eight o'clock",
        hint_fr: "Commence par « It is » suivi du chiffre « eight ».",
        hint_ar: "ابدأ بـ « It is » متبوعة بالرقم « eight »."
      },
      writing: {
        prompt_fr: "Écris en anglais : « Quelle heure est-il ? »",
        prompt_ar: "اكتب بالإنجليزية: « كم الساعة؟ »",
        answer: "What time is it",
        hint_fr: "Commence par « What time... »",
        hint_ar: "ابدأ بعبارة « What time... »"
      },
      speaking: [
        { en: "What time is it now?", fr: "Quelle heure est-il maintenant ?", ar: "كم الساعة الآن؟" },
        { en: "It is eight o'clock.", fr: "Il est huit heures.", ar: "الساعة الثامنة تماماً." },
        { en: "It is half past ten.", fr: "Il est dix heures et demie.", ar: "الساعة العاشرة والنصف." },
        { en: "School starts at nine o'clock.", fr: "L'école commence à neuf heures.", ar: "تبدأ المدرسة في الساعة التاسعة." },
        { en: "We eat lunch at noon.", fr: "Nous déjeunons à midi.", ar: "نتناول الغداء عند الظهر." }
      ]
    },
    "4.3": {
      vocab: [
        { emoji: "📚", en: "Do homework", fr: "Faire ses devoirs", ar: "أنجز واجباتي" },
        { emoji: "⚽", en: "Play football", fr: "Jouer au football", ar: "ألعب كرة القدم" },
        { emoji: "🎨", en: "Draw pictures", fr: "Dessiner des images", ar: "أرسم صوراً" },
        { emoji: "📖", en: "Read a story", fr: "Lire une histoire", ar: "أقرأ قصة" },
        { emoji: "🚲", en: "Ride a bike", fr: "Faire du vélo", ar: "أركب الدراجة" },
        { emoji: "🎵", en: "Listen to music", fr: "Écouter de la musique", ar: "أستمع إلى الموسيقى" },
        { emoji: "🎲", en: "Play games", fr: "Jouer à des jeux", ar: "ألعب ألعاباً" },
        { emoji: "🏡", en: "After school", fr: "Après l'école", ar: "بعد المدرسة" }
      ],
      odd: {
        question_fr: "Trouve l'intrus qui n'est pas une activité après l'école !",
        question_ar: "اكتشف الكلمة الدخيلة التي ليست نشاطاً بعد المدرسة!",
        items: [
          { en: "Do homework", fr: "Faire ses devoirs", ar: "أنجز واجباتي" },
          { en: "Play football", fr: "Jouer au football", ar: "ألعب كرة القدم" },
          { en: "Ride a bike", fr: "Faire du vélo", ar: "أركب الدراجة" },
          { en: "Toothbrush", fr: "Brosse à dents", ar: "فرشاة أسنان" }
        ],
        answer: "Toothbrush",
        hint_fr: "Trois expressions sont des activités de loisirs ou d'étude.",
        hint_ar: "ثلاث عبارات هي أنشطة ترفيهية أو دراسية.",
        explanation_fr: "« Toothbrush » est un objet de salle de bain, pas une activité.",
        explanation_ar: "كلمة « Toothbrush » أداة وليست نشاطاً."
      },
      grammarBuilder: {
        promptFr: "Je fais mes devoirs après l'école",
        promptAr: "أنجز واجباتي بعد المدرسة",
        emoji: "📚",
        bank: ["school", "after", "homework", "my", "do", "I"],
        answer: "I do my homework after school",
        hint_fr: "Commence par « I do my homework ».",
        hint_ar: "ابدأ بعبارة « I do my homework »."
      },
      writing: {
        prompt_fr: "Écris en anglais : « Je joue au football avec mes amis. »",
        prompt_ar: "اكتب بالإنجليزية: « ألعب كرة القدم مع أصدقائي. »",
        answer: "I play football with my friends",
        hint_fr: "Utilise : I play football + with my friends.",
        hint_ar: "استخدم: I play football + with my friends."
      },
      speaking: [
        { en: "After school, I do my homework.", fr: "Après l'école, je fais mes devoirs.", ar: "بعد المدرسة، أنجز واجباتي." },
        { en: "I like to play football.", fr: "J'aime jouer au football.", ar: "أحب لعب كرة القدم." },
        { en: "She reads a funny story.", fr: "Elle lit une histoire drôle.", ar: "هي تقرأ قصة مضحكة." },
        { en: "We ride our bikes in the park.", fr: "Nous faisons du vélo au parc.", ar: "نركب دراجاتنا في الحديقة." },
        { en: "I draw colorful pictures.", fr: "Je dessine des images colorées.", ar: "أرسم صوراً ملونة." }
      ]
    },
    "5.1": {
      vocab: [
        { emoji: "🗣️", en: "Head", fr: "La tête", ar: "الرأس" },
        { emoji: "👀", en: "Eyes", fr: "Les yeux", ar: "العينان" },
        { emoji: "👃", en: "Nose", fr: "Le nez", ar: "الأنف" },
        { emoji: "👄", en: "Mouth", fr: "La bouche", ar: "الفم" },
        { emoji: "👂", en: "Ears", fr: "Les oreilles", ar: "الأذنان" },
        { emoji: "✋", en: "Hands", fr: "Les mains", ar: "اليدان" },
        { emoji: "💪", en: "Arms", fr: "Les bras", ar: "الذراعان" },
        { emoji: "🦵", en: "Legs", fr: "Les jambes", ar: "الساقان" }
      ],
      odd: {
        question_fr: "Trouve l'intrus qui n'est pas une partie du corps !",
        question_ar: "اكتشف الكلمة الدخيلة التي ليست جزءاً من الجسم!",
        items: [
          { en: "Eyes", fr: "Yeux", ar: "العينان" },
          { en: "Hands", fr: "Mains", ar: "اليدان" },
          { en: "Legs", fr: "Jambes", ar: "الساقان" },
          { en: "Kitchen", fr: "Cuisine", ar: "مطبخ" }
        ],
        answer: "Kitchen",
        hint_fr: "Trois mots sont des parties du corps humain.",
        hint_ar: "ثلاث كلمات هي أجزاء من جسم الإنسان.",
        explanation_fr: "« Kitchen » est une pièce de la maison, pas une partie du corps.",
        explanation_ar: "كلمة « Kitchen » غرفة في المنزل وليست جزءاً من الجسم."
      },
      grammarBuilder: {
        promptFr: "J'ai deux yeux et deux mains",
        promptAr: "لدي عينان ويدان",
        emoji: "👀",
        bank: ["hands", "two", "and", "eyes", "two", "have", "I"],
        answer: "I have two eyes and two hands",
        hint_fr: "Commence par « I have two eyes ».",
        hint_ar: "ابدأ بعبارة « I have two eyes »."
      },
      writing: {
        prompt_fr: "Écris en anglais : « Je touche mon nez. »",
        prompt_ar: "اكتب بالإنجليزية: « ألمس أنفي. »",
        answer: "I touch my nose",
        hint_fr: "Utilise le verbe « touch » + « my nose ».",
        hint_ar: "استخدم الفعل « touch » + « my nose »."
      },
      speaking: [
        { en: "I have two eyes to see.", fr: "J'ai deux yeux pour voir.", ar: "لدي عينان لأرى بهما." },
        { en: "I listen with my ears.", fr: "J'écoute avec mes oreilles.", ar: "أستمع بأذنيّ." },
        { en: "Clap your hands together!", fr: "Tape dans tes mains !", ar: "صفّق بيديك!" },
        { en: "Touch your head and your nose.", fr: "Touche ta tête et ton nez.", ar: "المس رأسك وأنفك." },
        { en: "I run fast with my legs.", fr: "Je cours vite avec mes jambes.", ar: "أركض بسرعة بساقيّ." }
      ]
    },
    "5.2": {
      vocab: [
        { emoji: "☀️", en: "Sunny", fr: "Ensoleillé", ar: "مشمس" },
        { emoji: "🌧️", en: "Rainy", fr: "Pluvieux", ar: "ممطر" },
        { emoji: "❄️", en: "Cold", fr: "Froid", ar: "بارد" },
        { emoji: "🧥", en: "Coat", fr: "Un manteau", ar: "معطف" },
        { emoji: "👕", en: "T-shirt", fr: "Un tee-shirt", ar: "قميص صيفي" },
        { emoji: "👖", en: "Trousers", fr: "Un pantalon", ar: "سروال" },
        { emoji: "👟", en: "Shoes", fr: "Des chaussures", ar: "حذاء" },
        { emoji: "🧢", en: "Hat", fr: "Un chapeau / Une casquette", ar: "قبعة" }
      ],
      odd: {
        question_fr: "Trouve l'intrus (ni un vêtement ni un mot météo) !",
        question_ar: "اكتشف الكلمة الدخيلة (ليست لباساً ولا حالة طقس)!",
        items: [
          { en: "Coat", fr: "Manteau", ar: "معطف" },
          { en: "Sunny", fr: "Ensoleillé", ar: "مشمس" },
          { en: "Shoes", fr: "Chaussures", ar: "حذاء" },
          { en: "Brother", fr: "Frère", ar: "أخ" }
        ],
        answer: "Brother",
        hint_fr: "Trois mots concernent les habits et la météo.",
        hint_ar: "ثلاث كلمات تتعلق بالملابس والطقس.",
        explanation_fr: "« Brother » est un membre de la famille, pas un vêtement.",
        explanation_ar: "كلمة « Brother » فرد من العائلة وليست لباساً."
      },
      grammarBuilder: {
        promptFr: "Il fait froid, mets ton manteau",
        promptAr: "الجو بارد، ارتدِ معطفك",
        emoji: "🧥",
        bank: ["coat", "your", "wear", "cold,", "is", "It"],
        answer: "It is cold, wear your coat",
        hint_fr: "Commence par « It is cold, ».",
        hint_ar: "ابدأ بعبارة « It is cold, »."
      },
      writing: {
        prompt_fr: "Écris en anglais : « Aujourd'hui il fait beau (ensoleillé). »",
        prompt_ar: "اكتب بالإنجليزية: « اليوم الجو مشمس. »",
        answer: "Today it is sunny",
        hint_fr: "Utilise : Today + it is sunny.",
        hint_ar: "استخدم: Today + it is sunny."
      },
      speaking: [
        { en: "Today the weather is sunny.", fr: "Aujourd'hui le temps est ensoleillé.", ar: "اليوم الطقس مشمس." },
        { en: "I wear a T-shirt and a hat.", fr: "Je porte un tee-shirt et une casquette.", ar: "أرتدي قميصاً وقبعة." },
        { en: "When it is rainy, I take my coat.", fr: "Quand il pleut, je prends mon manteau.", ar: "عندما تمطر، آخذ معطفي." },
        { en: "Put on your blue shoes.", fr: "Mets tes chaussures bleues.", ar: "ارتدِ حذاءك الأزرق." },
        { en: "In winter, the weather is cold.", fr: "En hiver, il fait froid.", ar: "في الشتاء، يكون الطقس بارداً." }
      ]
    },
    "5.3": {
      vocab: [
        { emoji: "😊", en: "Happy", fr: "Heureux / Content", ar: "سعيد" },
        { emoji: "😢", en: "Sad", fr: "Triste", ar: "حزين" },
        { emoji: "😴", en: "Tired", fr: "Fatigué", ar: "متعب" },
        { emoji: "😋", en: "Hungry", fr: "Affamé (J'ai faim)", ar: "جائع" },
        { emoji: "🥤", en: "Thirsty", fr: "Assoiffé (J'ai soif)", ar: "عطشان" },
        { emoji: "🤩", en: "Excited", fr: "Enthousiaste / Excité", ar: "متحمس" },
        { emoji: "😨", en: "Scared", fr: "Effrayé / Peur", ar: "خائف" },
        { emoji: "😠", en: "Angry", fr: "En colère", ar: "غاضب" }
      ],
      odd: {
        question_fr: "Trouve l'intrus qui n'est pas une émotion !",
        question_ar: "اكتشف الكلمة الدخيلة التي ليست شعوراً!",
        items: [
          { en: "Happy", fr: "Heureux", ar: "سعيد" },
          { en: "Tired", fr: "Fatigué", ar: "متعب" },
          { en: "Excited", fr: "Enthousiaste", ar: "متحمس" },
          { en: "Bicycle", fr: "Vélo", ar: "دراجة" }
        ],
        answer: "Bicycle",
        hint_fr: "Trois mots décrivent comment on se sent.",
        hint_ar: "ثلاث كلمات تصف المشاعر والأحاسيس.",
        explanation_fr: "« Bicycle » est un moyen de transport, pas une émotion.",
        explanation_ar: "كلمة « Bicycle » وسيلة نقل وليست شعوراً."
      },
      grammarBuilder: {
        promptFr: "Je suis très heureux aujourd'hui",
        promptAr: "أنا سعيد جداً اليوم",
        emoji: "😊",
        bank: ["today", "happy", "very", "am", "I"],
        answer: "I am very happy today",
        hint_fr: "Commence par « I am very happy ».",
        hint_ar: "ابدأ بعبارة « I am very happy »."
      },
      writing: {
        prompt_fr: "Écris en anglais : « Comment te sens-tu ? »",
        prompt_ar: "اكتب بالإنجليزية: « كيف تشعر؟ »",
        answer: "How do you feel",
        hint_fr: "Utilise : How do you + feel.",
        hint_ar: "استخدم: How do you + feel."
      },
      speaking: [
        { en: "How do you feel today?", fr: "Comment te sens-tu aujourd'hui ?", ar: "كيف تشعر اليوم؟" },
        { en: "I am very happy!", fr: "Je suis très heureux !", ar: "أنا سعيد جداً!" },
        { en: "When I run, I feel thirsty.", fr: "Quand je cours, j'ai soif.", ar: "عندما أركض، أشعر بالعطش." },
        { en: "She is tired after sports.", fr: "Elle est fatiguée après le sport.", ar: "هي متعبة بعد الرياضة." },
        { en: "We are excited to learn English.", fr: "Nous sommes enthousiastes d'apprendre l'anglais.", ar: "نحن متحمسون لتعلم الإنجليزية." }
      ]
    },
    "6.1": {
      vocab: [
        { emoji: "🛏️", en: "Bedroom", fr: "La chambre", ar: "غرفة النوم" },
        { emoji: "🍳", en: "Kitchen", fr: "La cuisine", ar: "المطبخ" },
        { emoji: "🛋️", en: "Living room", fr: "Le salon", ar: "غرفة الجلوس" },
        { emoji: "🚿", en: "Bathroom", fr: "La salle de bain", ar: "الحمام" },
        { emoji: "🛌", en: "Bed", fr: "Un lit", ar: "سرير" },
        { emoji: "🪑", en: "Chair", fr: "Une chaise", ar: "كرسي" },
        { emoji: "🪵", en: "Table", fr: "Une table", ar: "طاولة" },
        { emoji: "🚪", en: "Door", fr: "Une porte", ar: "باب" }
      ],
      odd: {
        question_fr: "Trouve l'intrus qui n'est ni une pièce ni un meuble de la maison !",
        question_ar: "اكتشف الكلمة الدخيلة التي ليست غرفة ولا أثاثاً في المنزل!",
        items: [
          { en: "Bedroom", fr: "Chambre", ar: "غرفة النوم" },
          { en: "Kitchen", fr: "Cuisine", ar: "مطبخ" },
          { en: "Table", fr: "Table", ar: "طاولة" },
          { en: "Duck", fr: "Canard", ar: "بطة" }
        ],
        answer: "Duck",
        hint_fr: "Trois mots appartiennent à la maison.",
        hint_ar: "ثلاث كلمات تنتمي إلى المنزل.",
        explanation_fr: "« Duck » est un canard, pas une pièce de la maison.",
        explanation_ar: "كلمة « Duck » تعني بطة وليست في المنزل."
      },
      grammarBuilder: {
        promptFr: "Il y a un lit dans ma chambre",
        promptAr: "يوجد سرير في غرفتي",
        emoji: "🛏️",
        bank: ["bedroom", "my", "in", "bed", "a", "is", "There"],
        answer: "There is a bed in my bedroom",
        hint_fr: "Commence par « There is a bed ».",
        hint_ar: "ابدأ بعبارة « There is a bed »."
      },
      writing: {
        prompt_fr: "Écris en anglais : « Nous cuisinons dans la cuisine. »",
        prompt_ar: "اكتب بالإنجليزية: « نحن نطبخ في المطبخ. »",
        answer: "We cook in the kitchen",
        hint_fr: "Utilise : We cook + in the kitchen.",
        hint_ar: "استخدم: We cook + in the kitchen."
      },
      speaking: [
        { en: "I sleep in my bedroom.", fr: "Je dors dans ma chambre.", ar: "أنام في غرفة نومي." },
        { en: "There is a big table in the kitchen.", fr: "Il y a une grande table dans la cuisine.", ar: "توجد طاولة كبيرة في المطبخ." },
        { en: "We watch TV in the living room.", fr: "Nous regardons la télé dans le salon.", ar: "نشاهد التلفاز في غرفة الجلوس." },
        { en: "Please close the blue door.", fr: "S'il te plaît, ferme la porte bleue.", ar: "من فضلك أغلق الباب الأزرق." },
        { en: "There are four chairs around the table.", fr: "Il y a quatre chaises autour de la table.", ar: "توجد أربعة كراسي حول الطاولة." }
      ]
    },
    "6.2": {
      vocab: [
        { emoji: "🏫", en: "School", fr: "L'école", ar: "المدرسة" },
        { emoji: "🏥", en: "Hospital", fr: "L'hôpital", ar: "المستشفى" },
        { emoji: "🌳", en: "Park", fr: "Le parc", ar: "الحديقة" },
        { emoji: "📚", en: "Library", fr: "La bibliothèque", ar: "المكتبة" },
        { emoji: "🥖", en: "Bakery", fr: "La boulangerie", ar: "المخبز" },
        { emoji: "🛒", en: "Supermarket", fr: "Le supermarché", ar: "السوق الممتاز" },
        { emoji: "📮", en: "Post office", fr: "La poste", ar: "مكتب البريد" },
        { emoji: "🏙️", en: "Town", fr: "La ville", ar: "المدينة" }
      ],
      odd: {
        question_fr: "Trouve l'intrus qui n'est pas un lieu de la ville !",
        question_ar: "اكتشف الكلمة الدخيلة التي ليست مكاناً في المدينة!",
        items: [
          { en: "Hospital", fr: "Hôpital", ar: "مستشفى" },
          { en: "Library", fr: "Bibliothèque", ar: "مكتبة" },
          { en: "Bakery", fr: "Boulangerie", ar: "مخبز" },
          { en: "Pencil", fr: "Crayon", ar: "قلم رصاص" }
        ],
        answer: "Pencil",
        hint_fr: "Trois mots sont des bâtiments ou lieux de la ville.",
        hint_ar: "ثلاث كلمات هي أماكن في المدينة.",
        explanation_fr: "« Pencil » est un crayon, pas un lieu de la ville.",
        explanation_ar: "كلمة « Pencil » قلم رصاص وليست مكاناً في المدينة."
      },
      grammarBuilder: {
        promptFr: "Je lis des livres à la bibliothèque",
        promptAr: "أقرأ الكتب في المكتبة",
        emoji: "📚",
        bank: ["library", "the", "at", "books", "read", "I"],
        answer: "I read books at the library",
        hint_fr: "Commence par « I read books ».",
        hint_ar: "ابدأ بعبارة « I read books »."
      },
      writing: {
        prompt_fr: "Écris en anglais : « Nous achetons du pain à la boulangerie. »",
        prompt_ar: "اكتب بالإنجليزية: « نشتري الخبز من المخبز. »",
        answer: "We buy bread at the bakery",
        hint_fr: "Utilise : We buy bread + at the bakery.",
        hint_ar: "استخدم: We buy bread + at the bakery."
      },
      speaking: [
        { en: "My town is clean and nice.", fr: "Ma ville est propre et agréable.", ar: "مدينتي نظيفة وجميلة." },
        { en: "Children play in the park.", fr: "Les enfants jouent dans le parc.", ar: "يلعب الأطفال في الحديقة." },
        { en: "Doctors work at the hospital.", fr: "Les médecins travaillent à l'hôpital.", ar: "يعمل الأطباء في المستشفى." },
        { en: "We read quiet books in the library.", fr: "Nous lisons des livres au calme à la bibliothèque.", ar: "نقرأ الكتب بهدوء في المكتبة." },
        { en: "I buy fresh bread at the bakery.", fr: "J'achète du pain frais à la boulangerie.", ar: "أشتري الخبز الطازج من المخبز." }
      ]
    },
    "6.3": {
      vocab: [
        { emoji: "📦", en: "In", fr: "Dans", ar: "في / داخل" },
        { emoji: "🔛", en: "On", fr: "Sur", ar: "على / فوق" },
        { emoji: "⬇️", en: "Under", fr: "Sous", ar: "تحت" },
        { emoji: "↔️", en: "Next to", fr: "À côté de", ar: "بجانب" },
        { emoji: "⬅️", en: "Turn left", fr: "Tourne à gauche", ar: "اتجه يساراً" },
        { emoji: "➡️", en: "Turn right", fr: "Tourne à droite", ar: "اتجه يميناً" },
        { emoji: "⬆️", en: "Go straight", fr: "Va tout droit", ar: "سر مباشرة" },
        { emoji: "🧭", en: "Between", fr: "Entre", ar: "بين" }
      ],
      odd: {
        question_fr: "Trouve l'intrus qui n'indique pas une position ou direction !",
        question_ar: "اكتشف الكلمة الدخيلة التي لا تدل على مكان أو اتجاه!",
        items: [
          { en: "Under", fr: "Sous", ar: "تحت" },
          { en: "Turn left", fr: "Tourne à gauche", ar: "اتجه يساراً" },
          { en: "Next to", fr: "À côté de", ar: "بجانب" },
          { en: "Strawberry", fr: "Fraise", ar: "فراولة" }
        ],
        answer: "Strawberry",
        hint_fr: "Trois expressions servent à situer ou diriger quelqu'un.",
        hint_ar: "ثلاث عبارات تُستخدم لتحديد المكان أو الاتجاه.",
        explanation_fr: "« Strawberry » est un fruit, pas une préposition.",
        explanation_ar: "كلمة « Strawberry » فاكهة وليست اتجاهاً."
      },
      grammarBuilder: {
        promptFr: "Le chat est sous la table",
        promptAr: "القطة تحت الطاولة",
        img: "assets/vocab_cat.png",
        bank: ["table", "the", "under", "is", "cat", "The"],
        answer: "The cat is under the table",
        hint_fr: "Place « under » (sous) avant « the table ».",
        hint_ar: "ضع « under » (تحت) قبل « the table »."
      },
      writing: {
        prompt_fr: "Écris en anglais : « Va tout droit et tourne à droite. »",
        prompt_ar: "اكتب بالإنجليزية: « سر مباشرة واتجه يميناً. »",
        answer: "Go straight and turn right",
        hint_fr: "Utilise : Go straight + and turn right.",
        hint_ar: "استخدم: Go straight + and turn right."
      },
      speaking: [
        { en: "The book is on the table.", fr: "Le livre est sur la table.", ar: "الكتاب على الطاولة." },
        { en: "The cat is under the chair.", fr: "Le chat est sous la chaise.", ar: "القطة تحت الكرسي." },
        { en: "The park is next to the school.", fr: "Le parc est à côté de l'école.", ar: "الحديقة بجانب المدرسة." },
        { en: "Go straight and turn left.", fr: "Va tout droit et tourne à gauche.", ar: "سر مباشرة واتجه يساراً." },
        { en: "The bakery is between the bank and the park.", fr: "La boulangerie est entre la banque et le parc.", ar: "المخبز بين البنك والحديقة." }
      ]
    },

    // --- NIVEAU 3 : Vocabulary • Listening • Speaking • Writing • Reading • Grammar ---
    "7.1": {
      vocab: [
        { emoji: "👩‍🏫", en: "Teacher", fr: "Un(e) enseignant(e)", ar: "معلم / معلمة" },
        { emoji: "👩‍⚕️", en: "Doctor", fr: "Un médecin", ar: "طبيب / طبيبة" },
        { emoji: "👨‍🚒", en: "Firefighter", fr: "Un pompier", ar: "رجل إطفاء" },
        { emoji: "👨‍🍳", en: "Chef", fr: "Un cuisinier", ar: "طباخ" },
        { emoji: "👩‍✈️", en: "Pilot", fr: "Un pilote", ar: "طيار" },
        { emoji: "👷", en: "Engineer", fr: "Un ingénieur", ar: "مهندس" },
        { emoji: "👮", en: "Police officer", fr: "Un policier", ar: "شرطي" },
        { emoji: "🧑‍🌾", en: "Farmer", fr: "Un agriculteur", ar: "فلاح" }
      ],
      odd: {
        question_fr: "Trouve l'intrus qui n'est pas un métier !",
        question_ar: "اكتشف الكلمة الدخيلة التي ليست مهنة!",
        items: [
          { en: "Doctor", fr: "Médecin", ar: "طبيب" },
          { en: "Pilot", fr: "Pilote", ar: "طيار" },
          { en: "Teacher", fr: "Enseignant", ar: "معلم" },
          { en: "Sunday", fr: "Dimanche", ar: "الأحد" }
        ],
        answer: "Sunday",
        hint_fr: "Trois mots désignent des professions.",
        hint_ar: "ثلاث كلمات تدل على مهن ووظائف.",
        explanation_fr: "« Sunday » est un jour de la semaine, pas un métier.",
        explanation_ar: "كلمة « Sunday » يوم من الأسبوع وليست مهنة."
      },
      grammarRule: {
        title_fr: "Grammaire : parler d’un métier",
        title_ar: "القواعد: التحدث عن المهن",
        text_fr: "Quand on dit <strong>he</strong> ou <strong>she</strong>, on ajoute <strong>-s</strong> au verbe.",
        text_ar: "مع <strong>he</strong> أو <strong>she</strong> نضيف <strong>-s</strong> إلى الفعل.",
        exampleEn: "A pilot flies planes.",
        exampleFr: "Un pilote conduit des avions.",
        exampleAr: "الطيار يقود الطائرات.",
        board: ""
      },
      grammarBuilder: {
        promptFr: "Le médecin aide les malades à l'hôpital",
        promptAr: "الطبيب يساعد المرضى في المستشفى",
        emoji: "👩‍⚕️",
        bank: ["hospital", "the", "at", "people", "helps", "doctor", "The"],
        answer: "The doctor helps people at the hospital",
        hint_fr: "Commence par « The doctor helps ».",
        hint_ar: "ابدأ بعبارة « The doctor helps »."
      },
      writing: {
        prompt_fr: "Écris en anglais : « Je veux devenir ingénieur. »",
        prompt_ar: "اكتب بالإنجليزية: « أريد أن أصبح مهندساً. »",
        answer: "I want to be an engineer",
        hint_fr: "Utilise : I want to be + an engineer.",
        hint_ar: "استخدم: I want to be + an engineer."
      },
      reading: {
        passage: "Sarah is a firefighter. Every day, she wears a yellow helmet and drives a big red truck. She helps people and keeps the town safe.",
        question_fr: "Que conduit Sarah chaque jour ?",
        question_ar: "ماذا تقود سارة كل يوم؟",
        options: [
          { en: "A big red truck", fr: "Un grand camion rouge", ar: "شاحنة حمراء كبيرة" },
          { en: "A blue bicycle", fr: "Un vélo bleu", ar: "دراجة زرقاء" },
          { en: "A small boat", fr: "Un petit bateau", ar: "قارب صغير" }
        ],
        answer: "A big red truck"
      },
      speaking: [
        { en: "A teacher helps students learn.", fr: "Un enseignant aide les élèves à apprendre.", ar: "المعلم يساعد التلاميذ على التعلم." },
        { en: "The chef cooks delicious meals.", fr: "Le chef cuisine de délicieux repas.", ar: "الطباخ يطبخ وجبات لذيذة." },
        { en: "A firefighter is very brave.", fr: "Un pompier est très courageux.", ar: "رجل الإطفاء شجاع جداً." },
        { en: "My uncle is a pilot.", fr: "Mon oncle est pilote.", ar: "عمي طيار." },
        { en: "When I grow up, I want to be a doctor.", fr: "Quand je serai grand, je veux être médecin.", ar: "عندما أكبر، أريد أن أصبح طبيباً." }
      ]
    },
    "7.2": {
      vocab: [
        { emoji: "🏊", en: "Swimming", fr: "La natation", ar: "السباحة" },
        { emoji: "🎨", en: "Painting", fr: "La peinture", ar: "الرسم والتلوين" },
        { emoji: "🎸", en: "Playing guitar", fr: "Jouer de la guitare", ar: "العزف على الغيتار" },
        { emoji: "💻", en: "Coding", fr: "La programmation", ar: "البرمجة" },
        { emoji: "♟️", en: "Playing chess", fr: "Jouer aux échecs", ar: "لعب الشطرنج" },
        { emoji: "🎤", en: "Singing", fr: "Le chant", ar: "الغناء" },
        { emoji: "📷", en: "Photography", fr: "La photographie", ar: "التصوير" },
        { emoji: "🤸", en: "Gymnastics", fr: "La gymnastique", ar: "الجمباز" }
      ],
      odd: {
        question_fr: "Trouve l'intrus qui n'est pas un loisir ou un talent !",
        question_ar: "اكتشف الكلمة الدخيلة التي ليست هواية أو موهبة!",
        items: [
          { en: "Swimming", fr: "Natation", ar: "السباحة" },
          { en: "Painting", fr: "Peinture", ar: "الرسم" },
          { en: "Coding", fr: "Programmation", ar: "البرمجة" },
          { en: "Hospital", fr: "Hôpital", ar: "مستشفى" }
        ],
        answer: "Hospital",
        hint_fr: "Trois mots sont des activités artistiques, sportives ou numériques.",
        hint_ar: "ثلاث كلمات هي أنشطة فنية أو رياضية أو رقمية.",
        explanation_fr: "« Hospital » est un bâtiment, pas un loisir.",
        explanation_ar: "كلمة « Hospital » مبنى وليست هواية."
      },
      grammarRule: {
        title_fr: "Grammaire : Exprimer un talent avec CAN / CAN'T",
        title_ar: "القواعد: التعبير عن القدرة باستخدام CAN / CAN'T",
        text_fr: "Pour dire ce que tu sais faire, utilise <strong>I can + verbe</strong>. Pour ce que tu ne sais pas faire : <strong>I can't + verbe</strong>.",
        text_ar: "للتعبير عما تستطيع فعله استخدم <strong>I can + فعل</strong>، ولما لا تستطيع: <strong>I can't + فعل</strong>.",
        exampleEn: "I can swim, but I can't play guitar.",
        exampleFr: "Je sais nager, mais je ne sais pas jouer de la guitare.",
        exampleAr: "أستطيع السباحة، لكن لا أستطيع العزف على الغيتار.",
        board: "🏊 I can swim • 🎸 I can't play guitar"
      },
      grammarBuilder: {
        promptFr: "Je sais très bien nager et peindre",
        promptAr: "أستطيع السباحة والرسم جيداً جداً",
        emoji: "🎨",
        bank: ["well", "very", "paint", "and", "swim", "can", "I"],
        answer: "I can swim and paint very well",
        hint_fr: "Commence par « I can swim and paint ».",
        hint_ar: "ابدأ بعبارة « I can swim and paint »."
      },
      writing: {
        prompt_fr: "Écris en anglais : « Mon loisir préféré est la peinture. »",
        prompt_ar: "اكتب بالإنجليزية: « هوايتي المفضلة هي الرسم. »",
        answer: "My favorite hobby is painting",
        hint_fr: "Utilise : My favorite hobby + is painting.",
        hint_ar: "استخدم: My favorite hobby + is painting."
      },
      reading: {
        passage: "Adam loves music and technology. He can play the guitar and he can write simple computer games, but he cannot swim yet.",
        question_fr: "Que sait faire Adam ?",
        question_ar: "ماذا يستطيع آدم أن يفعل؟",
        options: [
          { en: "Play the guitar and code games", fr: "Jouer de la guitare et coder des jeux", ar: "العزف على الغيتار وبرمجة الألعاب" },
          { en: "Swim across the ocean", fr: "Nager dans l'océan", ar: "السباحة في المحيط" },
          { en: "Fly an airplane", fr: "Piloter un avion", ar: "قيادة طائرة" }
        ],
        answer: "Play the guitar and code games"
      },
      speaking: [
        { en: "My favorite hobby is painting.", fr: "Mon loisir préféré est la peinture.", ar: "هوايتي المفضلة هي الرسم." },
        { en: "I can swim very fast.", fr: "Je sais nager très vite.", ar: "أستطيع السباحة بسرعة كبيرة." },
        { en: "Can you play chess?", fr: "Sais-tu jouer aux échecs ?", ar: "هل تستطيع لعب الشطرنج؟" },
        { en: "She sings beautiful songs.", fr: "Elle chante de belles chansons.", ar: "هي تغني أغاني جميلة." },
        { en: "We enjoy coding on the computer.", fr: "Nous aimons programmer sur l'ordinateur.", ar: "نستمتع بالبرمجة على الحاسوب." }
      ]
    },
    "7.3": {
      vocab: [
        { emoji: "🪪", en: "My name is", fr: "Je m'appelle", ar: "اسمي هو" },
        { emoji: "🎂", en: "Years old", fr: "Ans (âge)", ar: "سنة (للعمر)" },
        { emoji: "🌍", en: "Country", fr: "Le pays", ar: "البلد" },
        { emoji: "🏙️", en: "City", fr: "La ville", ar: "المدينة" },
        { emoji: "🤝", en: "Nice to meet you", fr: "Enchanté(e)", ar: "تشرفت بمعرفتك" },
        { emoji: "🗣️", en: "Speak languages", fr: "Parler des langues", ar: "أتحدث لغات" },
        { emoji: "🧑‍🤝‍🧑", en: "Best friend", fr: "Meilleur(e) ami(e)", ar: "أفضل صديق" },
        { emoji: "🏫", en: "Grade five", fr: "5ème année primaire", ar: "الصف الخامس ابتدائي" }
      ],
      odd: {
        question_fr: "Trouve l'intrus qui ne sert pas à se présenter !",
        question_ar: "اكتشف الكلمة الدخيلة التي لا تُستخدم للتعريف بالنفس!",
        items: [
          { en: "My name is", fr: "Je m'appelle", ar: "اسمي" },
          { en: "Nice to meet you", fr: "Enchanté", ar: "سعيد بلقائك" },
          { en: "Best friend", fr: "Meilleur ami", ar: "أفضل صديق" },
          { en: "Carrot", fr: "Carotte", ar: "جزرة" }
        ],
        answer: "Carrot",
        hint_fr: "Trois expressions servent à présenter quelqu'un.",
        hint_ar: "ثلاث عبارات تُستخدم للتعريف بالأشخاص.",
        explanation_fr: "« Carrot » est un légume, pas une formule de présentation.",
        explanation_ar: "كلمة « Carrot » خضار وليست عبارة تعارف."
      },
      grammarRule: {
        title_fr: "Grammaire : Se présenter et présenter un ami (I am / He is / She is)",
        title_ar: "القواعد: تقديم النفس وتقديم صديق (I am / He is / She is)",
        text_fr: "Pour parler de toi : <strong>I am 10 years old.</strong> Pour présenter un(e) ami(e) : <strong>This is my friend. She is from Morocco.</strong>",
        text_ar: "للحديث عن نفسك: <strong>I am 10 years old.</strong> ولتقديم صديق: <strong>This is my friend. She is from Morocco.</strong>",
        exampleEn: "This is my friend Sami. He is ten.",
        exampleFr: "Voici mon ami Sami. Il a dix ans.",
        exampleAr: "هذا صديقي سامي. عمره عشر سنوات.",
        board: "🤝 \"This is my friend. Nice to meet you!\""
      },
      grammarBuilder: {
        promptFr: "Je suis en cinquième année et je parle anglais",
        promptAr: "أنا في الصف الخامس وأتحدث الإنجليزية",
        emoji: "🪪",
        bank: ["English", "speak", "I", "and", "five", "grade", "in", "am", "I"],
        answer: "I am in grade five and I speak English",
        hint_fr: "Commence par « I am in grade five ».",
        hint_ar: "ابدأ بعبارة « I am in grade five »."
      },
      writing: {
        prompt_fr: "Écris en anglais : « Enchanté de te rencontrer ! »",
        prompt_ar: "اكتب بالإنجليزية: « سعيد بلقائك! »",
        answer: "Nice to meet you",
        hint_fr: "Utilise : Nice to + meet you.",
        hint_ar: "استخدم: Nice to + meet you."
      },
      reading: {
        passage: "Hello! My name is Yasmine. I am ten years old and I live in Meknes. I speak Arabic, French, and English. This is my best friend Lina.",
        question_fr: "Quelles langues parle Yasmine ?",
        question_ar: "ما اللغات التي تتحدثها ياسمين؟",
        options: [
          { en: "Arabic, French, and English", fr: "Arabe, français et anglais", ar: "العربية والفرنسية والإنجليزية" },
          { en: "Only Spanish", fr: "Seulement espagnol", ar: "الإسبانية فقط" },
          { en: "Only Japanese", fr: "Seulement japonais", ar: "اليابانية فقط" }
        ],
        answer: "Arabic, French, and English"
      },
      speaking: [
        { en: "Hello! My name is Lina.", fr: "Bonjour ! Je m'appelle Lina.", ar: "مرحباً! اسمي لينا." },
        { en: "I am ten years old.", fr: "J'ai dix ans.", ar: "عمري عشر سنوات." },
        { en: "I live in a beautiful city.", fr: "J'habite dans une belle ville.", ar: "أعيش في مدينة جميلة." },
        { en: "This is my best friend Sami.", fr: "Voici mon meilleur ami Sami.", ar: "هذا أفضل صديق لي سامي." },
        { en: "Nice to meet you! Let's be friends.", fr: "Enchanté ! Soyons amis.", ar: "تشرفت بمعرفتك! لنكن أصدقاء." }
      ]
    },
    "8.1": {
      vocab: [
        { emoji: "🥗", en: "Vegetables", fr: "Les légumes", ar: "الخضروات" },
        { emoji: "🍎", en: "Fresh fruit", fr: "Les fruits frais", ar: "الفواكه الطازجة" },
        { emoji: "💧", en: "Water", fr: "De l'eau", ar: "الماء" },
        { emoji: "🍳", en: "Breakfast", fr: "Le petit-déjeuner", ar: "الفطور" },
        { emoji: "🍲", en: "Lunch", fr: "Le déjeuner", ar: "الغداء" },
        { emoji: "🍽️", en: "Dinner", fr: "Le dîner", ar: "العشاء" },
        { emoji: "🐟", en: "Fish", fr: "Du poisson", ar: "السمك" },
        { emoji: "💪", en: "Healthy", fr: "Sain / Bon pour la santé", ar: "صحي" }
      ],
      odd: {
        question_fr: "Trouve l'intrus qui n'est pas lié aux repas ou aliments sains !",
        question_ar: "اكتشف الكلمة الدخيلة التي لا تتعلق بالوجبات أو الطعام الصحي!",
        items: [
          { en: "Vegetables", fr: "Légumes", ar: "خضروات" },
          { en: "Breakfast", fr: "Petit-déjeuner", ar: "فطور" },
          { en: "Water", fr: "Eau", ar: "ماء" },
          { en: "Train", fr: "Train", ar: "قطار" }
        ],
        answer: "Train",
        hint_fr: "Trois mots concernent la nourriture saine et les repas.",
        hint_ar: "ثلاث كلمات تتعلق بالطعام الصحي والوجبات.",
        explanation_fr: "« Train » est un transport, pas un aliment.",
        explanation_ar: "كلمة « Train » وسيلة نقل وليست طعاماً."
      },
      grammarRule: {
        title_fr: "Grammaire : Donner un conseil santé avec SHOULD",
        title_ar: "القواعد: إعطاء نصيحة صحية باستخدام SHOULD",
        text_fr: "Pour conseiller une bonne habitude alimentaire, utilise <strong>You should + verbe</strong> : <strong>You should eat fruit and vegetables.</strong>",
        text_ar: "لتقديم نصيحة صحية مفيدة استخدم <strong>You should + فعل</strong>: <strong>You should eat fruit and vegetables.</strong>",
        exampleEn: "You should drink plenty of water.",
        exampleFr: "Tu devrais boire beaucoup d'eau.",
        exampleAr: "يجب أن تشرب الكثير من الماء.",
        board: "🥗💧 \"You should eat healthy food!\""
      },
      grammarBuilder: {
        promptFr: "Nous devrions manger des fruits et légumes sains",
        promptAr: "يجب أن نأكل فواكه وخضروات صحية",
        emoji: "🥗",
        bank: ["vegetables", "and", "fruit", "healthy", "eat", "should", "We"],
        answer: "We should eat healthy fruit and vegetables",
        hint_fr: "Commence par « We should eat ».",
        hint_ar: "ابدأ بعبارة « We should eat »."
      },
      writing: {
        prompt_fr: "Écris en anglais : « Je bois de l'eau chaque jour. »",
        prompt_ar: "اكتب بالإنجليزية: « أشرب الماء كل يوم. »",
        answer: "I drink water every day",
        hint_fr: "Utilise : I drink water + every day.",
        hint_ar: "استخدم: I drink water + every day."
      },
      reading: {
        passage: "To stay strong and healthy, Omar eats eggs and fruit for breakfast. For lunch, he eats grilled fish with vegetables and drinks fresh water.",
        question_fr: "Que mange Omar au déjeuner ?",
        question_ar: "ماذا يتناول عمر في وجبة الغداء؟",
        options: [
          { en: "Grilled fish with vegetables", fr: "Du poisson grillé avec des légumes", ar: "سمك مشوي مع خضروات" },
          { en: "Only candy and soda", fr: "Seulement des bonbons et du soda", ar: "الحلوى والمشروبات الغازية فقط" },
          { en: "Nothing at all", fr: "Rien du tout", ar: "لا شيء إطلاقاً" }
        ],
        answer: "Grilled fish with vegetables"
      },
      speaking: [
        { en: "Healthy food gives us energy.", fr: "La nourriture saine nous donne de l'énergie.", ar: "الطعام الصحي يمنحنا الطاقة." },
        { en: "I eat fruit and vegetables every day.", fr: "Je mange des fruits et légumes chaque jour.", ar: "آكل الفواكه والخضروات كل يوم." },
        { en: "Drink water instead of sugary drinks.", fr: "Bois de l'eau plutôt que des boissons sucrées.", ar: "اشرب الماء بدلاً من المشروبات السكرية." },
        { en: "Breakfast is an important meal.", fr: "Le petit-déjeuner est un repas important.", ar: "الفطور وجبة مهمة." },
        { en: "You should eat fish and salad for lunch.", fr: "Tu devrais manger du poisson et de la salade au déjeuner.", ar: "ينبغي أن تأكل السمك والسلطة في الغداء." }
      ]
    },
    "8.2": {
      vocab: [
        { emoji: "🛒", en: "Market", fr: "Le marché", ar: "السوق" },
        { emoji: "🧺", en: "Basket", fr: "Un panier", ar: "سلة" },
        { emoji: "🏷️", en: "Price", fr: "Le prix", ar: "السعر" },
        { emoji: "💰", en: "Money", fr: "L'argent", ar: "النقود" },
        { emoji: "🛍️", en: "Buy", fr: "Acheter", ar: "يشتري" },
        { emoji: "⚖️", en: "Kilo", fr: "Un kilo", ar: "كيلوغرام" },
        { emoji: "🍊", en: "Oranges", fr: "Des oranges", ar: "برتقال" },
        { emoji: "💵", en: "How much is it?", fr: "Combien ça coûte ?", ar: "كم ثمنه؟" }
      ],
      odd: {
        question_fr: "Trouve l'intrus qui n'est pas lié aux courses au marché !",
        question_ar: "اكتشف الكلمة الدخيلة التي لا تتعلق بالتسوق في السوق!",
        items: [
          { en: "Basket", fr: "Panier", ar: "سلة" },
          { en: "Price", fr: "Prix", ar: "سعر" },
          { en: "Buy", fr: "Acheter", ar: "يشتري" },
          { en: "Bedroom", fr: "Chambre", ar: "غرفة نوم" }
        ],
        answer: "Bedroom",
        hint_fr: "Trois mots sont utilisés quand on fait des achats.",
        hint_ar: "ثلاث كلمات تُستخدم عند التسوق والشراء.",
        explanation_fr: "« Bedroom » est une chambre à coucher, pas un mot du marché.",
        explanation_ar: "كلمة « Bedroom » غرفة نوم وليست من مفردات السوق."
      },
      grammarRule: {
        title_fr: "Grammaire : Demander poliment au marché (I would like...)",
        title_ar: "القواعد: الطلب بأدب في السوق (I would like...)",
        text_fr: "Au marché, pour demander quelque chose poliment, dis : <strong>I would like two kilos of apples, please.</strong>",
        text_ar: "في السوق، لطلب شيء بأدب قل: <strong>I would like two kilos of apples, please.</strong>",
        exampleEn: "How much is a kilo of oranges?",
        exampleFr: "Combien coûte un kilo d'oranges ?",
        exampleAr: "كم سعر كيلوغرام من البرتقال؟",
        board: "🛒 \"I would like some oranges, please.\""
      },
      grammarBuilder: {
        promptFr: "Je voudrais acheter un kilo d'oranges",
        promptAr: "أودّ شراء كيلوغرام من البرتقال",
        emoji: "🍊",
        bank: ["oranges", "of", "kilo", "a", "buy", "to", "like", "would", "I"],
        answer: "I would like to buy a kilo of oranges",
        hint_fr: "Commence par « I would like to buy ».",
        hint_ar: "ابدأ بعبارة « I would like to buy »."
      },
      writing: {
        prompt_fr: "Écris en anglais : « Combien ça coûte ? »",
        prompt_ar: "اكتب بالإنجليزية: « كم ثمنه؟ »",
        answer: "How much is it",
        hint_fr: "Utilise : How much + is it.",
        hint_ar: "استخدم: How much + is it."
      },
      reading: {
        passage: "On Saturday morning, Karim goes to the market with his mother. They put fresh apples, tomatoes, and bread in their big basket.",
        question_fr: "Quand Karim va-t-il au marché ?",
        question_ar: "متى يذهب كريم إلى السوق؟",
        options: [
          { en: "On Saturday morning", fr: "Le samedi matin", ar: "صباح يوم السبت" },
          { en: "At midnight", fr: "À minuit", ar: "في منتصف الليل" },
          { en: "On Tuesday night", fr: "Le mardi soir", ar: "مساء الثلاثاء" }
        ],
        answer: "On Saturday morning"
      },
      speaking: [
        { en: "Good morning! How much is it?", fr: "Bonjour ! Combien ça coûte ?", ar: "صباح الخير! كم ثمنه؟" },
        { en: "I would like a kilo of apples, please.", fr: "Je voudrais un kilo de pommes, s'il vous plaît.", ar: "أودّ كيلوغراماً من التفاح من فضلك." },
        { en: "Put the fresh fruit in the basket.", fr: "Mets les fruits frais dans le panier.", ar: "ضع الفواكه الطازجة في السلة." },
        { en: "The price is very fair.", fr: "Le prix est très raisonnable.", ar: "السعر مناسب جداً." },
        { en: "Thank you! Here is the money.", fr: "Merci ! Voici l'argent.", ar: "شكراً! تفضل النقود." }
      ]
    },
    "8.3": {
      vocab: [
        { emoji: "🌍", en: "Planet Earth", fr: "La planète Terre", ar: "كوكب الأرض" },
        { emoji: "🌳", en: "Plant trees", fr: "Planter des arbres", ar: "نزرع الأشجار" },
        { emoji: "♻️", en: "Recycle", fr: "Recycler", ar: "إعادة التدوير" },
        { emoji: "🚰", en: "Save water", fr: "Économiser l'eau", ar: "نحافظ على الماء" },
        { emoji: "🗑️", en: "Trash bin", fr: "La poubelle", ar: "سلة المهملات" },
        { emoji: "🌱", en: "Nature", fr: "La nature", ar: "الطبيعة" },
        { emoji: "✨", en: "Clean", fr: "Propre", ar: "نظيف" },
        { emoji: "🛡️", en: "Protect", fr: "Protéger", ar: "يحمي" }
      ],
      odd: {
        question_fr: "Trouve l'intrus qui n'est pas lié à la protection de l'environnement !",
        question_ar: "اكتشف الكلمة الدخيلة التي لا تتعلق بحماية البيئة!",
        items: [
          { en: "Recycle", fr: "Recycler", ar: "إعادة التدوير" },
          { en: "Plant trees", fr: "Planter des arbres", ar: "زراعة الأشجار" },
          { en: "Save water", fr: "Économiser l'eau", ar: "توفير الماء" },
          { en: "Shoes", fr: "Chaussures", ar: "حذاء" }
        ],
        answer: "Shoes",
        hint_fr: "Trois actions protègent la planète Terre.",
        hint_ar: "ثلاثة أفعال تحمي كوكب الأرض.",
        explanation_fr: "« Shoes » sont des chaussures, pas un geste écologique.",
        explanation_ar: "كلمة « Shoes » حذاء وليست عملاً بيئياً."
      },
      grammarRule: {
        title_fr: "Grammaire : Protéger la nature avec MUST / MUSTN'T",
        title_ar: "القواعد: حماية الطبيعة باستخدام MUST / MUSTN'T",
        text_fr: "Pour une règle importante : <strong>We must protect nature</strong> (Nous devons protéger la nature) et <strong>We mustn't throw trash</strong> (Nous ne devons pas jeter de déchets).",
        text_ar: "للقواعد المهمة: <strong>We must protect nature</strong> (يجب أن نحمي الطبيعة) و <strong>We mustn't throw trash</strong> (لا يجب أن نرمي النفايات).",
        exampleEn: "We must keep our planet clean.",
        exampleFr: "Nous devons garder notre planète propre.",
        exampleAr: "يجب أن نحافظ على نظافة كوكبنا.",
        board: "🌍♻️ \"We must protect nature!\""
      },
      grammarBuilder: {
        promptFr: "Nous devons recycler et planter plus d'arbres",
        promptAr: "يجب أن نعيد التدوير ونزرع المزيد من الأشجار",
        emoji: "🌳",
        bank: ["trees", "more", "plant", "and", "recycle", "must", "We"],
        answer: "We must recycle and plant more trees",
        hint_fr: "Commence par « We must recycle ».",
        hint_ar: "ابدأ بعبارة « We must recycle »."
      },
      writing: {
        prompt_fr: "Écris en anglais : « Nous devons économiser l'eau. »",
        prompt_ar: "اكتب بالإنجليزية: « يجب أن نحافظ على الماء. »",
        answer: "We must save water",
        hint_fr: "Utilise : We must + save water.",
        hint_ar: "استخدم: We must + save water."
      },
      reading: {
        passage: "Our school has an eco-club. Every Friday, students water the garden, plant young trees, and put paper and plastic in the recycling bins.",
        question_fr: "Que font les élèves chaque vendredi dans l'éco-club ?",
        question_ar: "ماذا يفعل التلاميذ كل يوم جمعة في النادي البيئي؟",
        options: [
          { en: "Water the garden and recycle", fr: "Arrosent le jardin et recyclent", ar: "يسقون الحديقة ويعيدون التدوير" },
          { en: "Sleep in class", fr: "Dorment en classe", ar: "ينامون في القسم" },
          { en: "Travel by airplane", fr: "Voyagent en avion", ar: "يسافرون بالطائرة" }
        ],
        answer: "Water the garden and recycle"
      },
      speaking: [
        { en: "We must protect planet Earth.", fr: "Nous devons protéger la planète Terre.", ar: "يجب أن نحمي كوكب الأرض." },
        { en: "Let's plant trees in the park.", fr: "Plantons des arbres dans le parc.", ar: "لنزرع الأشجار في الحديقة." },
        { en: "Always put trash in the bin.", fr: "Mets toujours les déchets dans la poubelle.", ar: "ضع النفايات دائماً في السلة." },
        { en: "Save water when you brush your teeth.", fr: "Économise l'eau quand tu te brosses les dents.", ar: "وفّر الماء عندما تفرّش أسنانك." },
        { en: "Recycling helps keep nature clean.", fr: "Le recyclage aide à garder la nature propre.", ar: "إعادة التدوير تساعد في إبقاء الطبيعة نظيفة." }
      ]
    },
    "9.1": {
      vocab: [
        { emoji: "✈️", en: "Plane", fr: "Un avion", ar: "طائرة" },
        { emoji: "🚆", en: "Train", fr: "Un train", ar: "قطار" },
        { emoji: "🚌", en: "Bus", fr: "Un bus", ar: "حافلة" },
        { emoji: "🚲", en: "Bicycle", fr: "Un vélo", ar: "دراجة" },
        { emoji: "🚢", en: "Boat", fr: "Un bateau", ar: "سفينة / قارب" },
        { emoji: "🚗", en: "Car", fr: "Une voiture", ar: "سيارة" },
        { emoji: "🚉", en: "Station", fr: "La gare / station", ar: "محطة" },
        { emoji: "🛫", en: "Airport", fr: "L'aéroport", ar: "المطار" }
      ],
      odd: {
        question_fr: "Trouve l'intrus qui n'est pas un moyen de transport !",
        question_ar: "اكتشف الكلمة الدخيلة التي ليست وسيلة نقل!",
        items: [
          { en: "Plane", fr: "Avion", ar: "طائرة" },
          { en: "Train", fr: "Train", ar: "قطار" },
          { en: "Boat", fr: "Bateau", ar: "قارب" },
          { en: "Cheese", fr: "Fromage", ar: "جبن" }
        ],
        answer: "Cheese",
        hint_fr: "Trois mots permettent de voyager.",
        hint_ar: "ثلاث كلمات هي وسائل للسفر والتنقل.",
        explanation_fr: "« Cheese » est un aliment, pas un transport.",
        explanation_ar: "كلمة « Cheese » طعام وليست وسيلة نقل."
      },
      grammarRule: {
        title_fr: "Grammaire : Dire comment on voyage avec BY + transport",
        title_ar: "القواعد: كيف نسافر باستخدام BY + وسيلة النقل",
        text_fr: "En anglais, on utilise la préposition <strong>by</strong> devant le moyen de transport : <strong>by train</strong>, <strong>by plane</strong>, <strong>by bus</strong> (mais <strong>on foot</strong> à pied).",
        text_ar: "في الإنجليزية نستخدم حرف الجر <strong>by</strong> قبل وسيلة النقل: <strong>by train</strong>, <strong>by plane</strong>, <strong>by bus</strong> (أما سيراً فنقول <strong>on foot</strong>).",
        exampleEn: "We travel to another country by plane.",
        exampleFr: "Nous voyageons vers un autre pays en avion.",
        exampleAr: "نسافر إلى بلد آخر بالطائرة.",
        board: "✈️ by plane • 🚆 by train • 🚶 on foot"
      },
      grammarBuilder: {
        promptFr: "Le train est rapide et confortable",
        promptAr: "القطار سريع ومريح",
        emoji: "🚆",
        bank: ["comfortable", "and", "fast", "is", "train", "The"],
        answer: "The train is fast and comfortable",
        hint_fr: "Commence par « The train is ».",
        hint_ar: "ابدأ بعبارة « The train is »."
      },
      writing: {
        prompt_fr: "Écris en anglais : « Je vais à l'école en bus. »",
        prompt_ar: "اكتب بالإنجليزية: « أذهب إلى المدرسة بالحافلة. »",
        answer: "I go to school by bus",
        hint_fr: "Utilise : I go to school + by bus.",
        hint_ar: "استخدم: I go to school + by bus."
      },
      reading: {
        passage: "Many people go to the airport to take a plane across the sea. For short trips in the city, riding a bicycle is clean and fun.",
        question_fr: "Où va-t-on pour prendre l'avion ?",
        question_ar: "إلى أين نذهب لركوب الطائرة؟",
        options: [
          { en: "To the airport", fr: "À l'aéroport", ar: "إلى المطار" },
          { en: "To the bakery", fr: "À la boulangerie", ar: "إلى المخبز" },
          { en: "To the kitchen", fr: "Dans la cuisine", ar: "إلى المطبخ" }
        ],
        answer: "To the airport"
      },
      speaking: [
        { en: "A plane flies high in the sky.", fr: "Un avion vole haut dans le ciel.", ar: "تطير الطائرة عالياً في السماء." },
        { en: "We travel to the city by train.", fr: "Nous voyageons vers la ville en train.", ar: "نسافر إلى المدينة بالقطار." },
        { en: "The boat sails on the blue sea.", fr: "Le bateau navigue sur la mer bleue.", ar: "يبحر القارب في البحر الأزرق." },
        { en: "I ride my bicycle to the park.", fr: "Je vais au parc à vélo.", ar: "أركب دراجتي إلى الحديقة." },
        { en: "Let's meet at the train station.", fr: "Retrouvons-nous à la gare.", ar: "لنلتقِ في محطة القطار." }
      ]
    },
    "9.2": {
      vocab: [
        { emoji: "🏖️", en: "Beach", fr: "La plage", ar: "الشاطئ" },
        { emoji: "🏔️", en: "Mountains", fr: "Les montagnes", ar: "الجبال" },
        { emoji: "🧳", en: "Suitcase", fr: "Une valise", ar: "حقيبة سفر" },
        { emoji: "🛂", en: "Passport", fr: "Un passeport", ar: "جواز سفر" },
        { emoji: "🗺️", en: "Map", fr: "Une carte géographique", ar: "خريطة" },
        { emoji: "☀️", en: "Summer", fr: "L'été", ar: "الصيف" },
        { emoji: "🏨", en: "Hotel", fr: "Un hôtel", ar: "فندق" },
        { emoji: "🌍", en: "Abroad", fr: "À l'étranger", ar: "في الخارج" }
      ],
      odd: {
        question_fr: "Trouve l'intrus qui n'est pas lié aux vacances et voyages !",
        question_ar: "اكتشف الكلمة الدخيلة التي لا تتعلق بالعطلات والسفر!",
        items: [
          { en: "Suitcase", fr: "Valise", ar: "حقيبة سفر" },
          { en: "Passport", fr: "Passeport", ar: "جواز سفر" },
          { en: "Beach", fr: "Plage", ar: "شاطئ" },
          { en: "Eraser", fr: "Gomme", ar: "ممحاة" }
        ],
        answer: "Eraser",
        hint_fr: "Trois mots servent à préparer ses vacances.",
        hint_ar: "ثلاث كلمات تُستخدم في تحضير العطلة.",
        explanation_fr: "« Eraser » est une gomme d'école, pas un objet de vacances.",
        explanation_ar: "كلمة « Eraser » ممحاة مدرسية وليست للسفر."
      },
      grammarRule: {
        title_fr: "Grammaire : Parler de ses projets de vacances (GOING TO)",
        title_ar: "القواعد: التحدث عن خطط العطلة (GOING TO)",
        text_fr: "Pour parler d'un projet de vacances prévu, utilise <strong>I am going to + verbe</strong> : <strong>I am going to visit the mountains.</strong>",
        text_ar: "للحديث عن خطة عطلة قادمة استخدم <strong>I am going to + فعل</strong>: <strong>I am going to visit the mountains.</strong>",
        exampleEn: "We are going to pack our suitcase.",
        exampleFr: "Nous allons préparer notre valise.",
        exampleAr: "سنقوم بتحضير حقيبة سفرنا.",
        board: "🧳 \"I am going to travel in summer!\""
      },
      grammarBuilder: {
        promptFr: "Nous allons nager à la plage en été",
        promptAr: "سنسبح في الشاطئ في الصيف",
        emoji: "🏖️",
        bank: ["summer", "in", "beach", "the", "at", "swim", "to", "going", "are", "We"],
        answer: "We are going to swim at the beach in summer",
        hint_fr: "Commence par « We are going to swim ».",
        hint_ar: "ابدأ بعبارة « We are going to swim »."
      },
      writing: {
        prompt_fr: "Écris en anglais : « N'oublie pas ton passeport et ta valise. »",
        prompt_ar: "اكتب بالإنجليزية: « لا تنسَ جواز سفرك وحقيبتك. »",
        answer: "Do not forget your passport and suitcase",
        hint_fr: "Utilise : Do not forget + your passport and suitcase.",
        hint_ar: "استخدم: Do not forget + your passport and suitcase."
      },
      reading: {
        passage: "In summer holidays, Nadia packs her red suitcase with sunglasses and a map. She stays in a hotel near the sunny beach.",
        question_fr: "Où Nadia séjourne-t-elle pendant ses vacances ?",
        question_ar: "أين تقيم نادية خلال عطلتها؟",
        options: [
          { en: "In a hotel near the beach", fr: "Dans un hôtel près de la plage", ar: "في فندق قرب الشاطئ" },
          { en: "In a library", fr: "Dans une bibliothèque", ar: "في مكتبة" },
          { en: "In a classroom", fr: "Dans une salle de classe", ar: "في قسم دراسي" }
        ],
        answer: "In a hotel near the beach"
      },
      speaking: [
        { en: "I pack my suitcase for the holidays.", fr: "Je prépare ma valise pour les vacances.", ar: "أحضّر حقيبتي للعطلة." },
        { en: "We need a passport to travel abroad.", fr: "Nous avons besoin d'un passeport pour voyager à l'étranger.", ar: "نحتاج إلى جواز سفر للسفر إلى الخارج." },
        { en: "In summer, the beach is warm and sunny.", fr: "En été, la plage est chaude et ensoleillée.", ar: "في الصيف، يكون الشاطئ دافئاً ومشمساً." },
        { en: "Look at the map to find the hotel.", fr: "Regarde la carte pour trouver l'hôtel.", ar: "انظر إلى الخريطة لإيجاد الفندق." },
        { en: "I love hiking in the green mountains.", fr: "J'adore marcher dans les montagnes vertes.", ar: "أحب المشي في الجبال الخضراء." }
      ]
    },
    "9.3": {
      vocab: [
        { emoji: "📸", en: "Took photos", fr: "J'ai pris des photos", ar: "التقطت صوراً" },
        { emoji: "🏛️", en: "Visited", fr: "J'ai visité", ar: "زرتُ" },
        { emoji: "🛫", en: "Traveled", fr: "J'ai voyagé", ar: "سافرتُ" },
        { emoji: "🎁", en: "Souvenir", fr: "Un souvenir", ar: "تذكار" },
        { emoji: "🗺️", en: "Adventure", fr: "Une aventure", ar: "مغامرة" },
        { emoji: "🌟", en: "Wonderful", fr: "Merveilleux", ar: "رائع" },
        { emoji: "📆", en: "Yesterday", fr: "Hier", ar: "أمس" },
        { emoji: "🌐", en: "World culture", fr: "La culture du monde", ar: "ثقافة العالم" }
      ],
      odd: {
        question_fr: "Trouve l'intrus qui n'est pas lié au récit d'un voyage !",
        question_ar: "اكتشف الكلمة الدخيلة التي لا تتعلق بسرد رحلة!",
        items: [
          { en: "Visited", fr: "Visité", ar: "زرت" },
          { en: "Took photos", fr: "Pris des photos", ar: "التقطت صوراً" },
          { en: "Souvenir", fr: "Souvenir", ar: "تذكار" },
          { en: "Pencil", fr: "Crayon", ar: "قلم رصاص" }
        ],
        answer: "Pencil",
        hint_fr: "Trois mots racontent des souvenirs de voyage.",
        hint_ar: "ثلاث كلمات تروي ذكريات السفر.",
        explanation_fr: "« Pencil » est un crayon, pas un souvenir de voyage.",
        explanation_ar: "كلمة « Pencil » قلم رصاص وليست تذكار سفر."
      },
      grammarRule: {
        title_fr: "Grammaire : Raconter un voyage au passé (Past Simple -ed)",
        title_ar: "القواعد: سرد رحلة في الماضي (Past Simple -ed)",
        text_fr: "Pour raconter un voyage terminé, ajoute <strong>-ed</strong> aux verbes réguliers : <strong>visit → visited</strong>, <strong>travel → traveled</strong>.",
        text_ar: "لسرد رحلة منتهية نضيف <strong>-ed</strong> للأفعال المنتظمة: <strong>visit → visited</strong>, <strong>travel → traveled</strong>.",
        exampleEn: "Last week, we visited a wonderful museum.",
        exampleFr: "La semaine dernière, nous avons visité un musée merveilleux.",
        exampleAr: "في الأسبوع الماضي، زرنا متحفاً رائعاً.",
        board: "📸 visit → visited • travel → traveled"
      },
      grammarBuilder: {
        promptFr: "Nous avons visité une belle ville et pris des photos",
        promptAr: "زرنا مدينة جميلة والتقطنا صوراً",
        emoji: "📸",
        bank: ["photos", "took", "and", "city", "beautiful", "a", "visited", "We"],
        answer: "We visited a beautiful city and took photos",
        hint_fr: "Commence par « We visited a beautiful city ».",
        hint_ar: "ابدأ بعبارة « We visited a beautiful city »."
      },
      writing: {
        prompt_fr: "Écris en anglais : « Ce fut un voyage merveilleux. »",
        prompt_ar: "اكتب بالإنجليزية: « لقد كانت رحلة رائعة. »",
        answer: "It was a wonderful trip",
        hint_fr: "Utilise : It was + a wonderful trip.",
        hint_ar: "استخدم: It was + a wonderful trip."
      },
      reading: {
        passage: "Last month, Youssef traveled to London with his family. They visited famous bridges, learned about world culture, and took many photos.",
        question_fr: "Qu'a fait Youssef à Londres ?",
        question_ar: "ماذا فعل يوسف في لندن؟",
        options: [
          { en: "Visited bridges and took photos", fr: "A visité des ponts et pris des photos", ar: "زار الجسور والتقط صوراً" },
          { en: "Stayed in bed all day", fr: "Est resté au lit toute la journée", ar: "بقي في السرير طوال اليوم" },
          { en: "Forgot his camera at home", fr: "A oublié son appareil photo", ar: "نسي آلة التصوير في البيت" }
        ],
        answer: "Visited bridges and took photos"
      },
      speaking: [
        { en: "Last summer, we traveled to a new country.", fr: "L'été dernier, nous avons voyagé dans un nouveau pays.", ar: "في الصيف الماضي، سافرنا إلى بلد جديد." },
        { en: "We visited famous monuments.", fr: "Nous avons visité des monuments célèbres.", ar: "زرنا معالم شهيرة." },
        { en: "I took many wonderful photos.", fr: "J'ai pris beaucoup de merveilleuses photos.", ar: "التقطت العديد من الصور الرائعة." },
        { en: "I bought a small souvenir for my friend.", fr: "J'ai acheté un petit souvenir pour mon ami.", ar: "اشتريت تذكاراً صغيراً لصديقي." },
        { en: "It was the best adventure of my life!", fr: "C'était la meilleure aventure de ma vie !", ar: "كانت أفضل مغامرة في حياتي!" }
      ]
    }
  };

  // === DICTIONNAIRE COMPLET BILINGUE FR / AR DE L'INTERFACE ===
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
      brand_slogan: "Apprendre • Pratiquer • Progresser",
      fp_title: "Réinitialiser mon mot de passe",
      fp_desc: "Reçois un code à 6 chiffres par e-mail pour choisir un nouveau mot de passe.",
      fp_email_ph: "Entre ton adresse e-mail",
      fp_code_ph: "Code à 6 chiffres",
      fp_send_code: "Envoyer le code à 6 chiffres",
      fp_code_label: "Code à 6 chiffres",
      fp_new_pwd_label: "Nouveau mot de passe",
      fp_new_pwd_ph: "Au moins 6 caractères",
      fp_confirm_pwd_label: "Confirmer le nouveau mot de passe",
      fp_confirm_pwd_ph: "Répète le nouveau mot de passe",
      fp_submit: "Valider le nouveau mot de passe",
      fp_code_sent: "Code à 6 chiffres envoyé par e-mail !",
      fp_code_dev: (code) => `Code de réinitialisation (mode test) : ${code}`,
      fp_reset_ok: "Mot de passe réinitialisé ! Tu peux te connecter.",
      fp_code_invalid: "Code invalide ou expiré.",
      footer_tagline: "Apprends l'anglais et amuse-toi !",
      hero_title: "Bonjour, jeunes apprenants !",
      hero_subtitle: "Ton aventure en anglais commence ici !",
      hero_desc:
        "Explore de nouvelles leçons, entraîne-toi en anglais et développe tes compétences étape par étape. Funglish rend l'apprentissage de l'anglais simple et accessible à chaque élève.",
      hero_invite: "Prêt à commencer ton aventure en anglais ?",
      hero_cta: "Commencer à apprendre",
      feat1_title: "Leçons interactives",
      feat1_desc: "Apprends étape par étape !",
      feat2_title: "Exercices utiles",
      feat2_desc: "Pratique ce que tu apprends !",
      feat3_title: "Suivi de progression",
      feat3_desc: "Vois tes progrès chaque jour !",
      about_title: "À propos de Funglish",
      who_title: "Qui sommes-nous ?",
      who_desc:
        "Funglish est une plateforme d'apprentissage de l'anglais en ligne conçue spécialement pour les élèves du primaire. Elle offre un cadre simple et interactif pour progresser étape par étape.",
      mission_title: "Notre mission",
      mission_desc:
        "Notre mission est de rendre l'apprentissage de l'anglais plus simple et accessible à chaque élève, afin d'aider les enfants à gagner en confiance à leur propre rythme.",
      offer_title: "Ce que nous proposons",
      offer1_title: "Leçons structurées",
      offer1_desc: "Des leçons organisées et divisées en chapitres.",
      offer2_title: "Exercices interactifs",
      offer2_desc: "Des activités variées pour pratiquer et renforcer l'anglais.",
      offer3_title: "Évaluation du niveau",
      offer3_desc: "Une évaluation adaptée au parcours de chaque élève.",
      offer4_title: "Suivi des progrès",
      offer4_desc: "Un suivi clair pour observer l'évolution de l'élève.",
      skills_title: "Compétences à développer",
      skill_1: "Vocabulaire",
      skill_2: "Compréhension orale",
      skill_3: "Expression orale",
      skill_4: "Expression écrite",
      skill_5: "Lecture",
      skill_6: "Grammaire",
      closing_desc:
        "Chaque nouvelle leçon est une occasion d'apprendre quelque chose de nouveau. Fais ton premier pas et profite de ton parcours en anglais !",
      closing_title: "Prêt à commencer ?",
      contact_title: "Contactez-nous",
      touch_title: "Prends contact avec nous !",
      touch_subtitle: "Nous serions ravis d'avoir de tes nouvelles !",
      question_title: "Une question ?",
      question_desc:
        "Si tu as des questions, des suggestions ou besoin d'aide, envoie-nous un message. Nous sommes heureux de te lire !",
      form_send_title: "Envoie-nous un message",
      label_name: "Ton nom",
      label_email: "Ton e-mail",
      label_subject: "Sujet",
      label_message: "Ton message",
      ph_name: "Entre ton nom",
      ph_email: "Entre ton adresse e-mail",
      ph_subject: "Objet de ton message",
      ph_message: "Écris ton message ici...",
      btn_send_message: "Envoyer le message",
      err_required: "Ce champ est obligatoire.",
      err_email_invalid: "Veuillez saisir une adresse e-mail valide.",
      err_send_failed: "L'envoi a échoué. Vérifie ta connexion et réessaie.",
      contact_sent_ok: "Votre message a bien été envoyé !",
      contact_final: "Merci de faire partie de Funglish. Tes retours nous font toujours plaisir !",
      reg_title: "Créer un compte",
      reg_subtitle: "Rejoins l'aventure Funglish !",
      reg_gmail_label: "Adresse Gmail",
      reg_pwd_label: "Mot de passe",
      reg_confirm_label: "Confirmer le mot de passe",
      reg_gmail_ph: "Entre ton adresse @gmail.com",
      reg_pwd_ph: "Crée un mot de passe (6 caractères min.)",
      reg_confirm_ph: "Confirme ton mot de passe",
      reg_submit: "Créer mon compte →",
      reg_err_gmail: "Utilise une adresse @gmail.com valide.",
      reg_err_pwd: "Le mot de passe doit contenir au moins 6 caractères.",
      reg_err_match: "Les deux mots de passe ne sont pas identiques.",
      reg_err_exists: "Ce compte existe déjà. Connecte-toi !",
      reg_err_generic: "Erreur lors de l'inscription. Réessaie.",
      verify_title: "Vérifie ton adresse e-mail !",
      verify_sent_to: (email) => `Un lien de confirmation a été envoyé à ${email}.`,
      verify_dev_link: "👉 Cliquer ici pour valider ton compte immédiatement",
      verify_resend: "Renvoyer l'e-mail",
      verify_change: "Modifier mon adresse e-mail",
      verify_resent_ok: "Nouvel e-mail envoyé !",
      or_sep: "OU",
      already_account: "Tu as déjà un compte ?",
      login_link: "Connecte-toi",
      prof_title: "Félicitations ! Ton compte est prêt !",
      prof_subtitle: "Faisons connaissance ! Complète ton profil pour commencer l'aventure Funglish.",
      prof_name_label: "Prénom *",
      prof_name_ph: "Entre ton prénom pour continuer",
      prof_gender_label: "Genre *",
      prof_girl: "Fille",
      prof_boy: "Garçon",
      prof_age_label: "Âge *",
      prof_age_ph: "Choisis ton âge",
      prof_submit: "Enregistrer et continuer →",
      prof_err_missing: "Entre ton prénom pour continuer.",
      prof_err_generic: "Impossible d'enregistrer le profil. Réessaie.",
      log_title: "Content de te revoir !",
      log_subtitle: "Connecte-toi pour continuer ton aventure sur Funglish.",
      log_email_label: "Adresse e-mail",
      log_pwd_label: "Mot de passe",
      log_email_ph: "Entre ton adresse e-mail",
      log_pwd_ph: "Entre ton mot de passe",
      log_forgot: "Mot de passe oublié ?",
      log_submit: "Se connecter →",
      log_err_required: "Entre ton adresse e-mail et ton mot de passe.",
      log_err_not_found: "Aucun compte trouvé avec cet e-mail.",
      log_err_wrong_pwd: "Mot de passe incorrect.",
      log_err_unverified: "Vérifie d'abord ton adresse e-mail avant de te connecter.",
      log_err_generic: "Identifiants incorrects ou erreur serveur.",
      no_account: "Tu n'as pas encore de compte ?",
      register_link: "Inscris-toi",
      days_suffix: "Jours",
      stars_label: "Étoiles",
      streak_consecutive: "Jours consécutifs",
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
      btn_save: "Enregistrer",
      ui_journey: "PARCOURS FUNGLISH",
      ui_chapter: "CHAPITRE",
      ui_lesson: "LEÇON",
      ui_my_path: "Mon Parcours",
      ui_vocab_title: "Mes Mots de Vocabulaire",
      ui_vocab_part: "Présentation du Vocabulaire",
      ui_listen_all_ok: (c, t) => `✅ Tous les mots écoutés (${c}/${t})`,
      ui_listen_prompt: (name, c, t) => `🔊 Écoute chaque mot avec la voix de ${name} (${c}/${t})`,
      ui_validate_btn: "Valider ma réponse",
      ui_next_btn: "Suivant →",
      ui_finish_lesson_btn: "Terminer la leçon ✓",
      ui_hint_btn: (name) => `💡 Indice de ${name}`,
      ui_retry_badge: "🔄 Correction d'erreur",
      ui_q_observe: "Observe bien et choisis le bon mot en anglais !",
      ui_q_match: "Relie chaque mot anglais à sa traduction !",
      ui_q_listen: "Écoute attentivement et choisis le bon mot !",
      ui_listen_voice: (name) => `🔊 Écouter la voix de ${name}`,
      ui_q_build: "Construis la phrase dans le bon ordre !",
      ui_q_build_sub: "Remets les mots dans l'ordre pour dire :",
      ui_q_write: "Écris la phrase correcte en anglais :",
      ui_write_ph: "Écris ta réponse en anglais ici...",
      ui_q_read: "Lis le texte et réponds à la question :",
      ui_q_speak: "EXPRESSION ORALE",
      ui_speak_sub: "Clique sur le micro pour répéter à voix haute.",
      ui_speak_listen: (name) => `🔊 Écouter ${name}`,
      ui_speak_record: "🎤 Répéter la phrase",
      ui_speak_stop: "⏹️ Parle maintenant... (Clique pour valider)",
      ui_speak_analyzing: "Analyse vocale en cours... ⏳",
      ui_bravo: (name, pts) => `✅ Bravo, ${name} ! +${pts} étoiles`,
      ui_wrong_retry: "Pas tout à fait ! Nous reverrons cet exercice à la fin de la leçon.",
      ui_match_wrong: (en, tr) => `❌ « ${en} » ne correspond pas à « ${tr} ». Réessaie !`,
      ui_final_quiz_label: "DÉFI FINAL",
      ui_final_quiz_title: "Défi des Champions !",
      ui_final_quiz_unlocked: "DÉBLOQUÉ",
      ui_final_quiz_cta: "Commencer le quiz ›",
      ui_final_quiz_lock_hint: "Termine le Chapitre 3 pour débloquer",
      ui_start_badge: "START",
      ui_done_badge: "TERMINÉ ✓",
      ui_review_cta: "REVOIR >",
      ui_begin_cta: "COMMENCER >",
      ui_get_started: "Get Started",
      ui_ready_hint: "Prêt à apprendre ? Clique pour commencer !"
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
      brand_slogan: "تعلّم • تدرّب • تطوّر",
      fp_title: "إعادة تعيين كلمة المرور",
      fp_desc: "استلم رمزاً مكوّناً من 6 أرقام عبر البريد الإلكتروني لاختيار كلمة مرور جديدة.",
      fp_email_ph: "أدخل بريدك الإلكتروني",
      fp_code_ph: "الرمز المكوّن من 6 أرقام",
      fp_send_code: "إرسال الرمز المكوّن من 6 أرقام",
      fp_code_label: "الرمز المكوّن من 6 أرقام",
      fp_new_pwd_label: "كلمة المرور الجديدة",
      fp_new_pwd_ph: "6 أحرف على الأقل",
      fp_confirm_pwd_label: "تأكيد كلمة المرور الجديدة",
      fp_confirm_pwd_ph: "أعد كتابة كلمة المرور الجديدة",
      fp_submit: "تأكيد كلمة المرور الجديدة",
      fp_code_sent: "تم إرسال الرمز المكوّن من 6 أرقام عبر البريد الإلكتروني!",
      fp_code_dev: (code) => `رمز إعادة التعيين (وضع الاختبار): ${code}`,
      fp_reset_ok: "تمت إعادة تعيين كلمة المرور! يمكنك تسجيل الدخول الآن.",
      fp_code_invalid: "الرمز غير صحيح أو منتهي الصلاحية.",
      footer_tagline: "تعلّم الإنجليزية واستمتع",
      hero_title: "مرحباً بالمتعلّمين الصغار",
      hero_subtitle: "رحلتك في تعلّم الإنجليزية تبدأ هنا",
      hero_desc:
        "اكتشف دروساً جديدة، وتدرّب على اللغة الإنجليزية، وطوّر مهاراتك خطوة بخطوة. تجعل منصة Funglish تعلّم الإنجليزية بسيطاً ومتاحاً لكل متعلّم صغير.",
      hero_invite: "هل أنت مستعد لبدء رحلتك في تعلّم الإنجليزية؟",
      hero_cta: "ابدأ التعلّم",
      feat1_title: "دروس تفاعلية",
      feat1_desc: "تعلّم خطوة بخطوة!",
      feat2_title: "تمارين مفيدة",
      feat2_desc: "تدرّب على ما تتعلمه!",
      feat3_title: "تتبّع تقدّمك",
      feat3_desc: "شاهد مدى تحسّن مستواك!",
      about_title: "عن منصة Funglish",
      who_title: "من نحن",
      who_desc:
        "Funglish هي منصة إلكترونية لتعلّم اللغة الإنجليزية مصممة خصيصاً لتلاميذ المرحلة الابتدائية، توفر بيئة تعليمية بسيطة وتفاعلية لتطوير مهاراتهم خطوة بخطوة.",
      mission_title: "مهمتنا",
      mission_desc:
        "مهمتنا هي جعل تعلّم الإنجليزية أسهل وأكثر إتاحة لكل تلميذ، ومساعدة الأطفال على بناء ثقتهم بأنفسهم وتطوير قدراتهم بالوتيرة التي تناسبهم.",
      offer_title: "ماذا نقدّم",
      offer1_title: "دروس منظمة",
      offer1_desc: "دروس منظمة مقسمة إلى فصول.",
      offer2_title: "تمارين تفاعلية",
      offer2_desc: "أنشطة متنوعة للتدرب وتعزيز مهارات اللغة الإنجليزية.",
      offer3_title: "تقييم المستوى",
      offer3_desc: "تقييم أولي لتكييف مسار كل تلميذ.",
      offer4_title: "تتبّع التقدّم",
      offer4_desc: "وسيلة تتيح للتلاميذ متابعة تقدمهم في التعلّم.",
      skills_title: "المهارات التي يمكنك تطويرها",
      skill_1: "المفردات",
      skill_2: "الاستماع",
      skill_3: "التحدّث",
      skill_4: "الكتابة",
      skill_5: "القراءة",
      skill_6: "القواعد",
      closing_desc:
        "كل درس جديد هو فرصة لتعلّم شيء جديد. اخطُ خطوتك الأولى واستمتع برحلتك في تعلّم الإنجليزية.",
      closing_title: "هل أنت مستعد لبدء التعلّم؟",
      contact_title: "اتصل بنا",
      touch_title: "تواصل معنا",
      touch_subtitle: "يسعدنا سماع رأيك وتواصلك معنا",
      question_title: "هل لديك سؤال؟",
      question_desc:
        "إذا كانت لديك أي أسئلة أو اقتراحات أو كنت بحاجة إلى مساعدة، لا تتردد في إرسال رسالة إلينا. يسعدنا سماع رأيك.",
      form_send_title: "أرسل لنا رسالة",
      label_name: "الاسم",
      label_email: "البريد الإلكتروني",
      label_subject: "الموضوع",
      label_message: "رسالتك",
      ph_name: "أدخل اسمك",
      ph_email: "أدخل بريدك الإلكتروني",
      ph_subject: "موضوع الرسالة",
      ph_message: "اكتب رسالتك هنا...",
      btn_send_message: "إرسال الرسالة",
      err_required: "هذا الحقل إجباري.",
      err_email_invalid: "يرجى إدخال بريد إلكتروني صحيح.",
      err_send_failed: "تعذّر إرسال الرسالة. تحقق من الاتصال وحاول مرة أخرى.",
      contact_sent_ok: "تم إرسال رسالتك بنجاح!",
      contact_final: "شكراً لانضمامك إلى Funglish. يسعدنا دائماً سماع ملاحظاتك.",
      reg_title: "إنشاء حساب",
      reg_subtitle: "انضم إلى مغامرة Funglish!",
      reg_gmail_label: "عنوان Gmail",
      reg_pwd_label: "كلمة المرور",
      reg_confirm_label: "تأكيد كلمة المرور",
      reg_gmail_ph: "أدخل عنوان @gmail.com الخاص بك",
      reg_pwd_ph: "أنشئ كلمة مرور (6 أحرف على الأقل)",
      reg_confirm_ph: "أكّد كلمة المرور",
      reg_submit: "إنشاء حسابي ←",
      reg_err_gmail: "يرجى استخدام عنوان @gmail.com صحيح.",
      reg_err_pwd: "يجب أن تتكون كلمة المرور من 6 أحرف على الأقل.",
      reg_err_match: "كلمتا المرور غير متطابقتين.",
      reg_err_exists: "هذا الحساب موجود بالفعل. سجّل الدخول!",
      reg_err_generic: "حدث خطأ أثناء إنشاء الحساب. حاول مرة أخرى.",
      verify_title: "تحقّق من بريدك الإلكتروني!",
      verify_sent_to: (email) => `تم إرسال رابط تأكيد إلى ${email}.`,
      verify_dev_link: "👉 اضغط هنا لتفعيل حسابك فوراً",
      verify_resend: "إعادة إرسال البريد",
      verify_change: "تعديل عنوان بريدي الإلكتروني",
      verify_resent_ok: "تم إرسال بريد إلكتروني جديد!",
      or_sep: "أو",
      already_account: "لديك حساب بالفعل؟",
      login_link: "سجّل الدخول",
      prof_title: "تهانينا! حسابك جاهز!",
      prof_subtitle: "لنتعرّف عليك! أكمل ملفك الشخصي لبدء مغامرة Funglish.",
      prof_name_label: "الاسم الأول *",
      prof_name_ph: "أدخل اسمك الأول للمتابعة",
      prof_gender_label: "الجنس *",
      prof_girl: "بنت",
      prof_boy: "ولد",
      prof_age_label: "العمر *",
      prof_age_ph: "اختر عمرك",
      prof_submit: "حفظ والمتابعة ←",
      prof_err_missing: "أدخل اسمك الأول للمتابعة.",
      prof_err_generic: "تعذّر حفظ الملف الشخصي. حاول مرة أخرى.",
      log_title: "مرحباً بعودتك!",
      log_subtitle: "سجّل الدخول لمواصلة مغامرتك على Funglish.",
      log_email_label: "البريد الإلكتروني",
      log_pwd_label: "كلمة المرور",
      log_email_ph: "أدخل بريدك الإلكتروني",
      log_pwd_ph: "أدخل كلمة المرور",
      log_forgot: "هل نسيت كلمة المرور؟",
      log_submit: "تسجيل الدخول ←",
      log_err_required: "أدخل بريدك الإلكتروني وكلمة المرور.",
      log_err_not_found: "لم يتم العثور على أي حساب بهذا البريد الإلكتروني.",
      log_err_wrong_pwd: "كلمة المرور غير صحيحة.",
      log_err_unverified: "يرجى تأكيد بريدك الإلكتروني أولاً قبل تسجيل الدخول.",
      log_err_generic: "بيانات الدخول غير صحيحة أو حدث خطأ في الخادم.",
      no_account: "ليس لديك حساب بعد؟",
      register_link: "أنشئ حساباً",
      days_suffix: "أيام",
      stars_label: "نجوم",
      streak_consecutive: "أيام متتالية",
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
      btn_save: "حفظ",
      ui_journey: "مسار FUNGLISH",
      ui_chapter: "الفصل",
      ui_lesson: "الدرس",
      ui_my_path: "مساري",
      ui_vocab_title: "كلمات المفردات",
      ui_vocab_part: "تقديم المفردات",
      ui_listen_all_ok: (c, t) => `✅ تم الاستماع إلى جميع الكلمات (${c}/${t})`,
      ui_listen_prompt: (name, c, t) => `🔊 استمع إلى كل كلمة بصوت ${name} (${c}/${t})`,
      ui_validate_btn: "تأكيد إجابتي",
      ui_next_btn: "التالي ←",
      ui_finish_lesson_btn: "إنهاء الدرس ✓",
      ui_hint_btn: (name) => `💡 تلميح من ${name}`,
      ui_retry_badge: "🔄 تصحيح الخطأ",
      ui_q_observe: "لاحظ جيداً واختر الكلمة الصحيحة بالإنجليزية!",
      ui_q_match: "اربط كل كلمة إنجليزية بترجمتها الصحيحة!",
      ui_q_listen: "استمع جيداً واختر الكلمة الصحيحة!",
      ui_listen_voice: (name) => `🔊 استمع إلى صوت ${name}`,
      ui_q_build: "رتّب الكلمات لتكوين الجملة الصحيحة!",
      ui_q_build_sub: "رتّب الكلمات لتقول:",
      ui_q_write: "اكتب الجملة الصحيحة بالإنجليزية:",
      ui_write_ph: "اكتب إجابتك بالإنجليزية هنا...",
      ui_q_read: "اقرأ النص وأجب عن السؤال:",
      ui_q_speak: "التعبير الشفهي",
      ui_speak_sub: "اضغط على الميكروفون لترديد الجملة بصوت عالٍ.",
      ui_speak_listen: (name) => `🔊 استمع إلى ${name}`,
      ui_speak_record: "🎤 ردّد الجملة",
      ui_speak_stop: "⏹️ تكلّم الآن... (اضغط للتأكيد)",
      ui_speak_analyzing: "جارٍ تحليل النطق... ⏳",
      ui_bravo: (name, pts) => `✅ أحسنت يا ${name}! +${pts} نجوم`,
      ui_wrong_retry: "ليست الإجابة الصحيحة! سنعيد هذا التمرين في نهاية الدرس.",
      ui_match_wrong: (en, tr) => `❌ « ${en} » لا تطابق « ${tr} ». حاول مرة أخرى!`,
      ui_final_quiz_label: "التحدي النهائي",
      ui_final_quiz_title: "تحدي الأبطال!",
      ui_final_quiz_unlocked: "مفتوح",
      ui_final_quiz_cta: "ابدأ الاختبار ›",
      ui_final_quiz_lock_hint: "أكمل الفصل 3 لفتح التحدي",
      ui_start_badge: "ابدأ",
      ui_done_badge: "مكتمل ✓",
      ui_review_cta: "مراجعة >",
      ui_begin_cta: "ابدأ >",
      ui_get_started: "ابدأ الدرس",
      ui_ready_hint: "هل أنت مستعد للتعلّم؟ اضغط للبدء!"
    },
    en: {
      dir: "ltr",
      nav_home: "Home",
      nav_about: "About",
      nav_contact: "Contact",
      btn_login: "Login",
      btn_register: "Register",
      btn_my_space: "My Space",
      btn_logout: "Logout",
      brand_slogan: "Learn • Practice • Grow",
      fp_title: "Reset my password",
      fp_desc: "Receive a 6-digit code by email to choose a new password.",
      fp_email_ph: "Enter your email address",
      fp_code_ph: "6-digit code",
      fp_send_code: "Send 6-digit code",
      fp_code_label: "6-digit code",
      fp_new_pwd_label: "New password",
      fp_new_pwd_ph: "At least 6 characters",
      fp_confirm_pwd_label: "Confirm new password",
      fp_confirm_pwd_ph: "Repeat the new password",
      fp_submit: "Confirm new password",
      fp_code_sent: "6-digit code sent by email!",
      fp_code_dev: (code) => `Reset code (test mode): ${code}`,
      fp_reset_ok: "Password reset! You can log in now.",
      fp_code_invalid: "Invalid or expired code.",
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
        "Funglish is an online English learning platform designed especially for primary school students. It provides a simple and interactive learning environment where young learners can develop their English skills step by step.",
      mission_title: "Our Mission",
      mission_desc:
        "Our mission is to make learning English easier and more accessible for every student. We want to help children build their confidence and improve their abilities at their own pace.",
      offer_title: "What We Offer",
      offer1_title: "Structured Lessons",
      offer1_desc: "Organized lessons divided into chapters.",
      offer2_title: "Interactive Exercises",
      offer2_desc: "Different activities to practice and strengthen English skills.",
      offer3_title: "Level Assessment",
      offer3_desc: "An initial assessment to adapt each student's learning path.",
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
      ph_name: "Enter your name",
      ph_email: "Enter your email address",
      ph_subject: "Message subject",
      ph_message: "Write your message here...",
      btn_send_message: "Send Message",
      err_required: "This field is required.",
      err_email_invalid: "Please enter a valid email address.",
      err_send_failed: "Sending failed. Check your connection and try again.",
      contact_sent_ok: "Your message has been sent!",
      contact_final: "Thank you for being part of Funglish. We're always happy to hear your feedback!",
      reg_title: "Create an Account",
      reg_subtitle: "Join the Funglish adventure!",
      reg_gmail_label: "Gmail address",
      reg_pwd_label: "Password",
      reg_confirm_label: "Confirm password",
      reg_gmail_ph: "Enter your Gmail address",
      reg_pwd_ph: "Create a password",
      reg_confirm_ph: "Confirm your password",
      reg_submit: "Create my account →",
      reg_err_gmail: "Please enter a valid @gmail.com address.",
      reg_err_pwd: "Password must be at least 6 characters long.",
      reg_err_match: "Passwords do not match.",
      reg_err_exists: "This Gmail address is already registered and verified.",
      reg_err_generic: "Registration failed. Please try again.",
      verify_title: "Verify your email address!",
      verify_sent_to: (email) => `A confirmation link has been sent to ${email}.`,
      verify_dev_link: "👉 Click here to verify your account immediately",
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
      prof_err_generic: "Could not save profile. Please try again.",
      log_title: "Welcome back!",
      log_subtitle: "Log in to continue your adventure on Funglish.",
      log_email_label: "Email address",
      log_pwd_label: "Password",
      log_email_ph: "Enter your email address",
      log_pwd_ph: "Enter your password",
      log_forgot: "Forgot password?",
      log_submit: "Log in →",
      log_err_required: "Enter your email address and password.",
      log_err_not_found: "No account matches this email address. Don't have an account yet? Create one!",
      log_err_wrong_pwd: "Incorrect password. Try again.",
      log_err_unverified: "Your Gmail address is not verified yet. Please check your inbox.",
      log_err_generic: "Invalid credentials or server error.",
      no_account: "Don't have an account yet?",
      register_link: "Sign up",
      days_suffix: "Days",
      stars_label: "Stars",
      streak_consecutive: "Consecutive Days",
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
      btn_save: "Save",
      ui_journey: "FUNGLISH JOURNEY",
      ui_chapter: "CHAPTER",
      ui_lesson: "LESSON",
      ui_my_path: "My Path",
      ui_vocab_title: "My Vocabulary Words",
      ui_vocab_part: "Vocabulary Overview",
      ui_listen_all_ok: (c, t) => `✅ All words listened (${c}/${t})`,
      ui_listen_prompt: (name, c, t) => `🔊 Listen to each word with ${name}'s voice (${c}/${t})`,
      ui_validate_btn: "Check my answer",
      ui_next_btn: "Next →",
      ui_finish_lesson_btn: "Finish lesson ✓",
      ui_hint_btn: (name) => `💡 ${name}'s Hint`,
      ui_retry_badge: "🔄 Mistake Review",
      ui_q_observe: "Look carefully and choose the right English word!",
      ui_q_match: "Match each English word with its meaning!",
      ui_q_listen: "Listen carefully and choose the right word!",
      ui_listen_voice: (name) => `🔊 Listen to ${name}`,
      ui_q_build: "Build the sentence in the right order!",
      ui_q_build_sub: "Put the words in order to say:",
      ui_q_write: "Write the correct sentence in English:",
      ui_write_ph: "Type your English answer here...",
      ui_q_read: "Read the text and answer the question:",
      ui_q_speak: "SPEAKING PRACTICE",
      ui_speak_sub: "Click the microphone to repeat out loud.",
      ui_speak_listen: (name) => `🔊 Listen to ${name}`,
      ui_speak_record: "🎤 Repeat the sentence",
      ui_speak_stop: "⏹️ Speak now... (Click to submit)",
      ui_speak_analyzing: "Analyzing pronunciation... ⏳",
      ui_bravo: (name, pts) => `✅ Great job, ${name}! +${pts} stars`,
      ui_wrong_retry: "Not quite! We will review this exercise at the end of the lesson.",
      ui_match_wrong: (en, tr) => `❌ "${en}" does not match "${tr}". Try again!`,
      ui_final_quiz_label: "FINAL CHALLENGE",
      ui_final_quiz_title: "Champions Quiz!",
      ui_final_quiz_unlocked: "UNLOCKED",
      ui_final_quiz_cta: "Start quiz ›",
      ui_final_quiz_lock_hint: "Finish Chapter 3 to unlock",
      ui_start_badge: "START",
      ui_done_badge: "DONE ✓",
      ui_review_cta: "REVIEW >",
      ui_begin_cta: "START >",
      ui_get_started: "Get Started",
      ui_ready_hint: "Ready to learn? Click to begin!"
    }
  };
  function getStoredUser() {
    try { return JSON.parse(localStorage.getItem("funglish_user") || "null"); } catch { return null; }
  }

  function accountStorageKey(base, user = getStoredUser()) {
    const email = String(user?.email || "").trim().toLowerCase();
    return `${base}_${encodeURIComponent(email || "guest")}`;
  }

  function getAccountArray(base, fallback, user = getStoredUser()) {
    try {
      const saved = JSON.parse(localStorage.getItem(accountStorageKey(base, user)) || "null");
      return Array.isArray(saved) ? saved : fallback;
    } catch {
      return fallback;
    }
  }

  function getInitialUnlockedLessons() {
    const saved = getAccountArray("funglish_unlocked", ["1.1", "4.1", "7.1"]);
    return new Set([...saved, "1.1", "4.1", "7.1"]);
  }

  function getInitialCompletedLessons() {
    return new Set(getAccountArray("funglish_completed", []));
  }

  function getInitialActiveLevel() {
    const user = getStoredUser();
    const accountLevel = Number(localStorage.getItem(accountStorageKey("funglish_active_level", user)));
    const placementLevel = Number(user?.placement_level || user?.levelNumber);
    return [accountLevel, placementLevel].find((value) => value >= 1 && value <= 3) || 1;
  }

  const state = {
    lang: localStorage.getItem("funglish_lang") || "fr",
    currentUser: getStoredUser(),
    pendingEmail: "",
    resetEmail: "",
    selectedProfileGender: "",
    studentName: "Lina",
    studentAge: 8,
    gender: "girl",
    streakDays: 0,
    activityDaysTotal: 0,
    pendingLeafGains: 0,
    xp: 0,
    stars: 0,
    rewards: 0,
    avatar: AVATARS[0],
    activeLevelNum: getInitialActiveLevel(),
    activeChapterNum: 1,
    activeLesson: CURRICULUM_BY_LEVEL[1][0].lessons[0],
    unlockedLessons: getInitialUnlockedLessons(),
    completedLessons: getInitialCompletedLessons(),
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
    pendingAvatarWalk: null,
    funAudioContext: null,
    funMusicTimer: null,
    funMusicStep: 0,
    funMusicNotes: null,
    funMusicBpm: 124,
    funMusicRequest: null,
    audioEnabled: localStorage.getItem("funglish_audio_enabled") !== "false"
  };

  let verifyPollTimer = null;

  function dict() {
    return I18N[state.lang] || I18N.fr;
  }

  function getTranslationForCurrentLang(item) {
    if (!item) return "";
    if (state.lang === "ar") {
      return item.ar || item.tr || item.fr || "";
    }
    return item.fr || item.tr || item.ar || "";
  }

  function renderVisualBadge(item, size = 44) {
    if (!item) return "";
    if (item.colorHex) {
      return `<span style="display:inline-block;width:${size}px;height:${size}px;border-radius:50%;background:${item.colorHex};border:3px solid #1e293b;box-shadow:0 2px 6px rgba(0,0,0,0.15);flex-shrink:0;"></span>`;
    }
    const word = String(item.en || "Vocabulary");
    const safeWord = word.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
    const suppliedEmoji = typeof item.emoji === "string" && /\p{Extended_Pictographic}/u.test(item.emoji) ? item.emoji : "";
    const alphabetGroup = ["A-G", "H-N", "O-T", "U-Z"].includes(item.emoji);
    const numberGroup = ["1-3", "4-6", "7-8", "9-10"].includes(item.emoji);
    const vocabularySymbol = [
      [/schoolbag|backpack|cartable/, "🎒"], [/pencil|crayon/, "✏️"], [/pen|stylo/, "🖊️"],
      [/ruler|règle/, "📏"], [/eraser|rubber|gomme/, "🧽"], [/book|livre|textbook/, "📘"],
      [/desk|table|bureau/, "🪑"], [/chair|chaise/, "🪑"], [/clock|time|heure/, "🕒"],
      [/hello|greet|bonjour|goodbye/, "👋"], [/apple|pomme/, "🍎"], [/banana|banane/, "🍌"],
      [/cat|chat/, "🐱"], [/dog|chien/, "🐶"], [/bird|oiseau/, "🐦"], [/sun|soleil/, "☀️"],
      [/red|rouge/, "🔴"], [/blue|bleu/, "🔵"], [/green|vert/, "🟢"], [/number|digit|nombre/, "🔢"],
      [/alphabet|letter|lettre/, "🔤"]
    ].find(([pattern]) => pattern.test(word.toLocaleLowerCase()))?.[1] || "🔎";
    const fallbackSymbol = alphabetGroup ? "🔤" : numberGroup ? "🔢" : suppliedEmoji || vocabularySymbol;
    const safeFallbackSymbol = fallbackSymbol.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
    if (alphabetGroup || numberGroup) {
      return `<span class="vocab-symbol-badge" style="display:inline-flex;flex:0 0 auto;align-items:center;justify-content:center;width:${size}px;height:${size}px;border:1px solid #dbe5f0;border-radius:12px;background:#f8fbff;font-size:${Math.round(size * 0.55)}px;" aria-label="${alphabetGroup ? "Alphabet" : "Numbers"}">${fallbackSymbol}</span>`;
    }
    const imageSrc = typeof item.img === "string" ? item.img.trim() : "";
    if (imageSrc) {
      const safeImageSrc = imageSrc.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
      return `<span class="vocab-generated-frame" style="width:${size}px;height:${size}px;" data-fallback="${safeFallbackSymbol}"><img src="${safeImageSrc}" alt="${safeWord}" class="ai-vocab-image" loading="lazy" onerror="this.parentElement.classList.add('image-error');this.remove();" /></span>`;
    }
    if (suppliedEmoji) {
      return `<span class="vocab-row-emoji" style="width:${size}px;height:${size}px;font-size:${Math.round(size * 0.56)}px;" role="img" aria-label="${safeWord}">${safeFallbackSymbol}</span>`;
    }
    // Avoid repeated, unrelated generated classroom pictures. A clear symbol is
    // more useful than an image that does not match the vocabulary word.
    return `<span class="vocab-row-emoji" style="width:${size}px;height:${size}px;font-size:${Math.round(size * 0.56)}px;" role="img" aria-label="${safeWord}">${safeFallbackSymbol}</span>`;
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
    document.querySelectorAll(".skill-pill, .skills-bar, .skills-tabs, .skills-switcher, #skills-bar, #skill-tabs, .fg-pill-tag").forEach((el) => {
      el.style.display = "none";
    });
    document.querySelectorAll(".level-subtitle, .intro-green-tag").forEach((el) => {
      el.textContent = dict().ui_journey;
    });
  }

  function getChapterBackground(chapterNumber, levelNumber = state.activeLevelNum) {
    const levelMap = CHAPTER_BACKGROUNDS_BY_LEVEL[levelNumber] || CHAPTER_BACKGROUNDS_BY_LEVEL[1];
    return levelMap[chapterNumber] || levelMap[1];
  }

  function persistLessonProgress() {
    const user = state.currentUser;
    localStorage.setItem(accountStorageKey("funglish_unlocked", user), JSON.stringify([...state.unlockedLessons]));
    localStorage.setItem(accountStorageKey("funglish_completed", user), JSON.stringify([...state.completedLessons]));
    localStorage.setItem(accountStorageKey("funglish_active_level", user), String(state.activeLevelNum));
  }

  function speak(text, slow = false) {
    if (!text || !state.audioEnabled) return;
    stopFunMusic();
    if (state.currentAudio) {
      state.currentAudio.pause();
      state.currentAudio = null;
    }
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    const charId = state.avatar && state.avatar.id === "boy_smile" ? "boy_smile" : "girl_pigtails";
    const ttsUrl = `${API_BASE}/api/ai/tts?text=${encodeURIComponent(text)}&character_id=${encodeURIComponent(charId)}&lang=en&slow=${slow}`;
    const audio = new Audio(ttsUrl);
    state.currentAudio = audio;
    audio.play().catch(() => {
      if (state.currentAudio === audio) state.currentAudio = null;
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = "en-US";
        utter.pitch = charId === "boy_smile" ? 1.12 : 1.35;
        utter.rate = slow ? 0.82 : 0.98;
        window.speechSynthesis.speak(utter);
      }
    });
    audio.addEventListener("ended", () => {
      if (state.currentAudio === audio) state.currentAudio = null;
      startFunMusic();
    }, { once: true });
  }

  function getFunAudioContext() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass || !state.audioEnabled) return null;
    if (!state.funAudioContext || state.funAudioContext.state === "closed") state.funAudioContext = new AudioContextClass();
    if (state.funAudioContext.state === "suspended") state.funAudioContext.resume().catch(() => {});
    return state.funAudioContext;
  }

  function playUiSound(kind = "click") {
    const context = getFunAudioContext();
    if (!context) return;
    const notes = kind === "leaf" ? [659, 784, 988] : kind === "unlock" ? [523, 659, 784, 1047] : [740];
    const startAt = context.currentTime;
    notes.forEach((frequency, index) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.0001, startAt + index * 0.085);
      gain.gain.exponentialRampToValueAtTime(kind === "click" ? 0.035 : 0.11, startAt + index * 0.085 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, startAt + index * 0.085 + 0.20);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start(startAt + index * 0.085);
      oscillator.stop(startAt + index * 0.085 + 0.21);
    });
  }

  function startFunMusic() {
    if (!state.audioEnabled || state.funMusicTimer || state.mediaRecorder?.state === "recording") return;
    const context = getFunAudioContext();
    if (!context) return;
    const fallbackNotes = [72, 76, 79, 84, 81, 79, 76, 74, 77, 81, 84, 79, 76, 72, 74, 79, 72, 76, 81, 84, 83, 79, 76, 72, 74, 77, 81, 86, 84, 79, 76, 72];
    if (!state.funMusicNotes) {
      state.funMusicNotes = fallbackNotes;
      if (!state.funMusicRequest) {
        state.funMusicRequest = fetch(`${API_BASE}/api/ai/music`)
          .then((response) => response.ok ? response.json() : null)
          .then((sequence) => {
            if (Array.isArray(sequence?.notes) && sequence.notes.length === 32) {
              state.funMusicNotes = sequence.notes.map((note) => Math.max(60, Math.min(84, Number(note) || 72)));
              state.funMusicBpm = Math.max(110, Math.min(138, Number(sequence.bpm) || 124));
            }
          })
          .catch(() => {})
          .finally(() => { state.funMusicRequest = null; });
      }
    }
    const midiToHz = (midi) => 440 * Math.pow(2, (midi - 69) / 12);
    state.funMusicTimer = window.setInterval(() => {
      if (!state.audioEnabled || state.mediaRecorder?.state === "recording" || state.currentAudio) return;
      const when = context.currentTime;
      const step = state.funMusicStep++ % state.funMusicNotes.length;
      const midi = state.funMusicNotes[step];
      const frequency = midiToHz(midi);
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = "triangle";
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.0001, when);
      gain.gain.exponentialRampToValueAtTime(0.16, when + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, when + 0.24);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start(when);
      oscillator.stop(when + 0.25);

      if (step % 2 === 0) {
        const bass = context.createOscillator();
        const bassGain = context.createGain();
        bass.type = "sine";
        bass.frequency.value = frequency / 2;
        bassGain.gain.setValueAtTime(0.11, when);
        bassGain.gain.exponentialRampToValueAtTime(0.0001, when + 0.30);
        bass.connect(bassGain).connect(context.destination);
        bass.start(when);
        bass.stop(when + 0.31);
      }

      if (step % 4 === 0) {
        const kick = context.createOscillator();
        const kickGain = context.createGain();
        kick.type = "sine";
        kick.frequency.setValueAtTime(145, when);
        kick.frequency.exponentialRampToValueAtTime(48, when + 0.12);
        kickGain.gain.setValueAtTime(0.14, when);
        kickGain.gain.exponentialRampToValueAtTime(0.0001, when + 0.14);
        kick.connect(kickGain).connect(context.destination);
        kick.start(when);
        kick.stop(when + 0.15);
      } else if (step % 4 === 2) {
        const length = Math.floor(context.sampleRate * 0.09);
        const noiseBuffer = context.createBuffer(1, length, context.sampleRate);
        const noise = noiseBuffer.getChannelData(0);
        for (let sample = 0; sample < length; sample++) noise[sample] = Math.random() * 2 - 1;
        const snare = context.createBufferSource();
        const filter = context.createBiquadFilter();
        const snareGain = context.createGain();
        snare.buffer = noiseBuffer;
        filter.type = "highpass";
        filter.frequency.value = 1400;
        snareGain.gain.setValueAtTime(0.065, when);
        snareGain.gain.exponentialRampToValueAtTime(0.0001, when + 0.085);
        snare.connect(filter).connect(snareGain).connect(context.destination);
        snare.start(when);
      }
    }, 60000 / state.funMusicBpm / 2);
  }

  function stopFunMusic() {
    if (state.funMusicTimer) window.clearInterval(state.funMusicTimer);
    state.funMusicTimer = null;
  }

  // Mot ou phrase anglais souligné : au clic sur le mot, affiche la traduction dans la langue choisie
  function renderClickableEnglish(enText, trText, extraStyle = "") {
    const safeEn = String(enText || "");
    const safeTr = String(trText || "");
    if (!safeTr) {
      return `<span class="clickable-en-word" dir="ltr" style="${extraStyle}">${safeEn}</span>`;
    }
    const dirAttr = state.lang === "ar" ? 'dir="rtl"' : 'dir="ltr"';
    return `
      <span class="translatable-block" style="display:inline-flex;flex-direction:column;align-items:flex-start;">
        <span class="clickable-en-word" dir="ltr" style="${extraStyle}">${safeEn}</span>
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

  function renderFramedMcqExercise({ container, optionsList, correctAnswer, onValidated }) {
    const letters = ["A", "B", "C", "D"];
    let selectedWord = null;
    let locked = false;

    const listHtml = optionsList
      .map((opt, i) => {
        const wordEn = typeof opt === "string" ? opt : opt.en;
        const wordTr = typeof opt === "string" ? "" : getTranslationForCurrentLang(opt);
        const colorDot = opt && opt.colorHex
          ? `<span style="display:inline-block;width:20px;height:20px;border-radius:50%;background:${opt.colorHex};border:2px solid #334155;"></span>`
          : "";
        return `
          <div class="mcq-option-row" data-word="${wordEn}" dir="ltr">
            <span class="mcq-option-left">
              <span class="letter-circle">${letters[i]}</span>
              ${colorDot}
              ${renderClickableEnglish(wordEn, wordTr)}
            </span>
            <button type="button" class="inline-speaker-btn" data-listen="${wordEn}">🔊</button>
          </div>
        `;
      })
      .join("");

    container.innerHTML = `
      <div class="framed-options-wrap">${listHtml}</div>
      <button type="button" class="validate-choice-btn" id="btn-validate-mcq" disabled>${dict().ui_validate_btn}</button>
    `;

    bindClickablePhrases(container);

    const rows = container.querySelectorAll(".mcq-option-row");
    const validateBtn = container.querySelector("#btn-validate-mcq");

    container.querySelectorAll(".inline-speaker-btn").forEach((spkBtn) => {
      spkBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        speak(spkBtn.dataset.listen);
      });
    });

    rows.forEach((row) => {
      row.addEventListener("click", () => {
        if (locked) return;
        rows.forEach((r) => r.classList.remove("selected-row"));
        row.classList.add("selected-row");
        selectedWord = row.dataset.word;
        validateBtn.disabled = false;
      });
    });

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

    const chapter = (CURRICULUM_BY_LEVEL[levelNumber] || CURRICULUM_BY_LEVEL[1]).find((item) => item.number === chapterNumber);
    const chapterPhrases = (chapter ? chapter.lessons : []).flatMap((lesson) => LESSON_CONTENT[lesson.id]?.speaking || []).slice(0, 3);
    const phrases = chapterPhrases.length >= 3 ? chapterPhrases : cfg.options.slice(0, 3).map((item) => ({ en: item.en, fr: item.fr, ar: item.ar }));
    const storageKey = `funglish_palace_${encodeURIComponent(state.currentUser?.email || state.studentName || "guest")}_${levelNumber}_${chapterNumber}`;
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(storageKey) || "{}"); } catch {}
    if (saved.completed) { showPalaceCompletedModal(chapterNumber); return; }

    const overlay = document.createElement("div");
    overlay.id = "palace-challenge-modal";
    overlay.className = "modal-overlay";
    const card = document.createElement("section");
    card.className = "modal-card palace-modal-card";
    card.style.cssText = "width:min(680px,calc(100vw - 28px));max-width:680px;max-height:92vh;overflow:auto;padding:24px;";
    overlay.appendChild(card);
    document.body.appendChild(overlay);
    let index = Math.min(2, Math.max(0, Number(saved.resumeIndex) || 0));
    const awarded = Array.from({ length: 3 }, (_, i) => Boolean(saved.awarded?.[i]));
    let recorder = null, stream = null, recognition = null, recognitionDone = Promise.resolve(), transcript = "", timerId = null, recordingStarted = 0, closing = false;
    const saveChallenge = (completed = false, resumeIndex = index) => { try { localStorage.setItem(storageKey, JSON.stringify({ completed, resumeIndex, awarded })); } catch {} };
    const stopVoicePlayback = () => {
      if (state.currentAudio) { state.currentAudio.pause(); state.currentAudio.currentTime = 0; state.currentAudio = null; }
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
    const close = () => {
      closing = true;
      if (timerId) clearInterval(timerId);
      if (recorder?.state === "recording") recorder.stop();
      stream?.getTracks().forEach((track) => track.stop());
      try { recognition?.stop(); } catch {}
      stopVoicePlayback(); overlay.remove();
    };
    const continuePhrase = () => {
      if (index < 2) { index++; saveChallenge(false, index); renderPhrase(); }
      else { saveChallenge(true, 3); close(); }
    };
    const renderPhrase = () => {
      const phrase = phrases[index];
      const translation = state.lang === "ar" ? (phrase.ar || phrase.fr || "") : state.lang === "en" ? "" : (phrase.fr || "");
      const labels = state.lang === "en"
        ? { title: "Speaking challenge", instruction: "Listen, then record the sentence. Green words match; red words need practice.", listen: "Listen", record: "Start recording", next: index === 2 ? "Finish challenge" : "Next phrase →", count: `Phrase ${index + 1} of 3` }
        : state.lang === "ar"
          ? { title: "تحدي التعبير الشفهي", instruction: "استمع ثم سجّل العبارة. الكلمات الصحيحة بالأخضر والخاطئة بالأحمر.", listen: "استمع", record: "ابدأ التسجيل", next: index === 2 ? "إنهاء التحدي" : "العبارة التالية ←", count: `العبارة ${index + 1} من 3` }
          : { title: "Défi d’expression orale", instruction: "Écoute la phrase puis enregistre-toi. Les mots justes sont en vert, les erreurs en rouge.", listen: "Écouter", record: "Commencer l’enregistrement", next: index === 2 ? "Terminer le défi" : "Phrase suivante →", count: `Phrase ${index + 1} sur 3` };
      card.innerHTML = `<div class="modal-header"><div><div class="palace-modal-tag">${dict().chap_prefix} ${chapterNumber} • 👑</div><h3>${labels.title}</h3></div><button type="button" class="close-btn" id="palace-close">✕</button></div><div style="display:flex;justify-content:space-between;font-weight:800;margin:12px 0 6px;"><span>${labels.count}</span><span>${awarded.filter(Boolean).length} 🍃</span></div><div class="progress-track"><div class="progress-fill" style="width:${Math.round((index + 1) / 3 * 100)}%"></div></div><p style="text-align:center;font-weight:700;color:#475569;">${labels.instruction}</p><div style="display:grid;gap:6px;text-align:center;padding:20px 12px;background:#f1f7ff;border:1px solid #bfdbfe;border-radius:16px;margin:12px 0;"><strong dir="ltr" style="font-size:clamp(1.25rem,3vw,1.75rem);">${escapeMarkup(phrase.en || "")}</strong><span>${escapeMarkup(translation)}</span></div><div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;"><button type="button" class="fg-btn-outline" id="palace-listen">🔊 ${labels.listen}</button><button type="button" class="fg-btn-primary" id="palace-record">🎙️ ${labels.record}</button></div><p id="palace-timer" style="text-align:center;color:#dc2626;font-weight:800;"></p><div id="palace-result" aria-live="polite" style="text-align:center;margin:10px 0;"></div><button type="button" class="fg-btn-primary" id="palace-next" disabled style="width:100%;margin-top:8px;">${labels.next}</button>`;
      card.querySelector("#palace-close").addEventListener("click", close);
      card.querySelector("#palace-listen").addEventListener("click", () => speak(phrase.en));
      card.querySelector("#palace-record").addEventListener("click", () => toggleRecording(phrase));
      card.querySelector("#palace-next").addEventListener("click", continuePhrase);
    };
    const toggleRecording = async (phrase) => {
      stopVoicePlayback();
      stopFunMusic();
      if (recorder?.state === "recording") { recorder.stop(); return; }
      const recordButton = card.querySelector("#palace-record"), timer = card.querySelector("#palace-timer"), resultBox = card.querySelector("#palace-result"), next = card.querySelector("#palace-next");
      resultBox.replaceChildren(); next.disabled = true; transcript = "";
      try {
        if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") throw new Error("microphone_unavailable");
        stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
        const chunks = [];
        recorder = new MediaRecorder(stream);
        recorder.ondataavailable = (event) => { if (event.data.size) chunks.push(event.data); };
        recorder.onstop = async () => {
          if (timerId) clearInterval(timerId);
          stream?.getTracks().forEach((track) => track.stop()); stream = null;
          if (closing) return;
          recordButton.disabled = true; recordButton.textContent = state.lang === "en" ? "Analyzing…" : state.lang === "ar" ? "جارٍ التحليل…" : "Analyse…";
          try { recognition?.stop(); } catch {}
          await Promise.race([recognitionDone, new Promise((resolve) => setTimeout(resolve, 1500))]);
          const type = chunks.find((chunk) => chunk.type)?.type || recorder.mimeType || "audio/webm";
          const extension = type.includes("mp4") ? "mp4" : type.includes("ogg") ? "ogg" : "webm";
          const form = new FormData(); form.append("audio", new Blob(chunks, { type }), `palace-speaking.${extension}`); form.append("expected_sentence", phrase.en); form.append("language", state.lang); form.append("age", String(state.studentAge || 8));
          try {
            let result;
            try { const response = await fetch(`${API_BASE}/api/ai/speak`, { method: "POST", body: form }); result = await response.json().catch(() => ({})); if (!response.ok) throw new Error(result.detail || "speech_analysis_failed"); }
            catch (error) { if (!transcript.trim()) throw error; result = alignBrowserTranscript(phrase.en, transcript); }
            if (result.transcript) result = { ...result, ...alignBrowserTranscript(phrase.en, result.transcript) };
            const expected = result.expected_alignment || [], spoken = result.word_alignment || [];
            const perfect = expected.length > 0 && expected.every((word) => word.correct) && spoken.length > 0 && spoken.every((word) => word.correct) && !(result.missing_words || []).length;
            const wordsHtml = (words) => words.map((word) => `<span style="display:inline-block;margin:2px 4px;color:${word.correct ? "#15803d" : "#dc2626"};text-decoration:underline;text-decoration-thickness:2px;font-weight:800;">${escapeMarkup(word.word)}</span>`).join("");
            resultBox.innerHTML = `<p>${perfect ? (state.lang === "en" ? "Excellent! You earned a leaf 🍃" : state.lang === "ar" ? "أحسنت! ربحت ورقة 🍃" : "Bravo ! Tu as gagné une feuille 🍃") : (state.lang === "en" ? "Check the red words, try again, or continue." : state.lang === "ar" ? "راجع الكلمات الحمراء أو أعد المحاولة أو تابع." : "Regarde les mots rouges, réessaie ou continue.")}</p><small>${state.lang === "en" ? "What you said:" : state.lang === "ar" ? "ما قلته:" : "Tu as prononcé :"}</small><div>${wordsHtml(spoken) || `<span style="color:#dc2626">${escapeMarkup(result.transcript || "Aucun mot reconnu")}</span>`}</div><small>${state.lang === "en" ? "Expected phrase:" : state.lang === "ar" ? "العبارة المطلوبة:" : "Phrase attendue :"}</small><div>${wordsHtml(expected)}</div>${(result.missing_words || []).length ? `<small>${state.lang === "en" ? "Missing words: " : "Mots manquants : "}${escapeMarkup(result.missing_words.join(", "))}</small>` : ""}`;
            recordButton.disabled = false; recordButton.textContent = state.lang === "en" ? "🎙️ Record again" : state.lang === "ar" ? "🎙️ أعد التسجيل" : "🎙️ Réenregistrer";
            if (perfect && !awarded[index]) {
              awarded[index] = true; saveChallenge(false, index); state.rewards += 1; updateHud(); saveProgressToServer(); next.disabled = true;
              showPalaceLeafReward(() => { if (index === 2) saveChallenge(true, 3); continuePhrase(); });
            } else next.disabled = false;
          } catch {
            resultBox.textContent = state.lang === "en" ? "I couldn't analyze this recording. Check the microphone and connection, then try again." : state.lang === "ar" ? "تعذر تحليل التسجيل. تحقق من الميكروفون والاتصال ثم حاول مرة أخرى." : "Je n’ai pas pu analyser l’enregistrement. Vérifie le micro et la connexion, puis réessaie.";
            recordButton.disabled = false; recordButton.textContent = state.lang === "en" ? "🎙️ Try again" : state.lang === "ar" ? "🎙️ أعد المحاولة" : "🎙️ Réessayer";
          }
          window.setTimeout(startFunMusic, 450);
        };
        const RecognitionApi = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (RecognitionApi) { recognition = new RecognitionApi(); recognition.lang = "en-US"; recognition.continuous = false; recognition.interimResults = false; recognitionDone = new Promise((resolve) => { recognition.onend = resolve; recognition.onerror = resolve; }); recognition.onresult = (event) => { transcript = event.results?.[0]?.[0]?.transcript || ""; }; try { recognition.start(); } catch { recognition = null; } }
        recordingStarted = Date.now(); recorder.start(); recordButton.textContent = state.lang === "en" ? "⏹️ Stop recording" : state.lang === "ar" ? "⏹️ أوقف التسجيل" : "⏹️ Arrêter l’enregistrement";
        timerId = setInterval(() => { const elapsed = Math.floor((Date.now() - recordingStarted) / 1000); timer.textContent = `🔴 ${String(Math.floor(elapsed / 60)).padStart(2, "0")}:${String(elapsed % 60).padStart(2, "0")}`; if (elapsed >= 12 && recorder?.state === "recording") recorder.stop(); }, 250);
      } catch { resultBox.textContent = state.lang === "en" ? "Microphone unavailable. Allow access and try again." : state.lang === "ar" ? "الميكروفون غير متاح. اسمح باستخدامه ثم حاول." : "Le micro est inaccessible. Autorise son utilisation, puis réessaie."; }
    };
    overlay.addEventListener("click", (event) => { if (event.target === overlay) close(); });
    renderPhrase();
  }

  function showPalaceCompletedModal(chapterNumber) {
    const overlay = document.createElement("div"); overlay.id = "palace-challenge-modal"; overlay.className = "modal-overlay";
    const name = escapeMarkup(state.studentName || state.avatar?.name || "");
    const title = state.lang === "en" ? "Speaking challenge completed!" : state.lang === "ar" ? "أكملت تحدي التحدث!" : "Défi d’expression orale terminé !";
    const message = state.lang === "en" ? `Well done, ${name}! You finished all three phrases. Keep up the great work! 🌟` : state.lang === "ar" ? `أحسنت يا ${name}! لقد أنهيت العبارات الثلاث. واصل التعلّم! 🌟` : `Bravo ${name} ! Tu as terminé les trois phrases. Continue comme ça, tu progresses très bien ! 🌟`;
    overlay.innerHTML = `<section class="modal-card palace-modal-card" style="width:min(600px,calc(100vw - 28px));max-width:600px;text-align:center;padding:26px;" role="dialog" aria-modal="true"><div class="modal-header"><div><div class="palace-modal-tag">${dict().chap_prefix} ${chapterNumber} • 👑</div><h3>${title}</h3></div><button type="button" class="close-btn" aria-label="Fermer">✕</button></div><div style="margin:18px 0;padding:24px;border:1px solid #bbf7d0;border-radius:18px;background:linear-gradient(145deg,#f0fdf4,#eff6ff);"><div style="font-size:3rem;">🏆</div><p style="font-size:1.1rem;font-weight:800;line-height:1.5;color:#1e3a5f;">${message}</p></div><button type="button" class="fg-btn-primary" style="width:100%;">${state.lang === "en" ? "Continue learning" : state.lang === "ar" ? "تابع التعلّم" : "Continuer à apprendre"}</button></section>`;
    document.body.appendChild(overlay); const close = () => overlay.remove();
    overlay.querySelector(".close-btn").addEventListener("click", close); overlay.querySelector(".fg-btn-primary").addEventListener("click", close); overlay.addEventListener("click", (event) => { if (event.target === overlay) close(); });
  }

  function showPalaceLeafReward(onContinue) {
    playUiSound("leaf");
    const overlay = document.createElement("div"); overlay.className = "modal-overlay celebration-overlay";
    overlay.innerHTML = `<section class="celebration-card reward-celebration-card"><div class="celebration-ribbon">🎙️ Phrase parfaite = 🍃 1</div><img class="celebration-illustration reward-illustration" src="assets/reward-illustration.png" alt="Récompense" /><div class="celebration-copy"><h2>${state.lang === "ar" ? "أحسنت!" : state.lang === "en" ? "WELL DONE!" : "BRAVO !"}</h2><h3>${state.lang === "ar" ? "لقد ربحت ورقة جديدة!" : state.lang === "en" ? "You earned a leaf!" : "Tu as gagné une feuille !"}</h3><p>${state.lang === "ar" ? "كانت العبارة كاملة وصحيحة. واصل!" : state.lang === "en" ? "Your whole sentence was correct. Keep going!" : "Toute la phrase était correcte. Continue comme ça !"}</p><button type="button" class="fg-btn-primary celebration-continue">${state.lang === "en" ? "Continue ›" : state.lang === "ar" ? "متابعة ›" : "Continuer ›"}</button></div></section>`;
    document.body.appendChild(overlay); overlay.querySelector(".celebration-continue").addEventListener("click", () => { overlay.remove(); onContinue(); });
  }

  let streakCalendarMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  const localDateKey = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

  async function loadStreakCalendar(year, month) {
    const grid = document.getElementById("streak-calendar-grid");
    const monthLabel = document.getElementById("streak-calendar-month");
    if (!grid || !monthLabel) return;
    let activityDates = [];
    const selectedMonth = new Date(year, month - 1, 1);
    const currentMonth = new Date();

    // Always draw the selected month, even if the activity API is temporarily unavailable.
    // If the learner is signed in, the API supplies dates belonging to that email account.
    try {
      if (state.currentUser?.email) {
        const query = new URLSearchParams({ email: state.currentUser.email, year: String(year), month: String(month), today: localDateKey(new Date()) });
        const response = await fetch(`${API_BASE}/api/auth/activity?${query}`);
        if (response.ok) {
          const data = await response.json();
          activityDates = Array.isArray(data.activity_dates) ? data.activity_dates : [];
          state.streakDays = Number(data.streak_days) || 0;
          state.activityDaysTotal = Number(data.total_days) || 0;
        }
      }
    } catch {
      // Keep the calendar visible with every date; activity highlighting can refresh later.
    }

    const title = document.getElementById("streak-calendar-title");
    const subtitle = document.getElementById("streak-calendar-subtitle");
    if (title) title.textContent = `${state.streakDays} ${dict().days_suffix}`;
    if (subtitle) subtitle.textContent = state.lang === "ar"
      ? "أكمل درساً اليوم للحفاظ على سلسلتك!"
      : state.lang === "en"
        ? "Complete a lesson today to keep learning!"
        : "Complète une leçon aujourd'hui pour continuer ta série !";
    monthLabel.textContent = new Intl.DateTimeFormat(state.lang === "ar" ? "ar" : state.lang === "fr" ? "fr-FR" : "en-US", { month: "long", year: "numeric" }).format(selectedMonth);

    const weekdays = state.lang === "fr" ? ["D", "L", "M", "M", "J", "V", "S"]
      : state.lang === "ar" ? ["ح", "ن", "ث", "ر", "خ", "ج", "س"]
        : ["S", "M", "T", "W", "T", "F", "S"];
    const firstWeekday = selectedMonth.getDay();
    const daysInMonth = new Date(year, month, 0).getDate();
    const todayKey = localDateKey(new Date());
    const activeDates = new Set(activityDates);
    grid.innerHTML = weekdays.map((day) => `<span class="streak-weekday">${day}</span>`).join("");
    for (let i = 0; i < firstWeekday; i++) grid.insertAdjacentHTML("beforeend", '<span class="streak-day empty" aria-hidden="true"></span>');
    for (let day = 1; day <= daysInMonth; day++) {
      const key = localDateKey(new Date(year, month - 1, day));
      const classes = ["streak-day", activeDates.has(key) ? "active" : "", key === todayKey ? "today" : ""].filter(Boolean).join(" ");
      grid.insertAdjacentHTML("beforeend", `<span class="${classes}">${day}</span>`);
    }
    const prevButton = document.getElementById("streak-prev-month");
    const nextButton = document.getElementById("streak-next-month");
    if (prevButton) prevButton.disabled = selectedMonth.getFullYear() <= 2020 && selectedMonth.getMonth() === 0;
    if (nextButton) nextButton.disabled = selectedMonth.getFullYear() >= currentMonth.getFullYear() && selectedMonth.getMonth() >= currentMonth.getMonth();
    updateHud();
    const dots = document.getElementById("streak-days-dots");
    if (dots) {
      dots.innerHTML = Array.from({ length: 7 }, (_, i) => {
        const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), currentMonth.getDate() - (6 - i));
        return `<span class="w-dot ${activeDates.has(localDateKey(date)) ? "done" : ""}">${date.toLocaleDateString(state.lang, { weekday: "narrow" })}</span>`;
      }).join("");
    }
  }

  async function recordLessonActivity() {
    if (!state.currentUser?.email) return;
    const activityDate = localDateKey(new Date());
    try {
      await fetch(`${API_BASE}/api/auth/activity`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: state.currentUser.email, activity_date: activityDate })
      });
      await loadStreakCalendar(new Date().getFullYear(), new Date().getMonth() + 1);
    } catch {}
  }

  function updateHud() {
    const d = dict();
    document.getElementById("hud-streak-text").textContent = `${state.activityDaysTotal} ${d.days_suffix}`;
    document.getElementById("streak-tooltip-label").textContent = `${state.streakDays} ${d.streak_consecutive}`;
    document.getElementById("hud-xp").textContent = `${state.stars} ${d.stars_label}`;
    document.getElementById("hud-rewards").textContent = `${state.rewards} ${d.leaves_label}`;
    document.getElementById("hud-profile-name").textContent = state.studentName || d.profile_label;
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
    const chapters = getActiveChaptersList();
    const prevChapter = chapters.find((c) => c.number === chapterNumber - 1);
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
      playUiSound("leaf");
      const overlay = document.createElement("div");
      overlay.className = "modal-overlay celebration-overlay";
      overlay.setAttribute("role", "dialog");
      overlay.setAttribute("aria-modal", "true");
      overlay.innerHTML = `
        <section class="celebration-card reward-celebration-card">
          <div class="celebration-ribbon">50 ⭐ = 🍃 1</div>
          <img class="celebration-illustration reward-illustration" src="assets/reward-illustration.png" alt="Récompense" />
          <div class="celebration-copy">
            <h2>${state.lang === "ar" ? "أحسنت!" : "BRAVO !"}</h2>
            <h3>${state.lang === "ar" ? "لقد حصلت على ورقة جديدة!" : "Tu as obtenu une nouvelle feuille !"}</h3>
            <p>${state.lang === "ar" ? "تم تحويل 50 نجمة إلى ورقة واحدة! واصل التقدم! 🚀✨" : "50 étoiles converties en 1 feuille ! Tu es formidable !<br>Continue comme ça ! 🚀✨"}</p>
            <button type="button" class="fg-btn-primary celebration-continue">${state.lang === "ar" ? "رائع! متابعة ›" : "GÉNIAL ! CONTINUER ›"}</button>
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
    playUiSound("unlock");
    const chapters = getActiveChaptersList();
    const overlay = document.createElement("div");
    overlay.className = "modal-overlay celebration-overlay";
    const chapterIsFinal = chapter.number === chapters.length;
    const nextChapter = chapters.find((item) => item.number === chapter.number + 1);
    overlay.innerHTML = `
      <section class="celebration-card chapter-celebration-card">
        <div class="celebration-ribbon">${dict().chap_prefix} ${chapter.number} ✓ 🎉</div>
        <img class="celebration-illustration chapter-celebration-illustration" src="assets/chapter-completion-illustration.png" alt="Chapitre terminé" />
        <div class="celebration-copy">
          <h2>${state.lang === "ar" ? "أحسنت!" : "BRAVO !"}</h2>
          <p>${
            state.lang === "ar"
              ? `لقد أنهيت الفصل ${chapter.number} : ${chapter.title}!<br>${chapterIsFinal ? "التحدي النهائي مفتوح الآن! 🏆" : `${nextChapter?.title || "الفصل التالي"} مفتوح الآن! 🔓`}`
              : `Tu as terminé le Chapitre ${chapter.number} : ${chapter.title} !<br>${chapterIsFinal ? "Le défi final est maintenant débloqué ! 🏆" : `${nextChapter?.title || "Le prochain chapitre"} est maintenant débloqué ! 🔓`}`
          }</p>
          <button type="button" class="fg-btn-primary celebration-continue">${
            chapterIsFinal
              ? (state.lang === "ar" ? "الانتقال إلى التحدي النهائي ›" : "ACCÉDER AU QUIZ FINAL ›")
              : (state.lang === "ar" ? `المتابعة إلى الفصل ${nextChapter?.number || chapter.number + 1} ›` : `CONTINUER VERS LE CHAPITRE ${nextChapter?.number || chapter.number + 1} ›`)
          }</button>
        </div>
      </section>`;
    document.body.appendChild(overlay);
    overlay.querySelector(".celebration-continue").addEventListener("click", () => {
      overlay.remove();
      onContinue();
    });
  }

  function renderChapters() {
    const d = dict();
    const container = document.getElementById("chapters-container");
    if (!container) return;

    const chapters = getActiveChaptersList();
    chapters.forEach((ch) => {
      ch.level = state.activeLevelNum;
      ch.cityBg = getChapterBackground(ch.number, state.activeLevelNum);
      const doneInChap = ch.lessons.filter((l) => state.completedLessons.has(l.id)).length;
      ch.progressPercent = Math.round((doneInChap / ch.lessons.length) * 100);
      ch.unlocked = isChapterUnlocked(ch.number);
      if (ch.unlocked) {
        state.unlockedLessons.add(ch.lessons[0].id);
      }
    });

    const allThreeChaptersDone = chapters.every((ch) =>
      ch.lessons.every((l) => state.completedLessons.has(l.id))
    );

    const levelTestBannerHtml = `
      <article class="chapter-card final-quiz-card ${allThreeChaptersDone ? "is-open" : "is-locked"}" id="btn-open-level-test" ${allThreeChaptersDone ? 'role="button" tabindex="0"' : 'aria-disabled="true"'}>
        <div class="card-illustration-zone final-quiz-illustration">
          <img src="assets/final-quiz-banner.png" alt="Défi final" />
        </div>
        <div class="card-info-zone">
          <div class="card-top-line"><span class="chap-label">${d.ui_final_quiz_label}</span><span class="badge-status ${allThreeChaptersDone ? "open" : "locked"}">${allThreeChaptersDone ? d.ui_final_quiz_unlocked : d.status_locked}</span></div>
          <div class="chap-title-row"><h2 class="chap-title">${d.ui_final_quiz_title}</h2></div>
          <div class="progress-track"><div class="progress-fill" style="width:${allThreeChaptersDone ? 100 : 0}%"></div></div>
          <div class="card-bottom-line"><span class="lessons-meta">🏆 1 Quiz</span><span class="unlock-instruction">${allThreeChaptersDone ? d.ui_final_quiz_cta : d.ui_final_quiz_lock_hint}</span></div>
        </div>
      </article>
    `;

    container.innerHTML =
      chapters.map((ch) => {
        const isOpen = ch.unlocked;
        const badgeHtml = isOpen
          ? `<span class="badge-status open">${d.status_open}</span>`
          : `<span class="badge-status locked">${d.status_locked}</span>`;
        const rightInfoHtml = isOpen
          ? `<span class="commencer-cta">${d.cta_start}</span>`
          : `<span class="unlock-instruction">${d.unlock_hint(ch.number - 1)}</span>`;

        return `
          <article class="chapter-card ${isOpen ? "is-open" : ""}" data-chap-num="${ch.number}" style="${isOpen ? "" : "opacity:0.78;"}">
            <div class="card-illustration-zone">
              ${CHAPTER_BANNER_IMAGES[`${state.activeLevelNum}-${ch.number}`]
                ? `<img src="${CHAPTER_BANNER_IMAGES[`${state.activeLevelNum}-${ch.number}`]}" alt="${ch.title}" loading="lazy" />`
                : CHAPTER_ILLUSTRATIONS[ch.artKey]}
              ${isOpen ? "" : PADLOCK_SVG}
            </div>
            <div class="card-info-zone">
              <div class="card-top-line">
                <span class="chap-label">${d.chap_prefix} ${ch.number}</span>
                ${badgeHtml}
              </div>
              <div class="chap-title-row">
                <h2 class="chap-title">${ch.title}</h2>
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="width:${ch.progressPercent}%"></div>
              </div>
              <div class="card-bottom-line">
                <span class="lessons-meta">📖 ${ch.lessons.length} ${d.lessons_word} • ${ch.progressPercent}% ${d.completed_word}</span>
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
    const chapters = getActiveChaptersList();
    const chapter = chapters.find((c) => c.number === chapterNumber) || chapters[0];
    const bgSrc = getChapterBackground(chapter.number, levelNumber);
    chapter.cityBg = bgSrc;

    document.getElementById("city-level-subtitle").textContent = `${dict().ui_journey} • ${dict().chap_prefix} ${chapter.number}`;
    document.getElementById("city-screen-title").textContent = `${dict().ui_my_path} : ${chapter.title}`;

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
          <span class="start-badge-pill ${isDone ? "done" : ""}">${isDone ? dict().ui_done_badge : dict().ui_start_badge}</span>
          <img src="${lesson.houseImg}" onerror="this.src='${lesson.fallbackImg}'" alt="${lesson.title}" class="mini-lesson-thumb" />
          <h3>${lesson.title}</h3>
          <span class="commencer-blue">${isDone ? dict().ui_review_cta : dict().ui_begin_cta}</span>
        `;
        card.addEventListener("click", () => openLessonIntro(lesson));
        layer.appendChild(card);
      } else {
        const lockedCard = document.createElement("div");
        lockedCard.className = `map-locked-card ${lesson.pointClass}`;
        lockedCard.style.cssText = lesson.lockedPos;
        lockedCard.innerHTML = `
          <img src="${lesson.houseImg}" alt="${lesson.title}" class="mini-lesson-thumb" />
          <strong>${lesson.title}</strong>
          <span>${chapter.lessons[idx - 1].id} 🔒</span>
        `;
        layer.appendChild(lockedCard);
      }
    });

    const avatarPin = document.getElementById("city-avatar-pin");
    avatarPin.style.cssText = currentAvatarPos;
    avatarPin.innerHTML = state.avatar.img;
    if (state.pendingAvatarWalk?.chapterNumber === chapterNumber && chapter.lessons.length >= 2) {
      const walk = state.pendingAvatarWalk;
      const pathByStart = {
        0: [["72%", "72%"], ["69%", "77%"], ["62%", "82%"], ["53%", "82%"], ["44%", "78%"], ["36%", "79%"], ["28%", "78%"]],
        1: [["28%", "78%"], ["32%", "69%"], ["39%", "63%"], ["48%", "64%"], ["56%", "70%"], ["62%", "63%"], ["67%", "44%"]]
      };
      const path = pathByStart[walk.fromIndex];
      if (path && typeof avatarPin.animate === "function") {
        const keyframes = path.map(([left, top], index) => ({ left, top, offset: index / (path.length - 1) }));
        avatarPin.classList.add("is-walking");
        const animation = avatarPin.animate(keyframes, { duration: 2300, easing: "ease-in-out", fill: "forwards" });
        animation.onfinish = () => { avatarPin.classList.remove("is-walking"); avatarPin.style.cssText = currentAvatarPos; };
      }
      state.pendingAvatarWalk = null;
    }
    showScreen("screen-city");
  }

  function openLessonIntro(lesson) {
    state.activeLesson = lesson;
    document.getElementById("intro-lesson-badge").textContent = `${dict().ui_lesson} ${lesson.id}`;
    document.getElementById("intro-big-title").innerHTML = lesson.fullTitle.replace(": ", ":<br />");
    const introImg = document.getElementById("intro-center-img");
    introImg.src = lesson.houseImg;
    introImg.onerror = () => { introImg.src = lesson.fallbackImg; };
    document.getElementById("intro-desc-text").textContent = state.lang === "ar" ? (lesson.desc_ar || lesson.desc_fr) : lesson.desc_fr;
    document.getElementById("lesson-top-title").textContent = `${lesson.title}`;
    const startBtn = document.getElementById("btn-start-slides");
    if (startBtn) startBtn.textContent = dict().ui_get_started;
    const subHint = document.querySelector(".intro-sub-hint");
    if (subHint) subHint.textContent = dict().ui_ready_hint;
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

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // === GÉNÉRATION CONFORME AU CAHIER DES CHARGES :
  // - 2 slides max de présentation du vocabulaire au début
  // - 5 slides mélangées par compétence du niveau :
  //   * Niveau 1 : Vocabulary (5) + Listening (5) + Speaking (5) = 15 slides mélangées
  //   * Niveau 2 : + Writing (5) = 20 slides mélangées
  //   * Niveau 3 : + Reading (5) + Grammar (5) = 30 slides mélangées
  function buildLessonExercises(lesson, aiPack) {
    const content = LESSON_CONTENT[lesson.id] || LESSON_CONTENT["1.1"];
    const vocabList = content.vocab;
    const avatarName = state.avatar.name;
    const level = state.activeLevelNum || 1;

    // 1. Exactement 2 slides maximum de présentation de la leçon au début
    const half = Math.ceil(vocabList.length / 2);
    const introSlides = [
      {
        id: `${lesson.id}_intro_1`,
        type: "vocab_cards",
        skillLabel: state.lang === "ar" ? "تقديم الدرس (1/2)" : "Présentation de la leçon (1/2)",
        vocab: vocabList.slice(0, half)
      },
      {
        id: `${lesson.id}_intro_2`,
        type: "vocab_cards",
        skillLabel: state.lang === "ar" ? "تقديم الدرس (2/2)" : "Présentation de la leçon (2/2)",
        vocab: vocabList.slice(half)
      }
    ];

    // 2. 5 exercices VOCABULARY (Observation QCM, Matching intelligent, Mot intrus)
    const oddData = (aiPack && aiPack.odd_one_out && Array.isArray(aiPack.odd_one_out.items))
      ? aiPack.odd_one_out
      : content.odd;

    const vocabExercises = [
      {
        id: `${lesson.id}_voc_1`,
        type: "mcq_no_spoiler",
        skillLabel: "Vocabulary",
        target: vocabList[0],
        options: shuffleArray([vocabList[0], vocabList[2], vocabList[4]])
      },
      {
        id: `${lesson.id}_voc_2`,
        type: "matching",
        skillLabel: "Vocabulary",
        pairs: vocabList.slice(0, 4)
      },
      {
        id: `${lesson.id}_voc_3`,
        type: "odd_one_out",
        skillLabel: "Vocabulary",
        data: oddData
      },
      {
        id: `${lesson.id}_voc_4`,
        type: "mcq_no_spoiler",
        skillLabel: "Vocabulary",
        target: vocabList[5] || vocabList[1],
        options: shuffleArray([vocabList[5] || vocabList[1], vocabList[3], vocabList[7] || vocabList[0]])
      },
      {
        id: `${lesson.id}_voc_5`,
        type: "matching",
        skillLabel: "Vocabulary",
        pairs: vocabList.slice(4, 8).length >= 3 ? vocabList.slice(4, 8) : vocabList.slice(1, 5)
      }
    ];

    // 3. 5 exercices LISTENING (Écoute et choisis le bon mot)
    const listenExercises = [0, 1, 2, 3, 4].map((idx) => {
      const target = vocabList[(idx * 2) % vocabList.length];
      const distractors = vocabList.filter((v) => v.en !== target.en).slice(0, 2);
      return {
        id: `${lesson.id}_lis_${idx + 1}`,
        type: "listen_choose",
        skillLabel: "Listening",
        target,
        options: shuffleArray([target, ...distractors])
      };
    });

    // 4. 5 exercices SPEAKING (Répétition orale de phrases liées à la leçon)
    const speakList = content.speaking || [];
    const speakExercises = [0, 1, 2, 3, 4].map((idx) => {
      const item = speakList[idx % speakList.length];
      return {
        id: `${lesson.id}_spk_${idx + 1}`,
        type: "speaking",
        skillLabel: "Speaking",
        phraseEn: item.en.replace("Lina", avatarName),
        phraseFr: item.fr.replace("Lina", avatarName),
        phraseAr: (item.ar || item.fr).replace("لينا", avatarName)
      };
    });

    let skillPool = [...vocabExercises, ...listenExercises, ...speakExercises];

    // 5. Niveau 2 et 3 : + 5 exercices WRITING (Construction de phrase & écriture guidée)
    if (level >= 2) {
      const wb = content.grammarBuilder;
      const wr = content.writing || {
        prompt_fr: `Écris en anglais : « ${speakList[0].fr} »`,
        prompt_ar: `اكتب بالإنجليزية: « ${speakList[0].ar} »`,
        answer: speakList[0].en.replace(/[.!?]+$/, ""),
        hint_fr: "Observe bien les mots de la leçon.",
        hint_ar: "لاحظ كلمات الدرس جيداً."
      };
      const writingExercises = [
        {
          id: `${lesson.id}_wrt_1`,
          type: "word_order",
          skillLabel: "Writing",
          builder: wb
        },
        {
          id: `${lesson.id}_wrt_2`,
          type: "writing_input",
          skillLabel: "Writing",
          writing: wr
        },
        {
          id: `${lesson.id}_wrt_3`,
          type: "word_order",
          skillLabel: "Writing",
          builder: {
            promptFr: speakList[1].fr,
            promptAr: speakList[1].ar,
            emoji: "✍️",
            bank: shuffleArray(speakList[1].en.replace(/[.!?]+$/, "").split(" ")),
            answer: speakList[1].en.replace(/[.!?]+$/, ""),
            hint_fr: "Remets tous les mots de la phrase dans le bon ordre.",
            hint_ar: "رتّب جميع كلمات الجملة بالترتيب الصحيح."
          }
        },
        {
          id: `${lesson.id}_wrt_4`,
          type: "writing_input",
          skillLabel: "Writing",
          writing: {
            prompt_fr: `Écris en anglais le mot qui signifie « ${vocabList[0].fr} » :`,
            prompt_ar: `اكتب بالإنجليزية الكلمة التي تعني « ${vocabList[0].ar} » :`,
            answer: vocabList[0].en,
            hint_fr: `Ce mot commence par « ${vocabList[0].en[0]} ».`,
            hint_ar: `تبدأ هذه الكلمة بحرف « ${vocabList[0].en[0]} ».`
          }
        },
        {
          id: `${lesson.id}_wrt_5`,
          type: "writing_input",
          skillLabel: "Writing",
          writing: {
            prompt_fr: `Écris en anglais le mot qui signifie « ${vocabList[2].fr} » :`,
            prompt_ar: `اكتب بالإنجليزية الكلمة التي تعني « ${vocabList[2].ar} » :`,
            answer: vocabList[2].en,
            hint_fr: `Ce mot commence par « ${vocabList[2].en[0]} ».`,
            hint_ar: `تبدأ هذه الكلمة بحرف « ${vocabList[2].en[0]} ».`
          }
        }
      ];
      skillPool.push(...writingExercises);
    }

    // 6. Niveau 3 : + 5 exercices READING et + 5 exercices GRAMMAR (avec rappels)
    if (level >= 3) {
      const rd = content.reading || {
        passage: `${speakList[0].en} ${speakList[1].en} ${speakList[2].en}`,
        question_fr: "Quelle affirmation est vraie d'après le texte ?",
        question_ar: "أي عبارة صحيحة حسب النص؟",
        options: [
          { en: speakList[0].en, fr: speakList[0].fr, ar: speakList[0].ar },
          { en: "Nobody likes learning.", fr: "Personne n'aime apprendre.", ar: "لا أحد يحب التعلم." },
          { en: "It is snowing inside.", fr: "Il neige à l'intérieur.", ar: "الثلج يتساقط في الداخل." }
        ],
        answer: speakList[0].en
      };

      const readingExercises = [
        {
          id: `${lesson.id}_rd_1`,
          type: "reading_mcq",
          skillLabel: "Reading",
          reading: rd
        },
        {
          id: `${lesson.id}_rd_2`,
          type: "reading_mcq",
          skillLabel: "Reading",
          reading: {
            passage: `${speakList[2].en} ${speakList[3].en}`,
            question_fr: "Choisis la phrase qui correspond au texte lu :",
            question_ar: "اختر الجملة التي تطابق النص المقروء:",
            options: shuffleArray([
              { en: speakList[2].en, fr: speakList[2].fr, ar: speakList[2].ar },
              { en: "We forgot our books.", fr: "Nous avons oublié nos livres.", ar: "نسينا كتبنا." },
              { en: "The cat is sleeping.", fr: "Le chat dort.", ar: "القطة نائمة." }
            ]),
            answer: speakList[2].en
          }
        },
        {
          id: `${lesson.id}_rd_3`,
          type: "reading_mcq",
          skillLabel: "Reading",
          reading: {
            passage: `${speakList[3].en} ${speakList[4].en}`,
            question_fr: "Que nous apprend ce court passage ?",
            question_ar: "ماذا نتعلم من هذه الفقرة القصيرة؟",
            options: shuffleArray([
              { en: speakList[4].en, fr: speakList[4].fr, ar: speakList[4].ar },
              { en: "Yesterday was Sunday.", fr: "Hier c'était dimanche.", ar: "أمس كان الأحد." },
              { en: "She has three blue pens.", fr: "Elle a trois stylos bleus.", ar: "لديها ثلاثة أقلام زرقاء." }
            ]),
            answer: speakList[4].en
          }
        },
        {
          id: `${lesson.id}_rd_4`,
          type: "matching",
          skillLabel: "Reading",
          pairs: speakList.slice(0, 4).map((s) => ({ en: s.en, fr: s.fr, ar: s.ar }))
        },
        {
          id: `${lesson.id}_rd_5`,
          type: "reading_mcq",
          skillLabel: "Reading",
          reading: rd
        }
      ];

      const grRule = content.grammarRule || {
        title_fr: "Règle de Grammaire",
        title_ar: "قاعدة نحوية",
        text_fr: "Observe bien la structure de la phrase en anglais.",
        text_ar: "لاحظ جيداً تركيب الجملة في اللغة الإنجليزية.",
        exampleEn: speakList[0].en,
        exampleFr: speakList[0].fr,
        exampleAr: speakList[0].ar,
        board: speakList[0].en
      };

      const grammarExercises = [
        {
          id: `${lesson.id}_gr_1`,
          type: "grammar_rule",
          skillLabel: "Grammar",
          rule: grRule
        },
        {
          id: `${lesson.id}_gr_2`,
          type: "word_order",
          skillLabel: "Grammar",
          builder: content.grammarBuilder
        },
        {
          id: `${lesson.id}_gr_3`,
          type: "word_order",
          skillLabel: "Grammar",
          builder: {
            promptFr: speakList[2].fr,
            promptAr: speakList[2].ar,
            emoji: "🧩",
            bank: shuffleArray(speakList[2].en.replace(/[.!?]+$/, "").split(" ")),
            answer: speakList[2].en.replace(/[.!?]+$/, ""),
            hint_fr: "Respecte l'ordre sujet + verbe + complément.",
            hint_ar: "احترم ترتيب الفاعل ثم الفعل ثم المفعول."
          }
        },
        {
          id: `${lesson.id}_gr_4`,
          type: "word_order",
          skillLabel: "Grammar",
          builder: {
            promptFr: speakList[4].fr,
            promptAr: speakList[4].ar,
            emoji: "🧩",
            bank: shuffleArray(speakList[4].en.replace(/[.!?]+$/, "").split(" ")),
            answer: speakList[4].en.replace(/[.!?]+$/, ""),
            hint_fr: "Commence par le début de la phrase.",
            hint_ar: "ابدأ ببداية الجملة."
          }
        },
        {
          id: `${lesson.id}_gr_5`,
          type: "writing_input",
          skillLabel: "Grammar",
          writing: content.writing
        }
      ];

      skillPool.push(...readingExercises, ...grammarExercises);
    }

    // Mélange intelligent des compétences tout en gardant les 2 slides d'intro en premier
    return [...introSlides, ...shuffleArray(skillPool)];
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

  function escapeMarkup(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  }

  function compareWritingCharacters(expectedText, enteredText) {
    const expected = Array.from(String(expectedText || ""));
    const entered = Array.from(String(enteredText || ""));
    const rows = expected.length + 1;
    const cols = entered.length + 1;
    const costs = Array.from({ length: rows }, () => Array(cols).fill(0));
    for (let i = 0; i < rows; i++) costs[i][0] = i;
    for (let j = 0; j < cols; j++) costs[0][j] = j;
    for (let i = 1; i < rows; i++) {
      for (let j = 1; j < cols; j++) {
        const same = expected[i - 1].toLocaleLowerCase() === entered[j - 1].toLocaleLowerCase();
        costs[i][j] = same
          ? costs[i - 1][j - 1]
          : Math.min(costs[i - 1][j - 1] + 1, costs[i - 1][j] + 1, costs[i][j - 1] + 1);
      }
    }
    const ops = [];
    let i = expected.length;
    let j = entered.length;
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && expected[i - 1].toLocaleLowerCase() === entered[j - 1].toLocaleLowerCase() && costs[i][j] === costs[i - 1][j - 1]) {
        ops.push({ type: "ok", value: entered[j - 1] }); i--; j--;
      } else if (i > 0 && j > 0 && costs[i][j] === costs[i - 1][j - 1] + 1) {
        ops.push({ type: "bad", value: entered[j - 1] }); i--; j--;
      } else if (j > 0 && costs[i][j] === costs[i][j - 1] + 1) {
        ops.push({ type: "bad", value: entered[j - 1] }); j--;
      } else {
        ops.push({ type: "missing", value: expected[i - 1] }); i--;
      }
    }
    ops.reverse();
    const typedHtml = ops.filter((op) => op.type !== "missing").map((op) => op.value === " " ? " " : `<span class="letter-mark ${op.type}">${escapeMarkup(op.value)}</span>`).join("");
    const missingChars = ops.filter((op) => op.type === "missing").map((op) => op.value).join("");
    return { typedHtml, missingChars };
  }

  function alignBrowserTranscript(expectedSentence, transcript) {
    const rawExpected = String(expectedSentence || "").trim().split(/\s+/).filter(Boolean);
    const numberWords = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
    const spokenTokens = String(transcript || "").trim().split(/\s+/).filter(Boolean).flatMap((token) => {
      const clean = token.toLocaleLowerCase().replace(/[^a-z0-9']/g, "");
      if (/^(?:[0-9]){2,}$/.test(clean)) return [...clean].map((digit) => numberWords[Number(digit)] || digit);
      if (/^(?:10|[0-9])$/.test(clean)) return [numberWords[Number(clean)] || clean];
      return [token];
    });
    const normalize = (word) => word.toLocaleLowerCase().replace(/[^a-z0-9']/g, "");
    const compounds = new Set(["school bag", "good bye", "ice cream"]);
    const rawSpoken = [];
    const b = [];
    for (let index = 0; index < spokenTokens.length; index++) {
      const pair = `${normalize(spokenTokens[index])} ${normalize(spokenTokens[index + 1] || "")}`;
      if (compounds.has(pair)) {
        rawSpoken.push(`${spokenTokens[index]} ${spokenTokens[index + 1]}`);
        b.push(normalize(pair.replace(/\s/g, "")));
        index++;
      } else {
        rawSpoken.push(spokenTokens[index]);
        b.push(normalize(spokenTokens[index]));
      }
    }
    const a = rawExpected.map(normalize);
    const dp = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
    for (let i = 0; i <= a.length; i++) dp[i][0] = i;
    for (let j = 0; j <= b.length; j++) dp[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
      dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] : Math.min(dp[i - 1][j - 1] + 1, dp[i - 1][j] + 1, dp[i][j - 1] + 1);
    }
    const wordAlignment = [];
    const expectedAlignment = [];
    const missingWords = [];
    let correctCount = 0;
    let i = a.length, j = b.length;
    const ops = [];
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && a[i - 1] === b[j - 1] && dp[i][j] === dp[i - 1][j - 1]) { ops.push({ type: "equal", i: i - 1, j: j - 1 }); i--; j--; }
      else if (i > 0 && j > 0 && dp[i][j] === dp[i - 1][j - 1] + 1) { ops.push({ type: "replace", i: i - 1, j: j - 1 }); i--; j--; }
      else if (j > 0 && dp[i][j] === dp[i][j - 1] + 1) { ops.push({ type: "insert", j: j - 1 }); j--; }
      else { ops.push({ type: "delete", i: i - 1 }); i--; }
    }
    ops.reverse().forEach((op) => {
      if (op.type === "equal") { wordAlignment.push({ word: rawSpoken[op.j], correct: true }); expectedAlignment.push({ word: rawExpected[op.i], correct: true }); correctCount++; }
      else if (op.type === "replace") { wordAlignment.push({ word: rawSpoken[op.j], correct: false }); expectedAlignment.push({ word: rawExpected[op.i], correct: false }); missingWords.push(rawExpected[op.i]); }
      else if (op.type === "insert") wordAlignment.push({ word: rawSpoken[op.j], correct: false });
      else { expectedAlignment.push({ word: rawExpected[op.i], correct: false }); missingWords.push(rawExpected[op.i]); }
    });
    const accuracy = Math.round(correctCount / Math.max(1, a.length) * 100);
    return { transcript, expected: expectedSentence, accuracy_percent: accuracy, is_correct: accuracy >= 75, word_alignment: wordAlignment, expected_alignment: expectedAlignment, missing_words: missingWords, score_delta: accuracy >= 75 ? 12 : 2 };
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
      persistLessonResume();
    }
  }

  function lessonResumeStorageKey(lessonId = state.activeLesson?.id) {
    const student = state.currentUser?.email || state.studentName || "guest";
    return `funglish_lesson_resume_${encodeURIComponent(student)}_${lessonId || "unknown"}`;
  }

  function persistLessonResume() {
    if (!Array.isArray(state.lessonQueue) || !state.lessonQueue.length || !state.activeLesson?.id) return;
    try {
      localStorage.setItem(lessonResumeStorageKey(), JSON.stringify({
        lessonId: state.activeLesson.id,
        queue: state.lessonQueue,
        cursor: state.queueCursor,
        remediationMode: Boolean(state.remediationMode)
      }));
    } catch { /* Keep the lesson usable when browser storage is unavailable. */ }
  }

  function loadLessonResume(lessonId) {
    try {
      const saved = JSON.parse(localStorage.getItem(lessonResumeStorageKey(lessonId)) || "null");
      if (!saved || saved.lessonId !== lessonId || !Array.isArray(saved.queue) || !saved.queue.length) return null;
      const cursor = Number(saved.cursor);
      if (!Number.isInteger(cursor) || cursor < 0 || cursor >= saved.queue.length) return null;
      return saved;
    } catch { return null; }
  }

  function renderSlide() {
    hideUnwantedLessonBars();
    const currentExercise = state.lessonQueue[state.queueCursor];
    if (!currentExercise) return;
    persistLessonResume();

    const d = dict();
    const totalSteps = state.lessonQueue.length;
    const currentStepNum = state.queueCursor + 1;
    const counterLabel = document.getElementById("slide-counter-label");
    counterLabel.textContent = currentExercise.isRetry
      ? `${d.ui_retry_badge} • ${currentExercise.skillLabel} (${currentStepNum}/${totalSteps})`
      : `${currentExercise.skillLabel} (${currentStepNum}/${totalSteps})`;

    document.getElementById("slide-dots-row").innerHTML = state.lessonQueue
      .map((_, idx) => `<span class="s-dot ${idx <= state.queueCursor ? "on" : ""}"></span>`)
      .join("");

    const stage = document.getElementById("slide-stage-card");
    const fb = document.getElementById("slide-feedback");
    const hintBox = document.getElementById("ai-hint-box");
    const hintContent = document.getElementById("ai-hint-content");
    const hintBtn = document.getElementById("btn-ai-hint");
    if (hintBtn) hintBtn.textContent = d.ui_hint_btn(state.avatar.name);

    state.usedHint = false;
    state.slideAnswered = false;
    fb.classList.add("hidden");
    hintBox.classList.add("hidden");
    hintContent.classList.add("hidden");

    const isLastStep = state.queueCursor >= totalSteps - 1;
    const nextLabel = isLastStep ? d.ui_finish_lesson_btn : d.ui_next_btn;

    // === TYPE 1 : PRÉSENTATION DU VOCABULAIRE (2 SLIDES MAX AU DÉBUT) ===
    if (currentExercise.type === "vocab_cards") {
      state.listenedWords = new Set();
      const totalWords = currentExercise.vocab.length;

      const refreshListenProgress = () => {
        const heardCount = state.listenedWords.size;
        const allHeard = heardCount >= totalWords;
        const statusEl = document.getElementById("vocab-listen-status");
        if (statusEl) {
          statusEl.textContent = allHeard
            ? d.ui_listen_all_ok(heardCount, totalWords)
            : d.ui_listen_prompt(state.avatar.name, heardCount, totalWords);
        }
        setNextButtonState(allHeard, nextLabel);
      };

      stage.innerHTML = `
        <div style="padding:2px 4px 10px;">
          <h2 style="margin:0 0 8px;font-size:1.35rem;font-weight:900;color:#0f172a;">
            ${d.ui_vocab_title} — ${state.activeLesson.title}
          </h2>
          <div id="vocab-listen-status" style="background:#eff6ff;color:#1d4ed8;padding:8px 12px;border-radius:10px;font-size:0.84rem;font-weight:800;">
            ${d.ui_listen_prompt(state.avatar.name, 0, totalWords)}
          </div>
        </div>
        <div class="vocab-list-cards" style="gap:10px;">
          ${currentExercise.vocab
            .map((w) => {
              const translation = getTranslationForCurrentLang(w);
              return `
              <div class="vocab-row-card" data-word="${w.en}" style="display:flex;align-items:center;gap:14px;padding:12px 18px;border-radius:14px;border:1.5px solid #e2e8f0;background:#ffffff;cursor:pointer;">
                ${renderVisualBadge(w, 72)}
                <div dir="ltr" style="min-width:130px;font-size:1.12rem;font-weight:900;color:#0f172a;">
                  ${w.en}
                </div>
                <button type="button" class="vocab-audio-icon-btn" data-audio-word="${w.en}" style="width:36px;height:36px;border-radius:10px;border:none;background:#2563eb;color:#ffffff;display:inline-flex;align-items:center;justify-content:center;font-size:1rem;cursor:pointer;flex-shrink:0;">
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

    // === TYPE 2 : QCM OBSERVATION (IMAGE / COULEUR -> MOT) ===
    if (currentExercise.type === "mcq_no_spoiler") {
      setNextButtonState(false, nextLabel);
      const targetItem = currentExercise.target;

      hintBox.classList.remove("hidden");
      hintBtn.onclick = () => {
        state.usedHint = true;
        const firstLetter = targetItem.en.charAt(0).toUpperCase();
        hintContent.textContent = state.lang === "ar"
          ? `💡 تلميح من ${state.avatar.name} : الكلمة الإنجليزية تبدأ بحرف « ${firstLetter} » وتتكون من ${targetItem.en.length} أحرف.`
          : `💡 Indice de ${state.avatar.name} : Le mot anglais commence par la lettre « ${firstLetter} » et compte ${targetItem.en.length} lettres.`;
        hintContent.classList.remove("hidden");
      };

      const heroVisual = targetItem.colorHex
        ? `<div style="width:115px;height:115px;border-radius:50%;background:${targetItem.colorHex};border:4px solid #1e293b;margin:14px auto;box-shadow:0 8px 20px rgba(0,0,0,0.14);"></div>`
        : `<div class="mcq-hero-generated">${renderVisualBadge(targetItem, 140)}</div>`;

      stage.innerHTML = `
        <h3 style="text-align:center">${d.ui_q_observe}</h3>
        ${heroVisual}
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
            renderFeedback(fb, true, d.ui_bravo(state.studentName, 10));
          } else {
            recordMistakeForEndOfLesson(currentExercise);
            renderFeedback(fb, false, d.ui_wrong_retry);
            const aiRes = await evaluateAnswerWithAI(
              "Associer l'image au bon mot anglais",
              chosen,
              targetItem.en,
              state.lang === "ar"
                ? `الإجابة الصحيحة هي « ${targetItem.en} » (${getTranslationForCurrentLang(targetItem)}). سنعيد هذا السؤال في نهاية الدرس!`
                : `La bonne réponse est « ${targetItem.en} » (${getTranslationForCurrentLang(targetItem)}). Nous reverrons cette question à la fin de la leçon !`
            );
            renderFeedback(
              fb,
              false,
              state.lang === "ar" ? `❌ اختيارك « ${chosen} » غير صحيح.` : `❌ Ce n'est pas « ${chosen} ».`,
              aiRes.explanation,
              aiRes.visual_schema
            );
          }
        }
      });
      return;
    }

    // === TYPE 3 : MATCHING INTELLIGENT (AVEC COULEURS RÉELLES + TRADUCTION SELON LANGUE) ===
    if (currentExercise.type === "matching") {
      setNextButtonState(false, nextLabel);
      const pairs = currentExercise.pairs;
      const leftItems = shuffleArray(pairs);
      const rightItems = shuffleArray(pairs);

      let selectedEn = null;
      let matchedCount = 0;
      let hadError = false;

      stage.innerHTML = `
        <h3 style="text-align:center">${d.ui_q_match}</h3>
        <div class="matching-grid" dir="ltr">
          <div class="matching-col" id="match-left">
            ${leftItems
              .map(
                (p) => `
                <div class="match-card-btn" data-en="${p.en}">
                  <span>${p.en}</span>
                  <button type="button" class="inline-speaker-btn" data-listen="${p.en}">🔊</button>
                </div>`
              )
              .join("")}
          </div>
          <div class="matching-col" id="match-right">
            ${rightItems
              .map((p) => {
                const tr = getTranslationForCurrentLang(p);
                const badge = p.colorHex
                  ? `<span style="display:inline-block;width:22px;height:22px;border-radius:50%;background:${p.colorHex};border:2px solid #1e293b;margin-inline-end:8px;flex-shrink:0;"></span>`
                  : renderVisualBadge(p, 32);
                return `<button type="button" class="match-card-btn" data-tr="${tr}" style="justify-content:center;">${badge}<span>${tr}</span></button>`;
              })
              .join("")}
          </div>
        </div>
      `;

      const leftCards = stage.querySelectorAll("#match-left .match-card-btn");
      const rightBtns = stage.querySelectorAll("#match-right .match-card-btn");

      stage.querySelectorAll("#match-left .inline-speaker-btn").forEach((spk) => {
        spk.addEventListener("click", (e) => {
          e.stopPropagation();
          speak(spk.dataset.listen);
        });
      });

      leftCards.forEach((card) => {
        card.addEventListener("click", () => {
          if (card.classList.contains("matched")) return;
          leftCards.forEach((c) => c.classList.remove("selected"));
          card.classList.add("selected");
          selectedEn = card.dataset.en;
        });
      });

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
              renderFeedback(fb, true, d.ui_bravo(state.studentName, 12));
            }
          } else {
            btn.classList.add("wrong");
            if (leftCard) leftCard.classList.add("wrong");
            if (!hadError) {
              hadError = true;
              recordMistakeForEndOfLesson(currentExercise);
            }
            renderFeedback(fb, false, d.ui_match_wrong(selectedEn, btn.dataset.tr));
            setTimeout(() => {
              btn.classList.remove("wrong");
              if (leftCard) leftCard.classList.remove("wrong");
            }, 650);
          }
        });
      });
      return;
    }

    // === TYPE 4 : LISTENING (ÉCOUTE ET CHOISIS) ===
    if (currentExercise.type === "listen_choose") {
      setNextButtonState(false, nextLabel);
      const target = currentExercise.target;

      hintBox.classList.remove("hidden");
      hintBtn.onclick = () => {
        state.usedHint = true;
        speak(target.en, true);
        hintContent.textContent = state.lang === "ar"
          ? `💡 تلميح من ${state.avatar.name} : استمع جيداً للنطق البطيء الذي تم تشغيله للتو!`
          : `💡 Indice de ${state.avatar.name} : Écoute bien la prononciation lente qui vient d'être jouée !`;
        hintContent.classList.remove("hidden");
      };

      stage.innerHTML = `
        <h3 style="text-align:center">${d.ui_q_listen}</h3>
        <div style="text-align:center;margin:16px 0;">
          <button type="button" id="btn-play-target-audio" class="fg-cta-btn" style="border-radius:999px;padding:14px 28px;">
            ${d.ui_listen_voice(state.avatar.name)}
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
            renderFeedback(fb, true, d.ui_bravo(state.studentName, 10));
          } else {
            recordMistakeForEndOfLesson(currentExercise);
            renderFeedback(
              fb,
              false,
              state.lang === "ar"
                ? `❌ اخترت « ${chosen} »، لكن الكلمة المنطوقة كانت « ${target.en} » (${getTranslationForCurrentLang(target)}).`
                : `❌ Tu as choisi « ${chosen} », mais le mot prononcé était « ${target.en} » (${getTranslationForCurrentLang(target)}).`
            );
          }
        }
      });
      return;
    }

    // === TYPE 5 : MOT INTRUS (ODD ONE OUT) ===
    if (currentExercise.type === "odd_one_out") {
      setNextButtonState(false, nextLabel);
      const odd = currentExercise.data;
      const qText = state.lang === "ar" ? (odd.question_ar || odd.question_fr) : odd.question_fr;
      const hintText = state.lang === "ar" ? (odd.hint_ar || odd.hint_fr) : odd.hint_fr;
      const explText = state.lang === "ar" ? (odd.explanation_ar || odd.explanation_fr) : odd.explanation_fr;

      hintBox.classList.remove("hidden");
      hintBtn.onclick = () => {
        state.usedHint = true;
        hintContent.textContent = `${d.ui_hint_btn(state.avatar.name)} : ${hintText}`;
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
            renderFeedback(fb, true, d.ui_bravo(state.studentName, 12), explText);
          } else {
            recordMistakeForEndOfLesson(currentExercise);
            renderFeedback(
              fb,
              false,
              state.lang === "ar"
                ? `❌ الكلمة الدخيلة كانت « ${odd.answer} ». سنعيدها في نهاية الدرس!`
                : `❌ L'intrus était « ${odd.answer} ». Tu la referas à la fin de la leçon !`,
              explText
            );
          }
        }
      });
      return;
    }

    // === TYPE 6 : RÈGLE DE GRAMMAIRE (NIVEAU 3) ===
    if (currentExercise.type === "grammar_rule") {
      setNextButtonState(true, nextLabel);
      const r = currentExercise.rule;
      const rTitle = state.lang === "ar" ? (r.title_ar || r.title_fr) : r.title_fr;
      const rText = state.lang === "ar" ? (r.text_ar || r.text_fr) : r.text_fr;
      const exTr = state.lang === "ar" ? (r.exampleAr || r.exampleFr) : r.exampleFr;
      const ruleLabel = state.lang === "ar" ? "القاعدة" : state.lang === "en" ? "Rule" : "Règle";
      const exampleLabel = state.lang === "ar" ? "مثال" : state.lang === "en" ? "Example" : "Exemple";

      stage.innerHTML = `
        <h3 class="simple-grammar-title">${rTitle}</h3>
        <section class="simple-grammar-card">
          <strong class="simple-grammar-label">${ruleLabel}</strong>
          <p class="grammar-explanation">${rText}</p>
        </section>
        <section class="simple-grammar-card simple-grammar-example">
          <strong class="simple-grammar-label">${exampleLabel}</strong>
          <div class="grammar-example-pill" dir="ltr">
            <span>${r.exampleEn} <em>— ${exTr}</em></span>
            <button type="button" class="inline-speaker-btn" id="btn-speak-grammar-ex" aria-label="Listen to the example">🔊</button>
          </div>
        </section>
      `;
      document.getElementById("btn-speak-grammar-ex").addEventListener("click", () => speak(r.exampleEn));
      return;
    }

    // === TYPE 7 : CONSTRUCTION DE PHRASE (WORD ORDER) ===
    if (currentExercise.type === "word_order") {
      setNextButtonState(false, nextLabel);
      const gb = currentExercise.builder;
      const promptDisplay = state.lang === "ar" ? (gb.promptAr || gb.promptFr) : gb.promptFr;
      const hintDisplay = state.lang === "ar" ? (gb.hint_ar || gb.hint_fr) : gb.hint_fr;

      hintBox.classList.remove("hidden");
      hintBtn.onclick = () => {
        state.usedHint = true;
        hintContent.textContent = `${d.ui_hint_btn(state.avatar.name)} : ${hintDisplay}`;
        hintContent.classList.remove("hidden");
      };

      stage.innerHTML = `
        <h3 style="text-align:center">${d.ui_q_build}</h3>
        <div class="builder-header">
          ${gb.img ? `<img src="${gb.img}" alt="Indice" />` : `<div class="builder-emoji">${gb.emoji || "🧩"}</div>`}
          <div class="builder-prompt">
            <span>${d.ui_q_build_sub}</span>
            <strong>« ${promptDisplay} »</strong>
          </div>
        </div>
        <div class="word-order-result hidden" id="word-order-result" aria-live="polite"></div>
        <div class="answer-strip" id="answer-strip" dir="ltr" aria-label="Phrase construite"></div>
        <div class="word-bank" id="word-bank" dir="ltr">
          ${gb.bank.map((w, i) => `<button type="button" class="word-tile" data-idx="${i}" data-word="${w}">${w}</button>`).join("")}
        </div>
        <button type="button" class="validate-choice-btn" id="btn-validate-order" disabled>${d.ui_validate_btn}</button>
      `;

      const strip = document.getElementById("answer-strip");
      const result = document.getElementById("word-order-result");
      const validateOrderBtn = document.getElementById("btn-validate-order");
      const chosen = [];
      let orderLocked = false;

      function refreshStrip() {
        strip.innerHTML = chosen
          .map((item, idx) => `<button type="button" class="word-tile" data-remove="${idx}">${item.word}</button>`)
          .join("");
        validateOrderBtn.disabled = chosen.length === 0 || orderLocked;

        strip.querySelectorAll("[data-remove]").forEach((btn) => {
          btn.addEventListener("click", () => {
            if (orderLocked) return;
            const rIdx = Number(btn.dataset.remove);
            const removed = chosen.splice(rIdx, 1)[0];
            const bankBtn = stage.querySelector(`#word-bank [data-idx="${removed.idx}"]`);
            if (bankBtn) bankBtn.classList.remove("used");
            refreshStrip();
          });
        });
      }

      stage.querySelectorAll("#word-bank .word-tile").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (orderLocked) return;
          const idx = btn.dataset.idx;
          const word = btn.dataset.word;
          btn.classList.add("used");
          chosen.push({ idx, word });
          refreshStrip();
        });
      });

      validateOrderBtn.addEventListener("click", async () => {
        if (orderLocked || chosen.length === 0) return;
        orderLocked = true;
        validateOrderBtn.disabled = true;
        state.slideAnswered = true;
        setNextButtonState(true, nextLabel);

        const sentence = chosen.map((c) => c.word).join(" ");
        const normalize = (s) => s.toLowerCase().replace(/[.!?,]+/g, "").replace(/\s+/g, " ").trim();
        const expectedWords = normalize(gb.answer).split(" ");
        const wordStatus = chosen.map((item, index) => ({
          word: item.word,
          correct: normalize(item.word) === (expectedWords[index] || "")
        }));
        result.classList.remove("hidden");
        result.innerHTML = `<span class="word-order-result-label">${state.lang === "en" ? "Your sentence:" : state.lang === "ar" ? "جملتك:" : "Ta phrase :"}</span><div class="word-order-marked" dir="ltr">${wordStatus.map((item) => `<span class="order-word ${item.correct ? "ok" : "bad"}">${item.word}</span>`).join("")}</div>`;
        if (normalize(sentence) === normalize(gb.answer)) {
          speak(gb.answer);
          awardStars(15);
          updateHud();
          saveProgressToServer();
          renderFeedback(fb, true, d.ui_bravo(state.studentName, 15));
        } else {
          recordMistakeForEndOfLesson(currentExercise);
          renderFeedback(fb, false, d.ui_wrong_retry);
          const aiRes = await evaluateAnswerWithAI(
            `Construire la phrase : ${promptDisplay}`,
            sentence,
            gb.answer,
            state.lang === "ar"
              ? `الترتيب الصحيح هو: « ${gb.answer} ».`
              : `Le bon ordre est : « ${gb.answer} ».`
          );
          renderFeedback(
            fb,
            false,
            state.lang === "ar"
              ? `❌ الجملة الصحيحة هي « ${gb.answer} ».`
              : `❌ La bonne phrase est « ${gb.answer} ».`,
            aiRes.explanation,
            aiRes.visual_schema
          );
        }
      });
      return;
    }

    // === TYPE 8 : WRITING (ÉCRITURE GUIDÉE EN ANGLAIS — NIVEAU 2 ET 3) ===
    if (currentExercise.type === "writing_input") {
      setNextButtonState(false, nextLabel);
      const wr = currentExercise.writing;
      const promptText = state.lang === "ar" ? (wr.prompt_ar || wr.prompt_fr) : wr.prompt_fr;
      const hintText = state.lang === "ar" ? (wr.hint_ar || wr.hint_fr) : wr.hint_fr;

      hintBox.classList.remove("hidden");
      hintBtn.onclick = () => {
        state.usedHint = true;
        hintContent.textContent = `${d.ui_hint_btn(state.avatar.name)} : ${hintText}`;
        hintContent.classList.remove("hidden");
      };

      stage.innerHTML = `
        <h3 style="text-align:center">${d.ui_q_write}</h3>
        <div class="grammar-example-pill" style="justify-content:center;font-weight:800;margin:14px 0;">
          <span>${promptText}</span>
        </div>
        <div style="max-width:460px;margin:12px auto;">
          <input type="text" id="writing-text-input" dir="ltr" placeholder="${d.ui_write_ph}" style="width:100%;padding:14px 16px;border-radius:14px;border:2px solid #cbd5e1;font-size:1.05rem;font-weight:700;" />
        </div>
        <div id="writing-character-review" class="writing-character-review hidden" aria-live="polite"></div>
        <button type="button" class="validate-choice-btn" id="btn-validate-writing" disabled>${d.ui_validate_btn}</button>
      `;

      const inputEl = document.getElementById("writing-text-input");
      const valBtn = document.getElementById("btn-validate-writing");
      let locked = false;

      inputEl.addEventListener("input", () => {
        if (!locked) valBtn.disabled = inputEl.value.trim().length === 0;
      });

      valBtn.addEventListener("click", async () => {
        if (locked || !inputEl.value.trim()) return;
        locked = true;
        valBtn.disabled = true;
        inputEl.disabled = true;
        state.slideAnswered = true;
        setNextButtonState(true, nextLabel);

        const userVal = inputEl.value.trim();
        const normalize = (s) => s.toLowerCase().replace(/[.!?,]+/g, "").replace(/\s+/g, " ").trim();
        const characterReview = compareWritingCharacters(wr.answer, userVal);
        const reviewBox = document.getElementById("writing-character-review");
        reviewBox.innerHTML = `
          <span class="writing-review-label">${state.lang === "en" ? "Your letters:" : state.lang === "ar" ? "حروفك:" : "Tes lettres :"}</span>
          <span class="writing-review-text" dir="ltr">${characterReview.typedHtml || "&nbsp;"}</span>
          ${characterReview.missingChars ? `<span class="writing-missing-label">${state.lang === "en" ? "Missing:" : state.lang === "ar" ? "الحروف الناقصة:" : "Lettres manquantes :"}</span><span class="writing-missing-text" dir="ltr">${escapeMarkup(characterReview.missingChars)}</span>` : ""}
        `;
        reviewBox.classList.remove("hidden");

        if (normalize(userVal) === normalize(wr.answer)) {
          speak(wr.answer);
          awardStars(15);
          updateHud();
          saveProgressToServer();
          renderFeedback(fb, true, d.ui_bravo(state.studentName, 15));
        } else {
          recordMistakeForEndOfLesson(currentExercise);
          renderFeedback(fb, false, d.ui_wrong_retry);
          const aiRes = await evaluateAnswerWithAI(
            promptText,
            userVal,
            wr.answer,
            state.lang === "ar"
              ? `الإجابة الصحيحة هي: « ${wr.answer} ».`
              : `La réponse attendue est : « ${wr.answer} ».`
          );
          renderFeedback(
            fb,
            false,
            state.lang === "ar" ? `❌ الإجابة الصحيحة: « ${wr.answer} »` : `❌ Réponse attendue : « ${wr.answer} »`,
            aiRes.explanation,
            aiRes.visual_schema
          );
        }
      });
      return;
    }

    // === TYPE 9 : READING COMPREHENSION (NIVEAU 3) ===
    if (currentExercise.type === "reading_mcq") {
      setNextButtonState(false, nextLabel);
      const rd = currentExercise.reading;
      const qText = state.lang === "ar" ? (rd.question_ar || rd.question_fr) : rd.question_fr;

      stage.innerHTML = `
        <h3 style="text-align:center">${d.ui_q_read}</h3>
        <div class="listening-passage-card" dir="ltr">
          <span aria-hidden="true">🔊</span>
          <button type="button" class="btn-listen-passage" id="btn-read-passage">${state.lang === "en" ? "Listen to the passage" : state.lang === "ar" ? "استمع إلى النص" : "Écouter le texte"}</button>
        </div>
        <p style="font-weight:800;text-align:center;margin:12px 0;">${qText}</p>
        <div id="reading-framed-box"></div>
      `;

      document.getElementById("btn-read-passage").addEventListener("click", () => speak(rd.passage));

      renderFramedMcqExercise({
        container: document.getElementById("reading-framed-box"),
        optionsList: rd.options,
        correctAnswer: rd.answer,
        onValidated: (isCorrect) => {
          state.slideAnswered = true;
          setNextButtonState(true, nextLabel);
          if (isCorrect) {
            awardStars(12);
            updateHud();
            saveProgressToServer();
            renderFeedback(fb, true, d.ui_bravo(state.studentName, 12));
          } else {
            recordMistakeForEndOfLesson(currentExercise);
            renderFeedback(
              fb,
              false,
              state.lang === "ar"
                ? `❌ الإجابة الصحيحة حسب النص هي: « ${rd.answer} ».`
                : `❌ La bonne réponse d'après le texte est : « ${rd.answer} ».`
            );
          }
        }
      });
      return;
    }

    // === TYPE 10 : EXPRESSION ORALE (SPEAKING) ===
    if (currentExercise.type === "speaking") {
      setNextButtonState(false, nextLabel);
      const phraseTr = state.lang === "ar" ? (currentExercise.phraseAr || currentExercise.phraseFr) : currentExercise.phraseFr;

      stage.innerHTML = `
        <div class="speaking-card">
          <div class="speaking-header">
            <div class="speaking-avatar-circle">${state.avatar.img}</div>
            <div>
              <span class="speaking-badge">${d.ui_q_speak}</span>
              <p class="speaking-sub">${d.ui_speak_sub}</p>
            </div>
          </div>

          <div class="speaking-phrase-box">
            <div id="speaking-phrase-display" dir="ltr" style="display:flex;justify-content:center;">
              ${renderClickableEnglish(currentExercise.phraseEn, phraseTr, "font-size:1.35rem;font-weight:900;")}
            </div>
            <div id="speaking-word-alignment" class="word-alignment-row" dir="ltr"></div>
          </div>

          <div class="speaking-actions">
            <button type="button" class="btn-listen-phrase" id="btn-listen-speak">${d.ui_speak_listen(state.avatar.name)}</button>
            <button type="button" class="btn-mic-record" id="btn-mic-record">${d.ui_speak_record}</button>
          </div>
          <div id="speech-result-text" class="speech-result-text"></div>
        </div>
      `;

      bindClickablePhrases(stage);

      const listenBtn = document.getElementById("btn-listen-speak");
      const micBtn = document.getElementById("btn-mic-record");
      const resultText = document.getElementById("speech-result-text");
      const alignRow = document.getElementById("speaking-word-alignment");

      listenBtn.addEventListener("click", () => speak(currentExercise.phraseEn));

      micBtn.addEventListener("click", async () => {
        if (state.mediaRecorder && state.mediaRecorder.state === "recording") {
          state.mediaRecorder.stop();
          return;
        }
        if (state.currentAudio) {
          state.currentAudio.pause();
          state.currentAudio.currentTime = 0;
          state.currentAudio = null;
        }
        if ("speechSynthesis" in window) window.speechSynthesis.cancel();
        fb.classList.add("hidden");
        alignRow.replaceChildren();
        resultText.className = "speech-result-text";
        resultText.textContent = "";
        state.slideAnswered = false;
        setNextButtonState(false, nextLabel);
        try {
          if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
            throw new Error("microphone_unavailable");
          }
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          state.audioChunks = [];
          const recorder = new MediaRecorder(stream);
          state.mediaRecorder = recorder;

          recorder.ondataavailable = (e) => {
            if (e.data.size > 0) state.audioChunks.push(e.data);
          };

          recorder.onstop = async () => {
            stream.getTracks().forEach((t) => t.stop());
            micBtn.classList.remove("recording");
            micBtn.textContent = d.ui_speak_record;
            micBtn.disabled = true;
            resultText.className = "speech-result-text is-pending";
            resultText.textContent = d.ui_speak_analyzing;

            if (fallbackRecognition) {
              try { fallbackRecognition.stop(); } catch {}
              await Promise.race([fallbackRecognitionDone, new Promise((resolve) => setTimeout(resolve, 1500))]);
            }

            const recordedType = state.audioChunks.find((chunk) => chunk.type)?.type || recorder.mimeType || "audio/webm";
            const extension = recordedType.includes("mp4") ? "mp4" : recordedType.includes("ogg") ? "ogg" : "webm";
            const audioBlob = new Blob(state.audioChunks, { type: recordedType });
            const formData = new FormData();
            formData.append("audio", audioBlob, `speaking.${extension}`);
            formData.append("expected_sentence", currentExercise.phraseEn);
            formData.append("language", state.lang);
            formData.append("age", String(state.studentAge || 8));

            try {
              let data;
              try {
                const res = await fetch(`${API_BASE}/api/ai/speak`, { method: "POST", body: formData });
                data = await res.json().catch(() => ({}));
                if (!res.ok) throw new Error(data.detail || "speech_analysis_failed");
              } catch (apiError) {
                if (!fallbackTranscript.trim()) throw apiError;
                data = alignBrowserTranscript(currentExercise.phraseEn, fallbackTranscript);
                data.feedback = state.lang === "en"
                  ? "Your spoken words are marked below. Green words match; red words need practice."
                  : state.lang === "ar"
                    ? "الكلمات التي نطقتها ملوّنة أدناه. الأخضر صحيح والأحمر يحتاج إلى تدريب."
                    : "Les mots reconnus sont indiqués ci-dessous. En vert, ils sont corrects; en rouge, à retravailler.";
                data.explanation = "";
              }

              alignRow.replaceChildren();
              const transcriptLabel = document.createElement("span");
              transcriptLabel.className = "speech-transcript-label";
              transcriptLabel.textContent = state.lang === "ar" ? "ما قلته:" : state.lang === "en" ? "What you said:" : "Tu as prononcé :";
              alignRow.appendChild(transcriptLabel);
              const recognizedTranscript = String(data.transcript || fallbackTranscript || "").trim();
              if (recognizedTranscript) {
                const localAlignment = alignBrowserTranscript(currentExercise.phraseEn, recognizedTranscript);
                data = { ...data, ...localAlignment, feedback: data.feedback, explanation: data.explanation };
              }
              if (Array.isArray(data.word_alignment) && data.word_alignment.length) {
                data.word_alignment.forEach((word) => {
                  const chip = document.createElement("span");
                  chip.className = `align-chip ${word.correct ? "ok" : "bad"}`;
                  chip.textContent = String(word.word || "");
                  alignRow.appendChild(chip);
                });
              } else {
                const transcript = document.createElement("span");
                transcript.className = "align-chip bad";
                transcript.textContent = String(data.transcript || (state.lang === "ar" ? "لم يتم التعرف على الكلمات" : state.lang === "en" ? "No words recognized" : "Aucun mot reconnu"));
                alignRow.appendChild(transcript);
              }
              if (Array.isArray(data.expected_alignment) && data.expected_alignment.length) {
                const expectedLabel = document.createElement("span");
                expectedLabel.className = "speech-transcript-label";
                expectedLabel.textContent = state.lang === "ar" ? "الجملة المطلوبة:" : state.lang === "en" ? "Expected phrase:" : "Phrase attendue :";
                alignRow.appendChild(expectedLabel);
                data.expected_alignment.forEach((word) => {
                  const chip = document.createElement("span");
                  chip.className = `align-chip ${word.correct ? "ok" : "bad"}`;
                  chip.textContent = String(word.word || "");
                  alignRow.appendChild(chip);
                });
              }
              if (Array.isArray(data.missing_words) && data.missing_words.length) {
                const missing = document.createElement("span");
                missing.className = "speech-missing-words";
                missing.textContent = state.lang === "ar"
                  ? `Mots manquants : ${data.missing_words.join(", ")}`
                  : state.lang === "en"
                    ? `Missing words: ${data.missing_words.join(", ")}`
                    : `Mots manquants : ${data.missing_words.join(", ")}`;
                alignRow.appendChild(missing);
              }

              state.slideAnswered = true;
              setNextButtonState(true, nextLabel);
              micBtn.disabled = false;

              if (data.is_correct === true) {
                const points = Number(data.score_delta) > 0 ? Number(data.score_delta) : 12;
                awardStars(points);
                updateHud();
                saveProgressToServer();
                resultText.className = "speech-result-text";
                resultText.textContent = data.feedback || d.ui_bravo(state.studentName, points);
                if (data.explanation) resultText.title = data.explanation;
              } else {
                recordMistakeForEndOfLesson(currentExercise);
                resultText.className = "speech-result-text is-error";
                resultText.textContent = data.feedback || (state.lang === "en" ? "You made a mistake. Check the words in red and try again." : state.lang === "ar" ? "هناك خطأ. راجع الكلمات الحمراء وحاول مرة أخرى." : "Tu as fait une erreur. Regarde les mots en rouge et réessaie.");
              }
            } catch (error) {
              state.slideAnswered = false;
              setNextButtonState(false, nextLabel);
              micBtn.disabled = false;
              alignRow.replaceChildren();
              resultText.className = "speech-result-text is-error";
              resultText.textContent = state.lang === "en"
                ? "I couldn't analyze this recording. Check your connection and microphone, then try again."
                : state.lang === "ar"
                  ? "تعذر تحليل التسجيل. تحقق من الاتصال والميكروفون ثم حاول مرة أخرى."
                  : "Je n’ai pas pu analyser cet enregistrement. Vérifie la connexion et le micro, puis réessaie.";
            }
            window.setTimeout(startFunMusic, 450);
          };

          let fallbackTranscript = "";
          let fallbackRecognition = null;
          let resolveFallbackRecognition;
          let fallbackRecognitionDone = new Promise((resolve) => { resolveFallbackRecognition = resolve; });
          const SpeechRecognitionApi = window.SpeechRecognition || window.webkitSpeechRecognition;
          if (SpeechRecognitionApi) {
            fallbackRecognition = new SpeechRecognitionApi();
            fallbackRecognition.lang = "en-US";
            fallbackRecognition.continuous = false;
            fallbackRecognition.interimResults = false;
            fallbackRecognition.maxAlternatives = 1;
            fallbackRecognition.onresult = (event) => {
              fallbackTranscript = event.results?.[0]?.[0]?.transcript || "";
            };
            fallbackRecognition.onend = () => resolveFallbackRecognition();
            fallbackRecognition.onerror = () => resolveFallbackRecognition();
            try { fallbackRecognition.start(); } catch { fallbackRecognition = null; resolveFallbackRecognition(); }
          } else {
            resolveFallbackRecognition();
          }

          recorder.start();
          stopFunMusic();
          micBtn.classList.add("recording");
          micBtn.textContent = d.ui_speak_stop;
        } catch (error) {
          state.slideAnswered = true;
          setNextButtonState(true, nextLabel);
          resultText.className = "speech-result-text is-error";
          resultText.textContent = state.lang === "en"
            ? "Microphone access is unavailable. Allow microphone access, then try again."
            : state.lang === "ar"
              ? "الميكروفون غير متاح. اسمح باستخدامه ثم حاول مرة أخرى."
              : "Le micro est inaccessible. Autorise son utilisation, puis réessaie.";
        }
      });
    }
  }

  async function startSlides() {
    showScreen("screen-lesson");
    const saved = loadLessonResume(state.activeLesson.id);
    if (saved) {
      state.lessonQueue = saved.queue;
      state.queueCursor = saved.cursor;
      state.remediationMode = Boolean(saved.remediationMode);
      renderSlide();
      return;
    }
    const stage = document.getElementById("slide-stage-card");
    stage.innerHTML = `<div style="text-align:center;padding:42px 16px;font-weight:800;color:#1d4ed8;">${
      state.lang === "ar"
        ? `⏳ ${state.avatar.name} يُحضّر درس « ${state.activeLesson.title} »...`
        : `⏳ ${state.avatar.name} prépare la leçon « ${state.activeLesson.title} »...`
    }</div>`;
    setNextButtonState(false, dict().ui_next_btn);

    const aiPack = await fetchAILessonPack(state.activeLesson);
    state.lessonQueue = buildLessonExercises(state.activeLesson, aiPack);
    state.queueCursor = 0;
    state.remediationMode = false;
    persistLessonResume();
    renderSlide();
  }

  function advanceToNextLessonOrChapter() {
    const currentLessonId = state.activeLesson.id;
    try { localStorage.removeItem(lessonResumeStorageKey(currentLessonId)); } catch {}
    state.completedLessons.add(currentLessonId);

    const chapters = getActiveChaptersList();
    const currentChapter = chapters.find((c) => c.number === state.activeChapterNum) || chapters[0];
    const currentIdx = currentChapter.lessons.findIndex((l) => l.id === currentLessonId);
    let nextStep = { type: "chapters" };

    if (currentIdx >= 0 && currentIdx + 1 < currentChapter.lessons.length) {
      const nextLesson = currentChapter.lessons[currentIdx + 1];
      state.unlockedLessons.add(nextLesson.id);
      state.pendingAvatarWalk = { chapterNumber: currentChapter.number, fromIndex: currentIdx };
      nextStep = { type: "city", chapterNumber: currentChapter.number };
    } else {
      const nextChapter = chapters.find((c) => c.number === currentChapter.number + 1);
      if (nextChapter) {
        nextChapter.unlocked = true;
        state.unlockedLessons.add(nextChapter.lessons[0].id);
        nextStep = { type: "city", chapterNumber: nextChapter.number };
      }
    }

    const leavesToCelebrate = state.pendingLeafGains;
    state.pendingLeafGains = 0;

    persistLessonProgress();
    recordLessonActivity();
    saveProgressToServer();
    renderChapters();
    updateHud();

    const continueToNextStep = () => {
      if (nextStep.type === "city") {
        openChapterCity(nextStep.chapterNumber, state.activeLevelNum);
      } else {
        showScreen("screen-chapters");
      }
    };

    const chapterCompleted = currentIdx === currentChapter.lessons.length - 1;
    const afterLeavesCelebration = () => {
      if (chapterCompleted) {
        showChapterCelebration(currentChapter, nextStep, continueToNextStep);
      } else {
        continueToNextStep();
      }
    };

    if (leavesToCelebrate > 0) {
      showRewardCelebration(leavesToCelebrate, afterLeavesCelebration);
    } else {
      afterLeavesCelebration();
    }
  }

  async function openLevelAssessmentModal() {
    const existing = document.getElementById("level-assessment-modal");
    if (existing) existing.remove();

    const overlay = document.createElement("div");
    overlay.id = "level-assessment-modal";
    overlay.className = "modal-overlay";
    overlay.innerHTML = `
      <div class="modal-card palace-modal-card" style="max-width:560px;">
        <div class="modal-header">
          <h3>🌟 ${state.lang === "ar" ? "التحدي النهائي للفصول الثلاثة" : "Défi Final des 3 Chapitres"}</h3>
          <button type="button" class="close-btn" id="close-level-modal">✕</button>
        </div>
        <div id="level-test-body" style="padding:12px 0;font-weight:700;">
          ${state.lang === "ar" ? `⏳ ${state.avatar.name} يُحضّر أسئلة التحدي...` : `⏳ ${state.avatar.name} prépare ton défi final...`}
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
    document.getElementById("close-level-modal").onclick = () => overlay.remove();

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
        pass_score: 3,
        questions: [
          {
            prompt_fr: "Comment dit-on « Bonjour » le matin ?",
            prompt_ar: "كيف نقول « صباح الخير » بالإنجليزية؟",
            options: [
              { en: "Good morning", fr: "Bonjour (matin)", ar: "صباح الخير" },
              { en: "Goodbye", fr: "Au revoir", ar: "إلى اللقاء" },
              { en: "Blue", fr: "Bleu", ar: "أزرق" }
            ],
            answer: "Good morning"
          },
          {
            prompt_fr: "Quel mot désigne un animal de la ferme ?",
            prompt_ar: "أي كلمة تدل على حيوان في المزرعة؟",
            options: [
              { en: "Cow", fr: "Vache", ar: "بقرة" },
              { en: "Pencil", fr: "Crayon", ar: "قلم رصاص" },
              { en: "Sunday", fr: "Dimanche", ar: "الأحد" }
            ],
            answer: "Cow"
          },
          {
            prompt_fr: "Complète : « I ___ red apples. »",
            prompt_ar: "أكمل الجملة: « I ___ red apples. »",
            options: [
              { en: "like", fr: "aime", ar: "أحب" },
              { en: "ruler", fr: "règle", ar: "مسطرة" },
              { en: "yellow", fr: "jaune", ar: "أصفر" }
            ],
            answer: "like"
          }
        ]
      };
    }

    let qIdx = 0;
    let score = 0;
    const bodyEl = document.getElementById("level-test-body");

    function renderTestQuestion() {
      const q = testData.questions[qIdx];
      const qPrompt = state.lang === "ar" ? (q.prompt_ar || q.prompt_fr) : q.prompt_fr;
      bodyEl.innerHTML = `
        <div style="font-size:0.85rem;color:#64748b;margin-bottom:6px;">
          Question ${qIdx + 1} / ${testData.questions.length}
        </div>
        <p style="font-size:1.08rem;font-weight:900;margin-bottom:10px;">${qPrompt}</p>
        <div id="level-test-options"></div>
        <div id="level-test-fb" class="hidden" style="margin-top:10px;"></div>
      `;

      renderFramedMcqExercise({
        container: document.getElementById("level-test-options"),
        optionsList: q.options,
        correctAnswer: q.answer,
        onValidated: (isOk) => {
          const fbBox = document.getElementById("level-test-fb");
          fbBox.classList.remove("hidden");
          if (isOk) {
            score++;
            fbBox.className = "feedback-banner";
            fbBox.textContent = state.lang === "ar" ? "✅ إجابة صحيحة!" : "✅ Bonne réponse !";
          } else {
            fbBox.className = "feedback-banner error";
            fbBox.textContent = state.lang === "ar" ? `❌ الإجابة الصحيحة: ${q.answer}` : `❌ Bonne réponse : ${q.answer}`;
          }

          setTimeout(() => {
            qIdx++;
            if (qIdx < testData.questions.length) {
              renderTestQuestion();
            } else {
              const passed = score >= (testData.pass_score || 3);
              if (passed && state.activeLevelNum < 3) {
                state.activeLevelNum += 1;
                const nextChapters = getActiveChaptersList();
                state.unlockedLessons.add(nextChapters[0].lessons[0].id);
                persistLessonProgress();
              }
              awardStars(score * 10);
              const leavesToCelebrate = state.pendingLeafGains;
              state.pendingLeafGains = 0;
              updateHud();
              saveProgressToServer();
              renderChapters();

              bodyEl.innerHTML = `
                <div style="text-align:center;padding:12px;">
                  <div style="font-size:2.6rem;">${passed ? "🏆🎉" : "💪🌟"}</div>
                  <h4 style="margin:8px 0;font-size:1.25rem;">Score : ${score} / ${testData.questions.length}</h4>
                  <p style="color:#334155;">
                    ${
                      passed
                        ? (state.lang === "ar" ? "رائع! تم فتح الفصول الجديدة لك! 🚀" : "Félicitations ! De nouveaux chapitres sont maintenant ouverts pour toi ! 🚀")
                        : (state.lang === "ar" ? "عمل رائع! راجع الدروس وحاول مجدداً لفتح الفصول التالية." : "Beau travail ! Révise tes leçons et réessaie pour ouvrir la suite du parcours.")
                    }
                  </p>
                  <button type="button" class="fg-cta-btn" id="btn-finish-level-test" style="margin-top:12px;">${state.lang === "ar" ? "العودة إلى الفصول" : "Retourner aux chapitres"}</button>
                </div>
              `;
              if (leavesToCelebrate > 0) showRewardCelebration(leavesToCelebrate);
              document.getElementById("btn-finish-level-test").onclick = () => {
                overlay.remove();
                showScreen("screen-chapters");
              };
            }
          }, 950);
        }
      });
    }

    renderTestQuestion();
  }

 function applyLanguage(lang) {
  const safeLang = I18N[lang] ? lang : "fr";
  state.lang = safeLang;
  localStorage.setItem("funglish_lang", safeLang);
  const d = dict();

  document.documentElement.lang = safeLang;
  document.documentElement.dir = d.dir;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (d[key] && typeof d[key] === "string") el.textContent = d[key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (d[key]) el.setAttribute("placeholder", d[key]);
  });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
    const key = el.getAttribute("data-i18n-ph");
    if (d[key]) el.setAttribute("placeholder", d[key]);
  });

  document.querySelectorAll(".lang-pill").forEach((pill) => {
    pill.classList.toggle("active", pill.dataset.lang === safeLang);
  });

  document.querySelectorAll(".modal-lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === safeLang);
  });

  updateHud();
  renderChapters();

  // Si l'utilisateur change la langue EN COURS DE LEÇON, retraduit instantanément la slide active !
  const lessonScreen = document.getElementById("screen-lesson");
  if (lessonScreen && !lessonScreen.classList.contains("hidden") && state.lessonQueue.length > 0) {
    renderSlide();
  }
  const introScreen = document.getElementById("screen-intro");
  if (introScreen && !introScreen.classList.contains("hidden") && state.activeLesson) {
    openLessonIntro(state.activeLesson);
  }
  const cityScreen = document.getElementById("screen-city");
  if (cityScreen && !cityScreen.classList.contains("hidden")) {
    openChapterCity(state.activeChapterNum, state.activeLevelNum);
  }
}
  function switchPublicPage(pageId) {
    ["page-home", "page-about", "page-contact", "page-register", "page-profile", "page-login"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.classList.toggle("hidden", id !== pageId);
    });

    document.querySelectorAll(".fg-nav-link").forEach((link) => {
      link.classList.toggle("active", link.dataset.page === pageId);
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

 function switchPublicPage(pageId) {
  const pages = [
    "page-home",
    "page-about",
    "page-contact",
    "page-inscription",
    "page-profil-eleve",
    "page-connexion",
  ];
  pages.forEach((id) => {
    document.getElementById(id)?.classList.toggle("hidden", id !== pageId);
  });

  const navMap = { "page-home": "home", "page-about": "about", "page-contact": "contact" };
  document.querySelectorAll(".fg-nav-link").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.nav === navMap[pageId]);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showPublicShell(pageId = "page-home") {
  document.getElementById("learning-app-shell")?.classList.add("hidden");
  document.getElementById("public-header")?.classList.remove("hidden");
  document.getElementById("public-footer")?.classList.remove("hidden");
  switchPublicPage(pageId);
}

function syncNavbarAuthUI() {
  const hasAccount = Boolean(state.currentUser);
  document.getElementById("btn-header-login")?.classList.remove("hidden");
  document.getElementById("btn-header-register")?.classList.remove("hidden");
  document.getElementById("btn-header-space")?.classList.toggle("hidden", !hasAccount);
}


function hasCompletedPlacementTest(user) {
  if (!user) return false;
  if (Number(user.placement_test_done || user.test_completed) === 1 || user.testCompleted === true) return true;
  const email = String(user.email || "").trim().toLowerCase();
  if (!email) return false;
  return localStorage.getItem(`funglish_test_done_${email}`) === "true";
}

function enterStudentDashboard(user) {
  if (!user) return;
  state.currentUser = user;
  localStorage.setItem("funglish_user", JSON.stringify(user));

  // Restore chapter progress and current level from this account's own storage.
  state.unlockedLessons = new Set([...getAccountArray("funglish_unlocked", ["1.1", "4.1", "7.1"], user), "1.1", "4.1", "7.1"]);
  state.completedLessons = new Set(getAccountArray("funglish_completed", [], user));
  const accountLevel = Number(localStorage.getItem(accountStorageKey("funglish_active_level", user)));
  const placementLevel = Number(user.placement_level || user.levelNumber);
  state.activeLevelNum = [accountLevel, placementLevel].find((value) => value >= 1 && value <= 3) || 1;
  localStorage.setItem(accountStorageKey("funglish_active_level", user), String(state.activeLevelNum));

  // Le test de positionnement s'affiche une seule fois après validation du profil e-mail.
  if (!hasCompletedPlacementTest(user)) {
    const testUrl = `test_niveau.html?lang=${encodeURIComponent(state.lang || "fr")}`;
    window.location.assign(testUrl);
    return;
  }
  // Alignement avec format_user() de backend/main.py
  if (user.full_name || user.name) state.studentName = user.full_name || user.name;
  const avatarStorageKey = `funglish_avatar_${String(user.email || "guest").toLowerCase()}`;
  const requestedAvatarId = user.avatar_id || localStorage.getItem(avatarStorageKey) || (user.gender === "boy" ? "boy_smile" : "girl_pigtails");
  state.avatar = AVATARS.find((avatar) => avatar.id === requestedAvatarId) || AVATARS[0];
  state.avatarId = state.avatar.id;
  state.gender = state.avatar.id === "boy_smile" ? "boy" : "girl";
  if (typeof user.xp === "number") state.xp = user.xp;
  if (typeof user.stars === "number") state.stars = user.stars;
  if (typeof user.rewards === "number") state.rewards = user.rewards;
  if (typeof user.streak_days === "number") state.streakDays = user.streak_days;


  syncNavbarAuthUI();

  [
    "public-header",
    "public-footer",
    "page-home",
    "page-about",
    "page-contact",
    "page-inscription",
    "page-profil-eleve",
    "page-connexion",
  ].forEach((id) => {
    document.getElementById(id)?.classList.add("hidden");
  });
  document.getElementById("learning-app-shell")?.classList.remove("hidden");

  updateHud();
  if (typeof renderChapters === "function") renderChapters();
  if (typeof showScreen === "function") showScreen("screen-chapters");
  loadStreakCalendar(new Date().getFullYear(), new Date().getMonth() + 1);
}

function saveAndEnterUser(user) {
  enterStudentDashboard(user);
}

function logoutStudent() {
  if (state.currentUser?.email) persistLessonProgress();
  state.currentUser = null;
  localStorage.removeItem("funglish_user");
  syncNavbarAuthUI();
  document.getElementById("profile-modal")?.classList.add("hidden");
  showPublicShell("page-home");
}

function initNavigationAndAuth() {
  document.getElementById("brand-home-link")?.addEventListener("click", () => showPublicShell("page-home"));

  document.querySelectorAll(".fg-nav-link[data-nav]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = { home: "page-home", about: "page-about", contact: "page-contact" }[btn.dataset.nav] || "page-home";
      showPublicShell(target);
    });
  });


    document.getElementById("btn-header-login")?.addEventListener("click", () => {
    state.pendingEmail = "";
    document.getElementById("login-form")?.reset();
    showPublicShell("page-connexion");
  });
  document.getElementById("btn-header-register")?.addEventListener("click", () => {
    state.pendingEmail = "";
    document.getElementById("register-form")?.reset();
    document.getElementById("student-profile-form")?.reset();
    showPublicShell("page-inscription");
  });


  document.getElementById("btn-header-space")?.addEventListener("click", () => {
    if (state.currentUser) enterStudentDashboard(state.currentUser);
  });

  document.getElementById("link-to-login")?.addEventListener("click", () => showPublicShell("page-connexion"));
  document.getElementById("link-to-register")?.addEventListener("click", () => showPublicShell("page-inscription"));

  document.getElementById("public-lang-select")?.addEventListener("change", (e) => {
    if (typeof applyLanguage === "function") applyLanguage(e.target.value);
  });

  document.querySelectorAll(".fg-eye-btn[data-toggle-pwd]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const input = document.getElementById(btn.dataset.togglePwd);
      if (input) input.type = input.type === "password" ? "text" : "password";
    });
  });
}

function translateAuthError(detail, fallback) {
  const d = dict();
  const map = {
    required_fields: d.log_err_required,
    account_not_found: d.log_err_not_found,
    wrong_password: d.log_err_wrong_pwd,
    email_not_verified: d.log_err_unverified,
    email_already_exists: d.reg_err_exists,
    invalid_email: d.err_email_invalid,
    invalid_gmail: d.reg_err_gmail,
    weak_password: d.reg_err_pwd,
    password_mismatch: d.reg_err_match,
    email_already_verified: d.reg_err_exists,
    invalid_code: d.fp_code_invalid,
    invalid_or_wrong_code: d.fp_code_invalid,
    code_expired: d.fp_code_invalid,
  };
  return map[detail] || detail || fallback;
}

function initRegistrationFlow() {
  state.selectedProfileGender = state.selectedProfileGender || "girl";
  document.querySelectorAll(".fg-gender-card").forEach((card) => {
    card.classList.toggle("selected", (card.dataset.gender || "girl") === state.selectedProfileGender);
    card.addEventListener("click", () => {
      document.querySelectorAll(".fg-gender-card").forEach((c) => c.classList.remove("selected"));
      card.classList.add("selected");
      state.selectedProfileGender = card.dataset.gender || "girl";
    });
  });

  document.getElementById("register-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const d = dict();
    const email = (document.getElementById("reg-email")?.value || "").trim().toLowerCase();
    const password = document.getElementById("reg-pwd")?.value || "";
    const confirm_password = document.getElementById("reg-confirm")?.value || "";
    const errEmail = document.getElementById("err-reg-email");
    const errPwd = document.getElementById("err-reg-pwd");
    const errConfirm = document.getElementById("err-reg-confirm");
    if (errEmail) errEmail.textContent = "";
    if (errPwd) errPwd.textContent = "";
    if (errConfirm) errConfirm.textContent = "";

    try {
      const res = await fetch(`${API_BASE}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, confirm_password }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(translateAuthError(data.detail, d.reg_err_generic));
      }

      state.pendingEmail = email;
      showStudentProfileStep(email);
    } catch (err) {
      if (errEmail) errEmail.textContent = err.message;
    }
  });

  document.getElementById("student-profile-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const d = dict();
    const full_name = (document.getElementById("prof-name")?.value || "").trim();
    const rawAge = (document.getElementById("prof-age")?.value || "").trim();
    const age = Number(rawAge);
    const errEl = document.getElementById("err-prof-form");
    if (errEl) errEl.textContent = "";

    if (!full_name || !rawAge || Number.isNaN(age) || age < 4 || age > 120) {
      if (errEl) errEl.textContent = d.prof_err_missing;
      return;
    }
    const email = state.pendingEmail || state.currentUser?.email || "";
    try {
      const res = await fetch(`${API_BASE}/api/auth/profile`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, full_name, gender: state.selectedProfileGender || "girl", age }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(translateAuthError(data.detail, d.prof_err_generic));
      saveAndEnterUser(data.user);
    } catch (err) {
      if (errEl) errEl.textContent = err.message;
    }
  });
}


function initLoginFlow() {
  document.getElementById("login-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const d = dict();
    const email = (document.getElementById("log-email")?.value || "").trim();
    const password = document.getElementById("log-pwd")?.value || "";
    const errGlobal = document.getElementById("err-log-global");
    if (errGlobal) errGlobal.classList.add("hidden");

    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(translateAuthError(data.detail, d.log_err_generic));
      }
      saveAndEnterUser(data.user);
    } catch (err) {
      if (errGlobal) {
        errGlobal.textContent = err.message;
        errGlobal.classList.remove("hidden");
      }
    }
  });

  document.getElementById("link-forgot-password")?.addEventListener("click", () => {
    const box = document.getElementById("forgot-password-box");
    const stepCode = document.getElementById("forgot-step-code");
    const fb = document.getElementById("fp-feedback");
    const loginEmail = (document.getElementById("log-email")?.value || "").trim();

    if (!box) return;
    box.classList.toggle("hidden");
    if (!box.classList.contains("hidden")) {
      stepCode?.classList.add("hidden");
      if (fb) {
        fb.textContent = "";
        fb.classList.remove("is-success");
        fb.classList.add("hidden");
      }
      const fpEmail = document.getElementById("fp-email");
      if (fpEmail && !fpEmail.value.trim() && loginEmail) {
        fpEmail.value = loginEmail;
      }
      ["fp-code", "fp-new-pwd", "fp-confirm-pwd"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.value = "";
      });
    }
  });

  document.getElementById("btn-send-reset-code")?.addEventListener("click", async () => {
    const d = dict();
    const email = (document.getElementById("fp-email")?.value || "").trim();
    const fb = document.getElementById("fp-feedback");
    if (!email) {
      if (fb) {
        fb.textContent = d.log_err_not_found;
        fb.classList.remove("is-success");
        fb.classList.remove("hidden");
      }
      return;
    }
    try {
      const res = await fetch(`${API_BASE}/api/auth/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        document.getElementById("forgot-step-code")?.classList.add("hidden");
        throw new Error(translateAuthError(data.detail, d.err_send_failed));
      }
      document.getElementById("forgot-step-code")?.classList.remove("hidden");
      if (fb) {
        fb.textContent = data.dev_reset_code
          ? d.fp_code_dev(data.dev_reset_code)
          : d.fp_code_sent;
        fb.classList.add("is-success");
        fb.classList.remove("hidden");
      }
    } catch (err) {
      if (fb) {
        fb.textContent = err.message;
        fb.classList.remove("is-success");
        fb.classList.remove("hidden");
      }
    }
  });

  document.getElementById("btn-confirm-reset-pwd")?.addEventListener("click", async () => {
    const d = dict();
    const email = (document.getElementById("fp-email")?.value || "").trim();
    const code = (document.getElementById("fp-code")?.value || "").trim();
    const new_password = document.getElementById("fp-new-pwd")?.value || "";
    const confirm_password = document.getElementById("fp-confirm-pwd")?.value || "";
    const fb = document.getElementById("fp-feedback");
    try {
      const res = await fetch(`${API_BASE}/api/auth/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code, new_password, confirm_password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(translateAuthError(data.detail, d.fp_code_invalid));
      if (fb) {
        fb.textContent = d.fp_reset_ok;
        fb.classList.add("is-success");
        fb.classList.remove("hidden");
      }
    } catch (err) {
      if (fb) {
        fb.textContent = err.message;
        fb.classList.remove("is-success");
        fb.classList.remove("hidden");
      }
    }
  });
}



function openProfileModal() {
  const modal = document.getElementById("profile-modal");
  const picker = document.getElementById("avatar-choices");
  if (!modal || !picker) return;

  document.getElementById("field-name").value = state.studentName || "";
  document.getElementById("field-lang").value = state.lang;
  document.getElementById("profile-modal-stars").textContent = `⭐ ${state.stars} ${dict().stars_label}`;
  document.getElementById("profile-modal-leaves").textContent = `🍃 ${state.rewards} ${dict().leaves_label}`;
  const levelNames = state.lang === "ar"
    ? ["مبتدئ", "متوسط", "متقدم"]
    : state.lang === "en"
      ? ["Beginner", "Intermediate", "Advanced"]
      : ["Débutant", "Intermédiaire", "Avancé"];
  const levelPrefix = state.lang === "ar" ? "المستوى" : state.lang === "en" ? "Level" : "Niveau";
  const levelName = levelNames[Math.max(0, Math.min(levelNames.length - 1, state.activeLevelNum - 1))];
  document.getElementById("profile-modal-level").textContent = `${levelPrefix} ${state.activeLevelNum} : ${levelName}`;
  document.getElementById("profile-sound-toggle").checked = state.audioEnabled;

  picker.dataset.selectedAvatar = state.avatar.id;
  picker.innerHTML = AVATARS.map((avatar) => `
    <button type="button" class="avatar-option ${avatar.id === state.avatar.id ? "selected" : ""}" data-av-id="${avatar.id}" aria-pressed="${avatar.id === state.avatar.id}">
      <div class="profile-avatar-preview">${avatar.img}</div>
      <div class="profile-avatar-name">${avatar.name}</div>
    </button>
  `).join("");
  picker.querySelectorAll(".avatar-option").forEach((button) => {
    button.addEventListener("click", () => {
      picker.querySelectorAll(".avatar-option").forEach((item) => {
        item.classList.remove("selected");
        item.setAttribute("aria-pressed", "false");
      });
      button.classList.add("selected");
      button.setAttribute("aria-pressed", "true");
      picker.dataset.selectedAvatar = button.dataset.avId;
    });
  });
  modal.classList.remove("hidden");
}

function initDashboardEvents() {
  document.getElementById("btn-exit-dashboard")?.addEventListener("click", () => {
    showPublicShell("page-home");
  });

  document.getElementById("btn-profile")?.addEventListener("click", () => {
    if (typeof openProfileModal === "function") {
      openProfileModal();
    } else {
      document.getElementById("profile-modal")?.classList.remove("hidden");
    }
  });
  document.getElementById("btn-close-modal")?.addEventListener("click", () => {
    document.getElementById("profile-modal")?.classList.add("hidden");
  });

  document.getElementById("profile-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const newName = (document.getElementById("field-name")?.value || "").trim();
    const newLang = document.getElementById("field-lang")?.value || state.lang;
    const selectedAvatarId = document.getElementById("avatar-choices")?.dataset.selectedAvatar;
    const selectedAvatar = AVATARS.find((avatar) => avatar.id === selectedAvatarId);
    if (newName) state.studentName = newName;
    if (selectedAvatar) {
      state.avatar = selectedAvatar;
      state.avatarId = selectedAvatar.id;
      state.gender = selectedAvatar.id === "boy_smile" ? "boy" : "girl";
      const emailKey = String(state.currentUser?.email || "guest").toLowerCase();
      localStorage.setItem(`funglish_avatar_${emailKey}`, selectedAvatar.id);
      if (state.currentUser) {
        state.currentUser.avatar_id = selectedAvatar.id;
        state.currentUser.gender = state.gender;
        state.currentUser.full_name = state.studentName;
        localStorage.setItem("funglish_user", JSON.stringify(state.currentUser));
      }
    }
    if (typeof applyLanguage === "function") applyLanguage(newLang);
    updateHud();
    document.getElementById("profile-modal")?.classList.add("hidden");
  });

  document.getElementById("profile-sound-toggle")?.addEventListener("change", (event) => {
    state.audioEnabled = event.target.checked;
    localStorage.setItem("funglish_audio_enabled", String(state.audioEnabled));
    if (!state.audioEnabled) {
      stopFunMusic();
      if (state.currentAudio) {
        state.currentAudio.pause();
        state.currentAudio = null;
      }
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    }
  });

  document.getElementById("btn-logout-account")?.addEventListener("click", logoutStudent);

  document.getElementById("btn-back-chapters")?.addEventListener("click", () => {
    if (typeof showScreen === "function") showScreen("screen-chapters");
  });
  document.getElementById("btn-back-city")?.addEventListener("click", () => {
    if (typeof showScreen === "function") showScreen("screen-city");
  });
  document.getElementById("btn-back-intro")?.addEventListener("click", () => {
    if (typeof showScreen === "function") showScreen("screen-intro");
  });

  document.getElementById("btn-start-slides")?.addEventListener("click", () => {
  if (typeof startSlides === "function") startSlides();
});

  
function handleNextSlide() {
  if (typeof state === "undefined" || !Array.isArray(state.lessonQueue)) return;
  if (state.queueCursor + 1 < state.lessonQueue.length) {
    state.queueCursor++;
    if (typeof renderSlide === "function") renderSlide();
  } else {
    const leaves = (typeof state.sessionLeaves === "number" && state.sessionLeaves > 0) ? state.sessionLeaves : 15;
    if (typeof showRewardCelebration === "function") {
      showRewardCelebration(leaves, () => {
        if (typeof advanceToNextLessonOrChapter === "function") advanceToNextLessonOrChapter();
      });
    } else if (typeof advanceToNextLessonOrChapter === "function") {
      advanceToNextLessonOrChapter();
    }
  }
}

document.getElementById("btn-next-slide")?.addEventListener("click", () => {
    if (typeof handleNextSlide === "function") handleNextSlide();
  });

  document.getElementById("btn-audio-hint")?.addEventListener("click", () => {
    if (typeof playCurrentSlideAudio === "function") playCurrentSlideAudio();
  });

  document.getElementById("btn-ai-hint")?.addEventListener("click", () => {
    if (typeof requestAiHint === "function") requestAiHint();
  });

  document.querySelectorAll(".skill-pill[data-skill]").forEach((pill) => {
    pill.addEventListener("click", () => {
      if (typeof switchLessonSkill === "function") switchLessonSkill(pill.dataset.skill);
    });
  });

  document.getElementById("btn-streak")?.addEventListener("click", () => {
    const tooltip = document.getElementById("streak-tooltip");
    const isOpen = tooltip?.classList.toggle("is-open");
    document.getElementById("btn-streak")?.setAttribute("aria-expanded", String(Boolean(isOpen)));
  });
  document.getElementById("btn-streak-more")?.addEventListener("click", () => {
    document.getElementById("streak-tooltip")?.classList.remove("is-open");
    document.getElementById("btn-streak")?.setAttribute("aria-expanded", "false");
    document.getElementById("streak-calendar-modal")?.classList.remove("hidden");
    streakCalendarMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
    loadStreakCalendar(streakCalendarMonth.getFullYear(), streakCalendarMonth.getMonth() + 1);
  });
  document.getElementById("streak-prev-month")?.addEventListener("click", () => {
    streakCalendarMonth = new Date(streakCalendarMonth.getFullYear(), streakCalendarMonth.getMonth() - 1, 1);
    loadStreakCalendar(streakCalendarMonth.getFullYear(), streakCalendarMonth.getMonth() + 1);
  });
  document.getElementById("streak-next-month")?.addEventListener("click", () => {
    const nextMonth = new Date(streakCalendarMonth.getFullYear(), streakCalendarMonth.getMonth() + 1, 1);
    const currentMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
    if (nextMonth <= currentMonth) {
      streakCalendarMonth = nextMonth;
      loadStreakCalendar(streakCalendarMonth.getFullYear(), streakCalendarMonth.getMonth() + 1);
    }
  });
  document.getElementById("btn-close-streak-calendar")?.addEventListener("click", () => {
    document.getElementById("streak-calendar-modal")?.classList.add("hidden");
  });
}

function initContactForm() {
  document.getElementById("contact-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const d = dict();
    const name = (document.getElementById("c-name")?.value || "").trim();
    const email = (document.getElementById("c-email")?.value || "").trim();
    const subject = (document.getElementById("c-subject")?.value || "").trim();
    const message = (document.getElementById("c-message")?.value || "").trim();

    const errName = document.getElementById("err-c-name");
    const errEmail = document.getElementById("err-c-email");
    const errSubject = document.getElementById("err-c-subject");
    const errMessage = document.getElementById("err-c-message");
    const okBanner = document.getElementById("contact-ok-banner");

    if (errName) errName.textContent = "";
    if (errEmail) errEmail.textContent = "";
    if (errSubject) errSubject.textContent = "";
    if (errMessage) errMessage.textContent = "";
    if (okBanner) {
      okBanner.textContent = "";
      okBanner.classList.add("hidden");
    }

    let hasError = false;
    if (!name) {
      if (errName) errName.textContent = d.err_required;
      hasError = true;
    }
    if (!email) {
      if (errEmail) errEmail.textContent = d.err_required;
      hasError = true;
    } else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      if (errEmail) errEmail.textContent = d.err_email_invalid;
      hasError = true;
    }
    if (!subject) {
      if (errSubject) errSubject.textContent = d.err_required;
      hasError = true;
    }
    if (!message) {
      if (errMessage) errMessage.textContent = d.err_required;
      hasError = true;
    }
    if (hasError) return;

    try {
      const res = await fetch(`${API_BASE}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      if (res.ok) {
        if (okBanner) {
          okBanner.textContent = d.contact_sent_ok;
          okBanner.classList.remove("hidden");
        }
        document.getElementById("contact-form")?.reset();
      } else if (errMessage) {
        errMessage.textContent = d.err_send_failed;
      }
    } catch (_) {
      if (errMessage) errMessage.textContent = d.err_send_failed;
    }
  });
}

  function showStudentProfileStep(email, fullName = "") {
    const cleanEmail = String(email || "").trim().toLowerCase();
    if (cleanEmail) {
      state.pendingEmail = cleanEmail;
    }

    document.getElementById("learning-app-shell")?.classList.add("hidden");
    document.getElementById("public-header")?.classList.remove("hidden");
    document.getElementById("public-footer")?.classList.remove("hidden");

    if (fullName) {
      const nameInput = document.getElementById("prof-name");
      if (nameInput && !nameInput.value.trim()) {
        nameInput.value = fullName;
      }
    }

    switchPublicPage("page-profil-eleve");
  }

  function stopVerifyPolling() {
    if (verifyPollTimer) {
      clearInterval(verifyPollTimer);
      verifyPollTimer = null;
    }
  }

  function startVerifyPolling(email) {
    stopVerifyPolling();
    const cleanEmail = String(email || "").trim().toLowerCase();
    if (!cleanEmail) return;

    const checkStatus = async () => {
      const verifyView = document.getElementById("reg-verify-view");
      const profilePage = document.getElementById("page-profil-eleve");
      if (profilePage && !profilePage.classList.contains("hidden")) {
        stopVerifyPolling();
        return;
      }
      if (verifyView && verifyView.classList.contains("hidden")) {
        return;
      }

      try {
        const res = await fetch(`${API_BASE}/api/auth/status?email=${encodeURIComponent(cleanEmail)}`, {
          cache: "no-store",
        });
        if (!res.ok) return;
        const data = await res.json();
        if (data && data.verified) {
          showStudentProfileStep(cleanEmail, data.user?.full_name || "");
        }
      } catch (_) {}
    };

    checkStatus();
    verifyPollTimer = setInterval(checkStatus, 2000);
  }


  window.onGoogleCredentialReceived = async function (response) {
    const credential = response && response.credential;
    if (!credential) return;
    const d = dict();
    const errEmail = document.getElementById("err-reg-email");
    if (errEmail) errEmail.textContent = "";

    try {
      const res = await fetch(`${API_BASE}/api/auth/google`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ credential }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(translateAuthError(data.detail, d.reg_err_generic));
      }

      stopVerifyPolling();
      const user = data.user || {};
      if (data.needs_profile) {
        state.pendingEmail = String(user.email || "").trim().toLowerCase();
        const nameInput = document.getElementById("prof-name");
        if (nameInput && user.full_name && !nameInput.value.trim()) {
          nameInput.value = user.full_name;
        }
        switchPublicPage("page-profil-eleve");
      } else {
        saveAndEnterUser(user);
      }
    } catch (err) {
      if (errEmail) errEmail.textContent = err.message || d.reg_err_generic;
    }
  };

  if (Array.isArray(window.__pendingGoogleCredentials) && window.__pendingGoogleCredentials.length > 0) {
    const queued = [...window.__pendingGoogleCredentials];
    window.__pendingGoogleCredentials.length = 0;
    queued.forEach((item) => window.onGoogleCredentialReceived(item));
  }

document.addEventListener("click", (event) => {
  const control = event.target.closest("button, a, [role='button']");
  if (!control) return;
  if (control.id === "btn-mic-record" || control.id === "palace-record") { playUiSound("click"); stopFunMusic(); return; }
  if (control.id === "btn-listen-speak" || control.id === "palace-listen" || control.id === "btn-audio-hint") return;
  playUiSound("click");
  startFunMusic();
});

document.addEventListener("DOMContentLoaded", () => {
  const safeRun = (fn, name) => {
    try {
      fn();
    } catch (err) {
      console.warn(`[Init: ${name}]`, err.message);
    }
  };

  safeRun(() => {
    if (typeof applyLanguage === "function") applyLanguage(state.lang || "fr");
  }, "applyLanguage");

  safeRun(() => {
    const saved = localStorage.getItem("funglish_user");
    if (saved) {
      state.currentUser = JSON.parse(saved);
      syncNavbarAuthUI();
    }
  }, "restoreUser");

  safeRun(initNavigationAndAuth, "initNavigationAndAuth");
  safeRun(initRegistrationFlow, "initRegistrationFlow");
  safeRun(initLoginFlow, "initLoginFlow");
  safeRun(initDashboardEvents, "initDashboardEvents");
  safeRun(initContactForm, "initContactForm");

    safeRun(() => {
    syncNavbarAuthUI();
    const params = new URLSearchParams(window.location.search);
    if (params.get("test_done") === "1" && state.currentUser && hasCompletedPlacementTest(state.currentUser)) {
      enterStudentDashboard(state.currentUser);
      return;
    }
    showPublicShell("page-home");
  }, "initPublicHome");

});
})();
