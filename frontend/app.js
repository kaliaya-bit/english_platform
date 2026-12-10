(function () {
  const API_BASE = "http://127.0.0.1:8000";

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
    ch1: `<img src="assets/ch1_banner.png" alt="Greetings & Alphabet" style="width:100%;height:100%;object-fit:cover;display:block;" />`,
    ch2: `<img src="assets/ch2_banner.png" alt="School & Classroom" style="width:100%;height:100%;object-fit:cover;display:block;" />`,
    ch3: `<img src="assets/ch3_banner.png" alt="Family & Animals" style="width:100%;height:100%;object-fit:cover;display:block;" />`
  };

  const CHAPTERS_DATA = [
    { number: 1, title: "Greetings & Alphabet", unlocked: true, lessonsCount: 3, progressPercent: 0, artKey: "ch1" },
    { number: 2, title: "School & Classroom", unlocked: false, lessonsCount: 3, progressPercent: 0, artKey: "ch2" },
    { number: 3, title: "Family & Animals", unlocked: false, lessonsCount: 3, progressPercent: 0, artKey: "ch3" }
  ];

  const VOCAB_6 = [
    { img: "assets/vocab_apple.png", en: "Apple", phon: "/ˈæp.əl/", sub: "An apple • Une pomme" },
    { img: "assets/vocab_boy.png", en: "Boy", phon: "/bɔɪ/", sub: "A boy • Un garçon" },
    { img: "assets/vocab_cat.png", en: "Cat", phon: "/kæt/", sub: "A cat • Un chat" },
    { img: "assets/vocab_dog.png", en: "Dog", phon: "/dɒɡ/", sub: "A dog • Un chien" },
    { img: "assets/vocab_book.png", en: "Book", phon: "/bʊk/", sub: "A book • Un livre" },
    { img: "assets/vocab_sun.png", en: "Sun", phon: "/sʌn/", sub: "The sun • Le soleil" }
  ];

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
    selectedProfileGender: "",
    studentName: "Lina",
    gender: "girl",
    streakDays: 7,
    xp: 120,
    rewards: 4,
    avatar: AVATARS[0],
    skill: "vocabulary",
    slideIdx: 1
  };

  let verifyPollTimer = null;

  // =====================================================================
  // NAVIGATION ENTRE LES PAGES PUBLIQUES & L'ESPACE D'APPRENTISSAGE
  // =====================================================================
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
    state.gender = user.gender === "boy" ? "boy" : "girl";
    state.avatar = state.gender === "boy" ? AVATARS[1] : AVATARS[0];
    state.xp = typeof user.xp === "number" ? user.xp : 0;
    state.streakDays = user.streak_days || 1;
    state.rewards = typeof user.rewards === "number" ? user.rewards : 0;
    CHAPTERS_DATA[0].progressPercent = user.progress_percent || 0;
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

  // Liens du Header
  document.getElementById("brand-home-link").addEventListener("click", () => openPublicPage("home"));
  document.querySelectorAll(".fg-nav-link").forEach((btn) => {
    btn.addEventListener("click", () => openPublicPage(btn.dataset.nav));
  });
  document.getElementById("btn-header-login").addEventListener("click", () => openPublicPage("connexion"));
  document.getElementById("btn-header-register").addEventListener("click", () => openPublicPage("inscription"));
  document.getElementById("btn-header-space").addEventListener("click", enterLearningSpace);

  // Bouton Start Learning : si connecté -> espace personnel, sinon -> page d'inscription
  const handleStartLearning = () => {
    if (state.currentUser && state.currentUser.full_name) {
      enterLearningSpace();
    } else {
      openPublicPage("inscription");
    }
  };
  document.getElementById("btn-hero-start").addEventListener("click", handleStartLearning);
  document.getElementById("btn-about-start").addEventListener("click", handleStartLearning);

  // Sélecteur de langue global (FR / AR RTL / EN)
  document.getElementById("public-lang-select").addEventListener("change", (e) => {
    applyLanguage(e.target.value);
  });

  // Boutons œil afficher / masquer mot de passe
  document.querySelectorAll(".fg-eye-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.togglePwd);
      target.type = target.type === "password" ? "text" : "password";
    });
  });

  // =====================================================================
  // PAGE 3 : CONTACT US
  // =====================================================================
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
      body: JSON.stringify({ name, email, subject, message }),
    });
    if (res.ok) {
      document.getElementById("contact-ok-banner").classList.remove("hidden");
      e.target.reset();
    }
  });

  // =====================================================================
  // PAGE 4 : INSCRIPTION + VÉRIFICATION E-MAIL + GOOGLE SIGN-IN
  // =====================================================================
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
      } catch {
        // attente silencieuse
      }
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
      body: JSON.stringify({ email, password, confirm_password }),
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

 document.getElementById("dev-verify-box").classList.add("hidden");

    startPollingEmailVerification(email);
  });

  document.getElementById("btn-resend-email").addEventListener("click", async () => {
    const dict = I18N[state.lang];
    const res = await fetch(`${API_BASE}/api/auth/resend`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: state.pendingEmail }),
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

  // Callback officiel Google Identity Services
  window.handleGoogleCredentialResponse = async function (response) {
    const res = await fetch(`${API_BASE}/api/auth/google`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ credential: response.credential }),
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

  // =====================================================================
  // PAGE 5 : CRÉATION DU PROFIL DE L'ÉLÈVE
  // =====================================================================
  const ageSelect = document.getElementById("prof-age");
  ageSelect.innerHTML = `<option value="">--</option>` + Array.from({ length: 15 }, (_, i) => i + 5)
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
        age,
      }),
    });
    const data = await res.json();
    if (!res.ok) return;

    const welcome = document.getElementById("prof-welcome-banner");
    welcome.textContent = `Bravo, ${full_name} ! Bienvenue sur Funglish !`;
    welcome.classList.remove("hidden");

    setTimeout(() => {
      hydrateUserSession(data.user);
      enterLearningSpace();
    }, 1100);
  });

  // =====================================================================
  // PAGE 6 : CONNEXION (VÉRIFICATION RÉELLE CÔTÉ BACKEND)
  // =====================================================================
  document.getElementById("login-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const dict = I18N[state.lang];
    const email = document.getElementById("log-email").value.trim().toLowerCase();
    const password = document.getElementById("log-pwd").value;

    document.getElementById("err-log-email").textContent = email ? "" : dict.err_required;
    document.getElementById("err-log-pwd").textContent = password ? "" : dict.err_required;
    const globalErr = document.getElementById("err-log-global");
    globalErr.classList.add("hidden");

    if (!email || !password) return;

    const res = await fetch(`${API_BASE}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();

    if (!res.ok) {
      globalErr.classList.remove("hidden");
      if (data.detail === "account_not_found") {
        globalErr.innerHTML = `${dict.log_err_not_found} <button type="button" class="fg-inline-link" id="err-go-reg">${dict.btn_register}</button>`;
        document.getElementById("err-go-reg").addEventListener("click", () => openPublicPage("inscription"));
      } else if (data.detail === "wrong_password") {
        globalErr.textContent = dict.log_err_wrong_pwd;
      } else if (data.detail === "email_not_verified") {
        globalErr.textContent = dict.log_err_unverified;
      }
      return;
    }

    if (!data.user.full_name || !data.user.gender || !data.user.age) {
      state.pendingEmail = data.user.email;
      openPublicPage("profil-eleve");
      return;
    }

    hydrateUserSession(data.user);
    enterLearningSpace();
  });

  document.getElementById("link-to-register").addEventListener("click", () => openPublicPage("inscription"));

  // =====================================================================
  // PARCOURS D'APPRENTISSAGE EXISTANT (CHAPITRES, VILLE, LEÇONS)
  // =====================================================================
  function speak(text) {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = 0.92;
    window.speechSynthesis.speak(u);
  }

  function showScreen(id) {
    document.querySelectorAll(".app-viewport > .screen").forEach((el) => el.classList.add("hidden"));
    document.getElementById(id).classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function saveProgressToServer() {
    if (!state.currentUser || !state.currentUser.email) return;
    state.currentUser.xp = state.xp;
    state.currentUser.rewards = state.rewards;
    state.currentUser.progress_percent = CHAPTERS_DATA[0].progressPercent;
    localStorage.setItem("funglish_user", JSON.stringify(state.currentUser));

    fetch(`${API_BASE}/api/auth/progress`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: state.currentUser.email,
        xp: state.xp,
        rewards: state.rewards,
        progress_percent: CHAPTERS_DATA[0].progressPercent,
      }),
    }).catch(() => {});
  }

  function updateHud() {
    const dict = I18N[state.lang];
    document.getElementById("hud-streak-text").textContent = `${state.streakDays} ${dict.days_suffix}`;
    document.getElementById("streak-tooltip-label").textContent =
      state.lang === "fr" ? `${state.streakDays} ${dict.days_suffix} consécutifs` : dict.streak_consecutive;

    document.getElementById("hud-xp").textContent = `${state.xp} XP`;
    const rewardWord = state.gender === "girl" ? dict.leaves_label : dict.balls_label;
    document.getElementById("hud-rewards").textContent = `${state.rewards} ${rewardWord}`;
    document.getElementById("hud-profile-name").textContent = state.studentName || dict.profile_label;

    document.getElementById("hud-avatar-svg").innerHTML = state.avatar.img;
    document.getElementById("city-avatar-pin").innerHTML = state.avatar.img;
    document.getElementById("intro-avatar-pin").innerHTML = state.avatar.img;

    const weekLabels = ["L", "M", "M", "J", "V", "S", "D"];
    document.getElementById("streak-days-dots").innerHTML = weekLabels
      .map((d) => `<span class="w-dot">${d}</span>`)
      .join("");
  }

  function renderChapters() {
    const dict = I18N[state.lang];
    const container = document.getElementById("chapters-container");

    container.innerHTML = CHAPTERS_DATA.map((ch) => {
      if (ch.unlocked) {
        return `
          <article class="chapter-card is-open" data-chapter="${ch.number}">
            <div class="card-illustration-zone">
              ${CHAPTER_ILLUSTRATIONS[ch.artKey]}
            </div>
            <div class="card-info-zone">
              <div class="card-top-line">
                <span class="chap-label">${dict.chap_prefix} ${ch.number} :</span>
                <span class="badge-status open">🔓 ${dict.status_open}</span>
              </div>
              <h2 class="chap-title">${ch.title}</h2>
              <div class="progress-track">
                <div class="progress-fill" style="width: ${ch.progressPercent}%"></div>
              </div>
              <div class="card-bottom-line">
                <span class="lessons-meta">📖 ${ch.lessonsCount} ${dict.lessons_word} • ${ch.progressPercent}% ${dict.completed_word}</span>
                <span class="commencer-cta">${dict.cta_start}</span>
              </div>
            </div>
          </article>
        `;
      }

      return `
        <article class="chapter-card is-locked">
          <div class="card-illustration-zone">
            ${CHAPTER_ILLUSTRATIONS[ch.artKey]}
            ${PADLOCK_SVG}
          </div>
          <div class="card-info-zone">
            <div class="card-top-line">
              <span class="chap-label">${dict.chap_prefix} ${ch.number} :</span>
              <span class="badge-status locked">${dict.status_locked}</span>
            </div>
            <div class="chap-title-row">
              <h2 class="chap-title">${ch.title}</h2>
              <p class="unlock-instruction">${dict.unlock_hint(ch.number - 1)}</p>
            </div>
          </div>
        </article>
      `;
    }).join("");

    container.querySelectorAll(".chapter-card.is-open").forEach((card) => {
      card.addEventListener("click", () => showScreen("screen-city"));
    });
  }

  function renderSlide() {
    document.querySelectorAll(".skill-pill").forEach((b) => {
      b.classList.toggle("active", b.dataset.skill === state.skill);
    });

    document.getElementById("slide-counter-label").textContent =
      `Slide ${state.slideIdx}/5 • ${state.skill.toUpperCase()}`;

    document.getElementById("slide-dots-row").innerHTML = [1, 2, 3, 4, 5]
      .map((n) => `<span class="s-dot ${n <= state.slideIdx ? "on" : ""}"></span>`)
      .join("");

    const stage = document.getElementById("slide-stage-card");
    const fb = document.getElementById("slide-feedback");
    const nextBtn = document.getElementById("btn-next-slide");
    fb.classList.add("hidden");
    nextBtn.textContent = state.slideIdx < 5 ? `Suivant (${state.slideIdx + 1}/5) →` : "Compétence suivante →";

    if (state.skill === "vocabulary") {
      if (state.slideIdx === 1) {
        stage.innerHTML = `
          <div style="background:#eff6ff;color:#1d4ed8;padding:8px 12px;border-radius:10px;font-size:0.86rem;font-weight:700">
            🔊 Découvre les 6 mots ! Tapote pour écouter.
          </div>
          <div class="vocab-list-cards">
            ${VOCAB_6.map(
              (w) => `
              <button type="button" class="vocab-row-card" data-word="${w.en}">
                <img src="${w.img}" alt="${w.en}" class="vocab-row-img" />
                <div>
                  <div style="font-size:1.12rem;font-weight:800;color:#111827">${w.en}</div>
                  <div style="font-size:0.84rem;color:#2563eb;font-weight:700">🔊 ${w.phon}</div>
                  <div style="font-size:0.82rem;color:#475569">${w.sub}</div>
                </div>
              </button>`
            ).join("")}
          </div>
        `;
        stage.querySelectorAll(".vocab-row-card").forEach((btn) => {
          btn.addEventListener("click", () => speak(btn.dataset.word));
        });
      } else {
        const exercises = [
          {
            q: "Associe l'image au bon mot !",
            heroImg: "assets/vocab_cat.png",
            opts: [
              { label: "Apple", thumb: "assets/vocab_apple.png" },
              { label: "Boy", thumb: "assets/vocab_boy.png" },
              { label: "Cat", thumb: "assets/vocab_cat.png" }
            ],
            ok: 2
          },
          {
            q: "Associe l'image au bon mot !",
            heroImg: "assets/vocab_sun.png",
            opts: [
              { label: "Sun", thumb: "assets/vocab_sun.png" },
              { label: "Book", thumb: "assets/vocab_book.png" },
              { label: "Dog", thumb: "assets/vocab_dog.png" }
            ],
            ok: 0
          },
          {
            q: "Associe l'image au bon mot !",
            heroImg: "assets/vocab_dog.png",
            opts: [
              { label: "Apple", thumb: "assets/vocab_apple.png" },
              { label: "Dog", thumb: "assets/vocab_dog.png" },
              { label: "Book", thumb: "assets/vocab_book.png" }
            ],
            ok: 1
          },
          {
            q: "Associe l'image au bon mot !",
            heroImg: "assets/vocab_book.png",
            opts: [
              { label: "Boy", thumb: "assets/vocab_boy.png" },
              { label: "Book", thumb: "assets/vocab_book.png" },
              { label: "Cat", thumb: "assets/vocab_cat.png" }
            ],
            ok: 1
          }
        ];
        const ex = exercises[state.slideIdx - 2];
        const letters = ["A", "B", "C"];
        stage.innerHTML = `
          <h3 style="text-align:center">${ex.q}</h3>
          <img src="${ex.heroImg}" alt="Illustration" class="mcq-hero-img" />
          ${ex.opts
            .map(
              (o, i) => `
              <button type="button" class="mcq-option-row" data-i="${i}">
                <span class="mcq-option-left">
                  <span class="letter-circle">${letters[i]}</span>
                  <img src="${o.thumb}" alt="${o.label}" class="mini-opt-thumb" />
                  <span>${o.label}</span>
                </span>
                <span>🔊</span>
              </button>`
            )
            .join("")}
        `;
        stage.querySelectorAll(".mcq-option-row").forEach((btn) => {
          btn.addEventListener("click", () => {
            const idx = Number(btn.dataset.i);
            speak(ex.opts[idx].label);
            if (idx === ex.ok) {
              btn.classList.add("ok");
              state.xp += 10;
              updateHud();
              saveProgressToServer();
              fb.textContent = `✅ Bravo, ${state.studentName} ! +10 XP`;
              fb.classList.remove("hidden");
            }
          });
        });
      }
      return;
    }

    if (state.skill === "grammar") {
      if (state.slideIdx === 1) {
        nextBtn.textContent = "J'ai compris ! Continuer →";
        stage.innerHTML = `
          <h3 style="text-align:center">Règle de Grammaire : This is...</h3>
          <div class="grammar-layout">
            <img src="assets/grammar_teacher_lina.png" alt="Avatar" class="grammar-avatar-full" />
            <div>
              <div class="grammar-bubble-box">
                <p>Pour désigner un objet ou une personne qui est tout près de toi, utilise : <strong>"This is..."</strong> !</p>
                <p style="margin-top:8px"><strong>Exemple :</strong><br/>🍎 <strong>This is an apple.</strong><br/><small>(Ceci est une pomme.)</small></p>
              </div>
              <div class="chalkboard-card">🍎 → "This is an apple."</div>
              <button type="button" id="btn-listen-avatar" style="margin-top:8px;width:100%;padding:8px;border-radius:10px;border:1px solid #cbd5e1;background:#fff;font-weight:700;cursor:pointer">
                🔊 Écouter l'avatar
              </button>
            </div>
          </div>
        `;
        document.getElementById("btn-listen-avatar").addEventListener("click", () => speak("This is an apple."));
      } else {
        let built = [];
        const bank = ["boy", "is", "This", "cat", "a"];
        const drawSentenceBuilder = () => {
          stage.innerHTML = `
            <h3 style="text-align:center">Construis la phrase !</h3>
            <img src="assets/vocab_boy.png" alt="Boy" style="width:105px;height:105px;object-fit:cover;border-radius:50%;margin:10px auto;display:block;border:2px solid #cbd5e1" />
            <p style="text-align:center;font-size:0.9rem;color:#475569">Complète pour dire <strong>"Ceci est un garçon"</strong> :</p>
            <div class="slots-row">
              ${[0, 1, 2, 3].map((pos) => `<span class="slot-box" data-pos="${pos}">${built[pos] || ""}</span>`).join("")}
            </div>
            <div class="word-bank-row">
              ${bank.filter((w) => !built.includes(w)).map((w) => `<button type="button" class="word-chip-btn" data-word="${w}">${w}</button>`).join("")}
            </div>
          `;
          stage.querySelectorAll(".word-chip-btn").forEach((b) => {
            b.addEventListener("click", () => {
              if (built.length < 4) built.push(b.dataset.word);
              if (built.join(" ") === "This is a boy") {
                state.xp += 10;
                updateHud();
                saveProgressToServer();
                fb.textContent = `✅ Bravo, ${state.studentName} ! +10 XP`;
                fb.classList.remove("hidden");
                speak("This is a boy.");
              }
              drawSentenceBuilder();
            });
          });
          stage.querySelectorAll(".slot-box").forEach((s) => {
            s.addEventListener("click", () => {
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

    const sentences = [
      `Hello, my name is ${state.studentName}.`,
      "This is an apple.",
      "This is a boy.",
      "I have a blue book.",
      "Good morning friend!"
    ];
    const phrase = sentences[state.slideIdx - 1];
    stage.innerHTML = `
      <div style="text-align:center;padding:12px 0">
        <p class="level-subtitle">EXPRESSION ORALE • SLIDE ${state.slideIdx}/5</p>
        <h2 style="margin:14px 0;color:#1d4ed8">${phrase}</h2>
        <button type="button" id="btn-mic-speak" style="background:#ef4444;color:#fff;border:none;border-radius:999px;padding:12px 22px;font-weight:800;cursor:pointer">🎤 Répéter la phrase</button>
      </div>
    `;
    document.getElementById("btn-mic-speak").addEventListener("click", () => {
      speak(phrase);
      fb.textContent = `✅ Bravo, ${state.studentName} ! +10 XP`;
      fb.classList.remove("hidden");
      state.xp += 10;
      updateHud();
      saveProgressToServer();
    });
  }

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
  document.getElementById("btn-open-lesson-intro").addEventListener("click", () => showScreen("screen-intro"));
  document.getElementById("btn-back-city").addEventListener("click", () => showScreen("screen-city"));
  document.getElementById("btn-back-intro").addEventListener("click", () => showScreen("screen-intro"));

  document.getElementById("btn-start-slides").addEventListener("click", () => {
    state.skill = "vocabulary";
    state.slideIdx = 1;
    renderSlide();
    showScreen("screen-lesson");
  });

  document.querySelectorAll(".skill-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      state.skill = pill.dataset.skill;
      state.slideIdx = 1;
      renderSlide();
    });
  });

  document.getElementById("btn-next-slide").addEventListener("click", () => {
    if (state.slideIdx < 5) {
      state.slideIdx++;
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
      CHAPTERS_DATA[0].progressPercent = 33;
      state.xp += 20;
      state.rewards += 2;
      updateHud();
      saveProgressToServer();
      renderChapters();
      showScreen("screen-chapters");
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

  // =====================================================================
  // INITIALISATION AU CHARGEMENT (GESTION DU RETOUR APRÈS VÉRIFICATION GMAIL)
  // =====================================================================
  const urlParams = new URLSearchParams(window.location.search);
  const verifiedEmail = urlParams.get("verified_email");

  if (state.currentUser) {
    hydrateUserSession(state.currentUser);
  }
  updateHeaderAuthButtons();
  updateHud();
  renderChapters();

  if (verifiedEmail) {
    state.pendingEmail = verifiedEmail;
    window.history.replaceState({}, document.title, window.location.pathname);
    openPublicPage("profil-eleve");
  }
})();