
    const API_BASE = window.location.port === "5500"
      ? `${window.location.protocol}//${window.location.hostname}:8000`
      : window.location.origin;

    const urlParams = new URLSearchParams(window.location.search);
    let currentLang = urlParams.get("lang") || localStorage.getItem("funglish_lang") || "fr";
    if (!["fr", "ar", "en"].includes(currentLang)) currentLang = "fr";
    localStorage.setItem("funglish_lang", currentLang);

    let studentProfile = {};
    try {
      studentProfile = JSON.parse(localStorage.getItem("funglish_user") || "{}");
    } catch (e) {}

    const isBoy = studentProfile.gender === "boy";
    const studentName = studentProfile.full_name || studentProfile.prenom || studentProfile.name || "Explorateur";
    const companionName = isBoy ? "Sami" : "Lina";
    const companionAvatar = isBoy ? "assets/avatar_sami.png" : "assets/avatar_lina.png";

    document.getElementById("hud-student-name").textContent = studentName;
    document.getElementById("hud-student-avatar").src = companionAvatar;

    const UI = {
      fr: {
        topBadge: "Exploration du village",
        introBadge: "PREMIÈRE ÉTAPE • LE VILLAGE FUNGLISH",
        introTitle: `Bienvenue dans le village,<br />${studentName} !`,
        introTag: `12 petits défis rapides avec ${companionName}`,
        introDesc: `Avance sur le chemin ensoleillé du village avec ${companionName} à travers 12 mini-jeux en anglais. À la fin, tes chapitres s'ouvrent automatiquement à ton niveau !`,
        introStart: "Get Started",
        introHint: `Prêt(e) à jouer avec ${companionName} ? Clique pour démarrer !`,
        stepLabel: (i, n) => `Étape ${i}/${n} • VILLAGE FUNGLISH`,
        companionIdle: [
          `C'est parti ${studentName} ! Trouve la bonne réponse en anglais.`,
          `Super ! Continuons notre promenade dans le village.`,
          `Écoute ou observe bien l'image du village !`,
          `Tu te débrouilles comme un(e) champion(ne), ${studentName} !`
        ],
        companionBoost: [
          `Bravo ${studentName} ! On passe à la suite !`,
          `Génial ! ${companionName} est super fier de toi !`,
          `Excellent ! Continuons l'aventure dans le village !`,
          `Fantastique ! Tu avances à toute vitesse !`,
          `Super réponse ${studentName} ! En route !`
        ],
        listenBtn: "Écouter en anglais",
        nextBtn: "Continuer →",
        finishBtn: "Voir mon niveau →",
        writePh: "Écris ta réponse en anglais ici...",
        micIdle: "Appuyer pour parler en anglais",
        micRec: "Enregistrement en cours... Appuie pour arrêter",
        micDone: (txt) => `Phrase enregistrée : "${txt}"`,
        matchHint: "Sélectionne un mot anglais à gauche, puis sa traduction à droite.",
        doneBadge: "PARCOURS TERMINÉ",
        doneTitle: `Bravo,<br />${studentName} !`,
        doneDesc: `Tu as terminé tous les défis du village avec ${companionName}. Tes chapitres personnalisés sont maintenant débloqués !`,
        goChapters: "Ouvrir mes chapitres →",
        levels: {
          Beginner: "Niveau 1 : Débutant (Beginner)",
          Intermediate: "Niveau 2 : Intermédiaire (Intermediate)",
          Avancé: "Niveau 3 : Avancé (Advanced)"
        }
      },
      ar: {
        topBadge: "استكشاف القرية",
        introBadge: "الخطوة الأولى • قرية Funglish",
        introTitle: `مرحباً بك في القرية،<br />يا ${studentName}!`,
        introTag: `12 تحدياً ممتعاً وسريعاً مع ${isBoy ? "سامي" : "لينا"}`,
        introDesc: `انطلق في طريق القرية المشمس مع ${isBoy ? "سامي" : "لينا"} عبر 12 نشاطاً ممتعاً بالإنجليزية. في النهاية ستُفتح لك دروس مستواك تلقائياً!`,
        introStart: "Get Started",
        introHint: `هل أنت مستعد للعب مع ${isBoy ? "سامي" : "لينا"}؟ اضغط للبدء!`,
        stepLabel: (i, n) => `الخطوة ${i}/${n} • قرية Funglish`,
        companionIdle: [
          `هيا يا ${studentName}! اختر الإجابة الصحيحة بالإنجليزية.`,
          `رائع! لنواصل جولتنا الممتعة في القرية.`,
          `انظر جيداً إلى صورة القرية وأجب بالإنجليزية!`,
          `أنت بطل حقيقي يا ${studentName}، واصل!`
        ],
        companionBoost: [
          `أحسنت يا ${studentName}! هيا للخطوة التالية!`,
          `ممتاز! ${isBoy ? "سامي" : "لينا"} فخور بك جداً!`,
          `عمل رائع! لنكمل المغامرة في القرية!`,
          `مدهش! أنت تتقدم بسرعة كبيرة!`,
          `إجابة رائعة يا ${studentName}!`
        ],
        listenBtn: "استمع بالإنجليزية",
        nextBtn: "متابعة ←",
        finishBtn: "اكتشف مستواي ←",
        writePh: "اكتب إجابتك بالإنجليزية هنا...",
        micIdle: "اضغط للتحدث بالإنجليزية",
        micRec: "جاري التسجيل... اضغط للإيقاف",
        micDone: (txt) => `تم تسجيل النطق: "${txt}"`,
        matchHint: "اختر الكلمة الإنجليزية على اليسار ثم معناها بالعربية على اليمين.",
        doneBadge: "اكتملت الرحلة",
        doneTitle: `أحسنت يا<br />${studentName}!`,
        doneDesc: `لقد أكملت جميع تحديات القرية بنجاح مع ${isBoy ? "سامي" : "لينا"}. دروسك المخصصة جاهزة الآن!`,
        goChapters: "الانتقال إلى دروسي ←",
        levels: {
          Beginner: "المستوى 1 : مبتدئ (Beginner)",
          Intermediate: "المستوى 2 : متوسط (Intermediate)",
          Avancé: "المستوى 3 : متقدم (Advanced)"
        }
      },
      en: {
        topBadge: "Village Discovery",
        introBadge: "FIRST STEP • FUNGLISH VILLAGE",
        introTitle: `Welcome to the village,<br />${studentName}!`,
        introTag: `12 quick fun challenges with ${companionName}`,
        introDesc: `Walk along the sunny village path with ${companionName} through 12 quick English mini-games. At the end, your level chapters unlock automatically!`,
        introStart: "Get Started",
        introHint: `Ready to play with ${companionName}? Click to start!`,
        stepLabel: (i, n) => `Step ${i}/${n} • FUNGLISH VILLAGE`,
        companionIdle: [
          `Let's go ${studentName}! Pick the right English answer.`,
          `Awesome! Let's keep exploring the sunny village.`,
          `Look closely at the village picture!`,
          `You are doing great, ${studentName}!`
        ],
        companionBoost: [
          `Awesome ${studentName}! On to the next one!`,
          `Great job! ${companionName} is proud of you!`,
          `Way to go! Let's keep moving in the village!`,
          `Fantastic! You are super fast!`,
          `Super answer ${studentName}!`
        ],
        listenBtn: "Listen in English",
        nextBtn: "Continue →",
        finishBtn: "See my level →",
        writePh: "Type your answer in English here...",
        micIdle: "Tap to speak in English",
        micRec: "Recording... Tap to stop",
        micDone: (txt) => `Recorded speech: "${txt}"`,
        matchHint: "Select an English word on the left, then its match on the right.",
        doneBadge: "PATH COMPLETE",
        doneTitle: `Congratulations,<br />${studentName}!`,
        doneDesc: `You completed all village challenges with ${companionName}. Your personalized chapters are now unlocked!`,
        goChapters: "Open my chapters →",
        levels: {
          Beginner: "Level 1 : Beginner",
          Intermediate: "Level 2 : Intermediate",
          Avancé: "Level 3 : Advanced"
        }
      }
    };

    // 12 ÉTAPES COHÉRENTES AVEC LE THÈME DU VILLAGE DE TES AMIS (zéro emoji, images générées par OpenAI / assets du projet)
    const QUESTIONS = [
      {
        id: 1, type: "choice", slug: "cat", fallback: "assets/vocab_cat.png",
        q: {
          fr: "Dans le jardin du village, comment appelle-t-on cet ami en anglais ?",
          ar: "في حديقة القرية، ما اسم هذا الصديق باللغة الإنجليزية؟",
          en: "In the village garden, what is this friend called in English?"
        },
        options: ["Cat", "Dog", "Bird", "Fish"],
        correct: "Cat"
      },
      {
        id: 2, type: "choice", slug: "dog", fallback: "assets/ch3_banner.png",
        q: {
          fr: "Choisis le mot anglais qui désigne ce compagnon du village :",
          ar: "اختر الكلمة الإنجليزية التي تدل على هذا الرفيق في القرية :",
          en: "Choose the English word for this village companion:"
        },
        options: ["Horse", "Dog", "Sheep", "Duck"],
        correct: "Dog"
      },
      {
        id: 3, type: "listen", slug: "lion", fallback: "assets/ch3_banner.png", audioWord: "Lion",
        q: {
          fr: "Écoute le mot en anglais et sélectionne la bonne réponse :",
          ar: "استمع إلى الكلمة بالإنجليزية واختر الإجابة الصحيحة :",
          en: "Listen to the English word and select the right answer:"
        },
        options: ["Lion", "Rabbit", "Frog", "Cow"],
        correct: "Lion"
      },
      {
        id: 4, type: "choice", slug: "elephant", fallback: "assets/lvl1_ch1.jpg",
        q: {
          fr: "Quel est le nom en anglais de ce grand visiteur près du lac ?",
          ar: "ما هو الاسم بالإنجليزية لهذا الزائر الكبير قرب البحيرة؟",
          en: "What is the English name of this big visitor near the lake?"
        },
        options: ["Mouse", "Elephant", "Monkey", "Chicken"],
        correct: "Elephant"
      },
      {
        id: 5, type: "listen", slug: "bird", fallback: "assets/vocab_sun.png", audioWord: "Bird",
        q: {
          fr: "Écoute le chant dans le ciel du village et choisis le mot anglais :",
          ar: "استمع للكلمة في سماء القرية واختر الكلمة الإنجليزية الصحيحة :",
          en: "Listen and choose the matching English word:"
        },
        options: ["Bear", "Tiger", "Bird", "Snake"],
        correct: "Bird"
      },
      {
        id: 6, type: "match", slug: "village_farm", fallback: "assets/ch3_banner.png",
        q: {
          fr: "Relie chaque mot anglais du village à sa signification :",
          ar: "اربط كل كلمة إنجليزية في القرية بمعناها بالعربية :",
          en: "Match each English word from the village with its meaning:"
        },
        pairs: [
          { en: "Cow", tr: { fr: "Vache", ar: "بقرة", en: "Milk farm animal" } },
          { en: "Fish", tr: { fr: "Poisson", ar: "سمكة", en: "Swims in the pond" } },
          { en: "Horse", tr: { fr: "Cheval", ar: "حصان", en: "Runs in the field" } }
        ]
      },
      {
        id: 7, type: "write", slug: "duck", fallback: "assets/vocab_sun.png",
        q: {
          fr: "Écris en anglais le nom de cet habitant du lac (D _ _ K) :",
          ar: "اكتب باللغة الإنجليزية اسم هذا الصديق في البحيرة (D _ _ K) :",
          en: "Write the English name of this pond friend (D _ _ K):"
        },
        correct: "duck"
      },
      {
        id: 8, type: "choice", slug: "monkey", fallback: "assets/vocab_apple.png",
        q: {
          fr: "Quel habitant des arbres adore les bananes ? Choisis son nom en anglais :",
          ar: "من يسكن الأشجار ويحب الموز؟ اختر اسمه باللغة الإنجليزية :",
          en: "Which tree friend loves bananas? Choose its English name:"
        },
        options: ["Turtle", "Monkey", "Shark", "Dolphin"],
        correct: "Monkey"
      },
      {
        id: 9, type: "speak", slug: "rabbit", fallback: "assets/ch3_banner.png", targetSpeech: "I like the rabbit",
        q: {
          fr: "Dis à voix haute en anglais : « I like the rabbit »",
          ar: "انطق بصوت واضح باللغة الإنجليزية : « I like the rabbit »",
          en: "Say out loud in English: « I like the rabbit »"
        }
      },
      {
        id: 10, type: "write", slug: "tiger", fallback: "assets/ch3_banner.png",
        q: {
          fr: "Complète la phrase en anglais : « The _____ is orange and black. »",
          ar: "أكمل الجملة باللغة الإنجليزية : « The _____ is orange and black. »",
          en: "Complete the sentence in English: « The _____ is orange and black. »"
        },
        correct: "tiger"
      },
      {
        id: 11, type: "choice", slug: "dolphin", fallback: "assets/lvl1_ch3.jpg",
        q: {
          fr: "Choisis la phrase correcte en anglais :",
          ar: "اختر الجملة الصحيحة باللغة الإنجليزية :",
          en: "Choose the correct English sentence:"
        },
        options: [
          "Dolphins can swim in the sea.",
          "Dolphins swimming is sea.",
          "Dolphin can to swims."
        ],
        correct: "Dolphins can swim in the sea."
      },
      {
        id: 12, type: "speak", slug: "panda", fallback: "assets/ch3_banner.png", targetSpeech: "My favorite animal is the panda",
        q: {
          fr: "Lis cette phrase en anglais : « My favorite animal is the panda »",
          ar: "اقرأ هذه الجملة باللغة الإنجليزية : « My favorite animal is the panda »",
          en: "Read this sentence in English: « My favorite animal is the panda »"
        }
      }
    ];

    let step = -1; // -1 = accueil village, 0..11 = étapes, 12 = résultat
    let isCelebrating = false;
    let answers = {};
    let selectedLeft = null;
    let matchedKeys = {};
    let isRecording = false;
    let recognition = null;
    let isSubmittingResult = false;

    const stage = document.getElementById("stage-container");
    const langSelect = document.getElementById("test-lang-select");
    langSelect.value = currentLang;

    function applyDir() {
      document.documentElement.lang = currentLang;
      document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
    }

    langSelect.addEventListener("change", () => {
      currentLang = langSelect.value;
      localStorage.setItem("funglish_lang", currentLang);
      applyDir();
      render();
    });

    function speakEnglish(text) {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = "en-US";
        u.rate = 0.9;
        window.speechSynthesis.speak(u);
      }
    }

    function render() {
      applyDir();
      const t = UI[currentLang] || UI.fr;
      document.getElementById("hud-step-badge").textContent = t.topBadge;

      // 1. ÉCRAN D'ACCUEIL DU VILLAGE (IMAGE COHÉRENTE AVEC LE VILLAGE FUNGLISH)
      if (step === -1) {
        const welcomeImg = `${API_BASE}/api/ai/village-illustration/village_welcome`;
        stage.innerHTML = `
          <div class="intro-white-panel">
            <span class="intro-green-tag">${t.introBadge}</span>
            <h1 class="intro-big-title">${t.introTitle}</h1>
            <p style="font-size:0.88rem;font-weight:800;color:#2563eb;margin-bottom:14px;">${t.introTag}</p>
            <img src="${welcomeImg}" onerror="this.onerror=null;this.src='assets/lvl1_ch1.jpg';" alt="Village Funglish" class="intro-center-img" style="width:270px;height:185px;object-fit:cover;border:2px solid #cbd5e1;" />
            <div class="intro-desc-card">
              <p>${t.introDesc}</p>
            </div>
            <button type="button" class="btn-black-start" onclick="startDiscovery()">${t.introStart}</button>
            <p class="intro-sub-hint">${t.introHint}</p>
          </div>
        `;
        return;
      }

      // 2. ÉCRAN FINAL AVEC LE NIVEAU ATTRIBUÉ
      if (step >= QUESTIONS.length) {
        finishAndShowResult();
        return;
      }

      // 3. QUESTION EN COURS AVEC BULLE D'ENCOURAGEMENT RAPIDE INTÉGRÉE (ZÉRO PAGE INTERMÉDIAIRE)
      const q = QUESTIONS[step];
      const dotsHtml = QUESTIONS.map((_, idx) =>
        `<span class="s-dot ${idx <= step ? "on" : ""}"></span>`
      ).join("");

      const companionMsg = isCelebrating
        ? t.companionBoost[step % t.companionBoost.length]
        : t.companionIdle[step % t.companionIdle.length];

      const imgUrl = `${API_BASE}/api/ai/village-illustration/${q.slug}`;
      let interactiveHtml = "";

      if (q.type === "choice" || q.type === "listen") {
        const chosen = answers[q.id] || "";
        interactiveHtml = `
          ${q.type === "listen" ? `
            <div style="text-align:center;">
              <button type="button" class="village-audio-btn" onclick="speakEnglish('${q.audioWord}')">${t.listenBtn}</button>
            </div>
          ` : ""}
          <div>
            ${q.options.map((opt, idx) => `
              <button type="button" class="mcq-option-row en-ltr ${chosen === opt ? "selected-row" : ""}" onclick="selectChoice(${q.id}, '${opt.replace(/'/g, "\\'")}')">
                <span class="mcq-option-left">
                  <span class="letter-circle">${String.fromCharCode(65 + idx)}</span>
                  <strong>${opt}</strong>
                </span>
                <span class="inline-speaker-btn" onclick="event.stopPropagation(); speakEnglish('${opt.replace(/'/g, "\\'")}')">Audio</span>
              </button>
            `).join("")}
          </div>
        `;
      } else if (q.type === "match") {
        const leftItems = q.pairs.map(p => p.en);
        const rightItems = [...q.pairs].reverse().map(p => ({ en: p.en, label: p.tr[currentLang] || p.tr.fr }));
        interactiveHtml = `
          <p style="text-align:center;font-size:0.9rem;color:#475569;font-weight:700;margin-bottom:8px;">${t.matchHint}</p>
          <div class="matching-grid">
            <div class="matching-col">
              ${leftItems.map(en => {
                const isMatched = !!matchedKeys[en];
                const isSel = selectedLeft === en;
                return `<button type="button" class="match-card-btn ${isSel ? "selected" : ""}" style="${isMatched ? "background:#dcfce7!important;border-color:#22c55e!important;" : ""}" onclick="pickLeft('${en}')">${en}</button>`;
              }).join("")}
            </div>
            <div class="matching-col">
              ${rightItems.map(item => {
                const isMatched = !!matchedKeys[item.en];
                return `<button type="button" class="match-card-btn" style="${isMatched ? "background:#dcfce7!important;border-color:#22c55e!important;" : ""}" onclick="pickRight('${item.en}')">${item.label}</button>`;
              }).join("")}
            </div>
          </div>
        `;
      } else if (q.type === "write") {
        const val = answers[q.id] || "";
        interactiveHtml = `
          <input type="text" class="village-text-input" placeholder="${t.writePh}" value="${val}" oninput="answers[${q.id}] = this.value; updateNextBtnState();" />
        `;
      } else if (q.type === "speak") {
        const spoken = answers[q.id] || "";
        interactiveHtml = `
          <div style="text-align:center;">
            <button type="button" class="village-audio-btn" onclick="speakEnglish('${q.targetSpeech}')">${t.listenBtn}</button>
          </div>
          <button type="button" class="village-mic-btn ${isRecording ? "is-rec" : ""}" onclick="toggleMic(${q.id})">
            ${isRecording ? t.micRec : t.micIdle}
          </button>
          ${spoken ? `<div class="feedback-banner en-ltr" style="margin-top:10px;">${t.micDone(spoken)}</div>` : ""}
        `;
      }

      const canGoNext = isQuestionAnswered(q) && !isCelebrating;
      stage.innerHTML = `
        <div class="slide-status-bar">
          <span>${t.stepLabel(step + 1, QUESTIONS.length)}</span>
          <div class="dots-row">${dotsHtml}</div>
        </div>

        <div class="companion-strip ${isCelebrating ? "celebrate" : ""}">
          <img src="${companionAvatar}" alt="${companionName}" />
          <div class="companion-speech">${companionMsg}</div>
        </div>

        <div class="slide-stage-card">
          <div class="village-illustration-frame">
            <img src="${imgUrl}" onerror="this.onerror=null;this.src='${q.fallback}';" alt="Illustration du village" />
          </div>
          <h2 class="village-question-title">${q.q[currentLang] || q.q.fr}</h2>
          ${interactiveHtml}
        </div>

        <button id="btn-next-q" type="button" class="save-cta" ${canGoNext ? "" : "disabled style='opacity:0.45;cursor:not-allowed;'"} onclick="advanceFastWithBoost()">
          ${step === QUESTIONS.length - 1 ? t.finishBtn : t.nextBtn}
        </button>
      `;

      if (q.type === "listen" && !answers[q.id] && !isCelebrating) {
        setTimeout(() => speakEnglish(q.audioWord), 220);
      }
    }

    function isQuestionAnswered(q) {
      const a = (answers[q.id] || "").trim();
      return a.length > 0;
    }

    function updateNextBtnState() {
      const btn = document.getElementById("btn-next-q");
      if (!btn || isCelebrating) return;
      const ok = isQuestionAnswered(QUESTIONS[step]);
      btn.disabled = !ok;
      btn.style.opacity = ok ? "1" : "0.45";
      btn.style.cursor = ok ? "pointer" : "not-allowed";
    }

    window.startDiscovery = function () {
      step = 0;
      isCelebrating = false;
      render();
    };

    window.selectChoice = function (qId, val) {
      if (isCelebrating) return;
      answers[qId] = val;
      speakEnglish(val);
      render();
    };

    window.pickLeft = function (en) {
      if (isCelebrating || matchedKeys[en]) return;
      selectedLeft = en;
      speakEnglish(en);
      render();
    };

    window.pickRight = function (en) {
      if (isCelebrating || !selectedLeft || matchedKeys[en]) return;
      if (selectedLeft === en) {
        matchedKeys[en] = true;
        selectedLeft = null;
        if (Object.keys(matchedKeys).length === QUESTIONS[step].pairs.length) {
          answers[QUESTIONS[step].id] = "done";
        }
      } else {
        selectedLeft = null;
      }
      render();
    };

    window.toggleMic = function (qId) {
      if (isCelebrating) return;
      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRec) {
        answers[qId] = QUESTIONS[step].targetSpeech;
        render();
        return;
      }
      if (isRecording && recognition) {
        recognition.stop();
        isRecording = false;
        render();
        return;
      }
      recognition = new SpeechRec();
      recognition.lang = "en-US";
      recognition.interimResults = false;
      isRecording = true;
      render();

      recognition.onresult = (e) => {
        answers[qId] = e.results[0][0].transcript;
        isRecording = false;
        render();
      };
      recognition.onerror = () => {
        answers[qId] = QUESTIONS[step].targetSpeech;
        isRecording = false;
        render();
      };
      recognition.onend = () => {
        isRecording = false;
        render();
      };
      recognition.start();
    };

    // Enchaînement fluide comme un jeu : message d'encouragement rapide (1,1 s) puis question suivante automatique
    window.advanceFastWithBoost = function () {
      if (!isQuestionAnswered(QUESTIONS[step]) || isCelebrating) return;
      isCelebrating = true;
      render();

      setTimeout(() => {
        isCelebrating = false;
        step += 1;
        render();
      }, 1100);
    };

    async function finishAndShowResult() {
      if (isSubmittingResult) return;
      isSubmittingResult = true;
      const t = UI[currentLang] || UI.fr;
      stage.innerHTML = `<div class="intro-white-panel"><h1 class="intro-big-title">${currentLang === "ar" ? "جارٍ تحديد مستواك…" : currentLang === "en" ? "Finding your level…" : "Nous déterminons ton niveau…"}</h1><p class="intro-sub-hint">${currentLang === "ar" ? "انتظر لحظة من فضلك." : currentLang === "en" ? "Please wait a moment." : "Un instant, s’il te plaît."}</p></div>`;
      try {
        if (!studentProfile.email) throw new Error("email_missing");
        const response = await fetch(`${API_BASE}/api/auth/placement-test`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: studentProfile.email,
            answers,
            language: currentLang
          })
        });
        const data = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(data.detail || "placement_test_failed");

        const level = data.level;
        const levelNumber = Number(data.levelNumber || data.user?.placement_level || 1);
        const updatedUser = {
          ...studentProfile,
          ...(data.user || {}),
          level,
          levelNumber,
          testCompleted: true,
          test_completed: 1,
          placement_test_done: 1,
          placement_level: levelNumber
        };
        const emailKey = `funglish_test_done_${studentProfile.email.trim().toLowerCase()}`;
        localStorage.setItem("funglish_user", JSON.stringify(updatedUser));
        localStorage.setItem("funglish_student_level", JSON.stringify(updatedUser));
        localStorage.setItem("funglish_level", String(levelNumber));
        localStorage.setItem("funglish_active_level", String(levelNumber));
        localStorage.setItem(emailKey, "true");
        localStorage.setItem("funglish_test_done", "true");

        const skillNames = currentLang === "ar"
          ? { Vocabulary: "المفردات", Listening: "الاستماع", Speaking: "التحدث", Writing: "الكتابة", Reading: "القراءة", Grammar: "القواعد" }
          : currentLang === "en"
            ? { Vocabulary: "Vocabulary", Listening: "Listening", Speaking: "Speaking", Writing: "Writing", Reading: "Reading", Grammar: "Grammar" }
            : { Vocabulary: "Vocabulaire", Listening: "Écoute", Speaking: "Expression orale", Writing: "Écriture", Reading: "Lecture", Grammar: "Grammaire" };
        const skillScoresHtml = Object.entries(data.skillScores || {}).map(([skill, value]) => `
          <div style="display:flex;align-items:center;gap:10px;margin:7px 0;text-align:left;">
            <span style="min-width:125px;font-weight:800;">${skillNames[skill] || skill}</span>
            <span style="flex:1;height:9px;border-radius:999px;background:#e2e8f0;overflow:hidden;"><span style="display:block;width:${Math.max(0, Math.min(100, Number(value) || 0))}%;height:100%;background:#22c55e;"></span></span>
            <strong>${Number(value) || 0}%</strong>
          </div>
        `).join("");
        const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
          "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
        }[char]));
        const correctionsHtml = (data.corrections || []).map((item) => `
          <p style="text-align:left;margin:8px 0;">
            <strong>${escapeHtml(item.question)}</strong><br />
            ${currentLang === "en" ? "Your answer:" : currentLang === "ar" ? "إجابتك:" : "Ta réponse :"} ${escapeHtml(item.studentAnswer || "—")}<br />
            ${escapeHtml(item.correction)}
          </p>
        `).join("");

        stage.innerHTML = `
          <div class="intro-white-panel">
            <span class="lesson-badge-blue">${t.doneBadge}</span>
            <img src="${companionAvatar}" alt="${companionName}" class="intro-center-img" style="width:120px;height:120px;border-radius:50%;object-fit:cover;margin-top:16px;border:3px solid #cbd5e1;" />
            <h1 class="intro-big-title">${t.doneTitle}</h1>
            <span class="intro-green-tag">${t.levels[level]}</span>
            <div class="intro-desc-card">
              <p>${escapeHtml(data.encouragement || "")}</p>
              <strong>${currentLang === "ar" ? "النتيجة" : currentLang === "en" ? "Score" : "Résultat"} : ${data.score} / ${data.total}</strong>
              <div style="margin-top:12px;">${skillScoresHtml}</div>
              ${correctionsHtml ? `<div style="margin-top:12px;padding:10px 12px;background:#f8fafc;border-radius:12px;"><strong>${currentLang === "en" ? "A few tips" : currentLang === "ar" ? "بعض النصائح" : "Quelques corrections"}</strong>${correctionsHtml}</div>` : ""}
              <p style="margin-top:10px;">${t.doneDesc}</p>
            </div>
            <button type="button" class="btn-black-start" onclick="window.location.href='index.html?test_done=1&lang=${currentLang}'">
              ${t.goChapters}
            </button>
          </div>
        `;
      } catch (error) {
        isSubmittingResult = false;
        stage.innerHTML = `
          <div class="intro-white-panel">
            <h1 class="intro-big-title">${currentLang === "ar" ? "تعذر حفظ الاختبار" : currentLang === "en" ? "Couldn't save the test" : "Le test n’a pas pu être enregistré"}</h1>
            <p class="intro-desc-card">${currentLang === "ar" ? "تحقق من الاتصال ثم حاول مرة أخرى." : currentLang === "en" ? "Check your connection and try again." : "Vérifie la connexion, puis réessaie."}</p>
            <button type="button" class="btn-black-start" id="btn-retry-placement-test">${currentLang === "ar" ? "إعادة المحاولة" : currentLang === "en" ? "Try again" : "Réessayer"}</button>
          </div>
        `;
        document.getElementById("btn-retry-placement-test")?.addEventListener("click", finishAndShowResult);
      }
    }

    render();
  
