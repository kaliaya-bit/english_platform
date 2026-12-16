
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
        topBadge: "Test de niveau",
        introBadge: "TON PARCOURS COMMENCE ICI",
        introTitle: `Bienvenue ${studentName} !`,
        introTag: "12 activités pour découvrir tes compétences en anglais",
        introDesc: `Ce petit test nous aide à choisir les chapitres qui te conviennent. Tu vas essayer le vocabulaire, l'écoute, l'expression orale et écrite, la lecture et la grammaire. Réponds tranquillement : tu peux y arriver !`,
        introStart: "Get Started",
        introHint: "Aucune correction ne s'affichera pendant le test.",
        stepLabel: (i, n) => `Question ${i}/${n} • TEST DE NIVEAU`,
        listenBtn: "Écouter en anglais",
        nextBtn: "Continuer →",
        finishBtn: "Terminer le test →",
        writePh: "Écris ta réponse en anglais ici...",
        micIdle: "🎙️ Répondre à l'oral",
        micRec: "🎙️ Répondre à l'oral",
        matchHint: "Sélectionne un mot anglais à gauche, puis sa traduction à droite.",
        doneBadge: "PARCOURS TERMINÉ",
        doneTitle: `Bravo,<br />${studentName} !`,
        doneDesc: "Nous avons déterminé le parcours qui te convient. Bienvenue dans Funglish ! Tes chapitres sont prêts.",
        goChapters: "Ouvrir mes chapitres →",
      },
      ar: {
        topBadge: "اختبار المستوى",
        introBadge: "تبدأ رحلتك من هنا",
        introTitle: `مرحباً ${studentName}!`,
        introTag: "12 نشاطاً لاكتشاف مهاراتك في الإنجليزية",
        introDesc: "يساعدنا هذا الاختبار القصير على اختيار الدروس المناسبة لك. ستجرب المفردات والاستماع والتحدث والكتابة والقراءة والقواعد. أجب بهدوء، أنت تستطيع!",
        introStart: "Get Started",
        introHint: "لن تظهر أي تصحيحات أثناء الاختبار.",
        stepLabel: (i, n) => `السؤال ${i}/${n} • اختبار المستوى`,
        listenBtn: "استمع بالإنجليزية",
        nextBtn: "متابعة ←",
        finishBtn: "إنهاء الاختبار ←",
        writePh: "اكتب إجابتك بالإنجليزية هنا...",
        micIdle: "🎙️ أجب شفهياً",
        micRec: "🎙️ أجب شفهياً",
        matchHint: "اختر الكلمة الإنجليزية على اليسار ثم معناها بالعربية على اليمين.",
        doneBadge: "اكتملت الرحلة",
        doneTitle: `أحسنت يا<br />${studentName}!`,
        doneDesc: "لقد حددنا المسار المناسب لك. مرحباً بك في Funglish! دروسك جاهزة.",
        goChapters: "الانتقال إلى دروسي ←",
      },
      en: {
        topBadge: "English placement test",
        introBadge: "YOUR LEARNING JOURNEY STARTS HERE",
        introTitle: `Welcome, ${studentName}!`,
        introTag: "12 activities to discover your English skills",
        introDesc: "This short test helps us choose the chapters that suit you. Try vocabulary, listening, speaking, writing, reading and grammar. Take your time. You can do it!",
        introStart: "Get Started",
        introHint: "You won't see corrections while taking the test.",
        stepLabel: (i, n) => `Question ${i}/${n} • PLACEMENT TEST`,
        listenBtn: "Listen in English",
        nextBtn: "Continue →",
        finishBtn: "Finish test →",
        writePh: "Type your answer in English here...",
        micIdle: "🎙️ Answer aloud",
        micRec: "🎙️ Answer aloud",
        matchHint: "Select an English word on the left, then its match on the right.",
        doneBadge: "PATH COMPLETE",
        doneTitle: `Congratulations,<br />${studentName}!`,
        doneDesc: "We found the learning path that suits you. Welcome to Funglish! Your chapters are ready.",
        goChapters: "Open my chapters →",
      }
    };

    // Douze questions équilibrées : quatre par palier, avec des symboles liés au sujet.
    const QUESTIONS = [
      {
        id: 1, level: 1, skills: ["Vocabulary"], type: "choice", symbol: "👋",
        q: {
          fr: "Que dit-on pour saluer quelqu’un le matin ?",
          ar: "ماذا نقول لتحية شخص في الصباح؟",
          en: "What do you say to greet someone in the morning?"
        },
        options: ["Good morning", "Good night", "Goodbye"], correct: "Good morning"
      },
      {
        id: 2, level: 1, skills: ["Listening"], type: "listen", symbol: "🔢", audioWord: "Seven",
        q: {
          fr: "Écoute le nombre puis choisis-le.", ar: "استمع إلى الرقم ثم اختره.", en: "Listen to the number and choose it."
        },
        options: ["Five", "Seven", "Seventeen"], correct: "Seven"
      },
      {
        id: 3, level: 1, skills: ["Vocabulary"], type: "match", symbol: "🎒",
        q: {
          fr: "Relie chaque fourniture scolaire à sa traduction.", ar: "صل كل أداة مدرسية بترجمتها.", en: "Match each school item with its meaning."
        },
        pairs: [
          { en: "Schoolbag", tr: { fr: "Cartable", ar: "حقيبة مدرسية", en: "Bag for school" } },
          { en: "Pencil", tr: { fr: "Crayon", ar: "قلم رصاص", en: "A writing tool" } },
          { en: "Book", tr: { fr: "Livre", ar: "كتاب", en: "Pages to read" } }
        ]
      },
      {
        id: 4, level: 1, skills: ["Speaking"], type: "speak", symbol: "👨‍👩‍👧", targetSpeech: "This is my sister.",
        q: {
          fr: "Répète cette phrase en anglais : « This is my sister. »",
          ar: "كرر هذه الجملة بالإنجليزية: « This is my sister. »",
          en: "Say this sentence in English: “This is my sister.”"
        },
        audioWord: "This is my sister."
      },
      {
        id: 5, level: 2, skills: ["Vocabulary"], type: "choice", symbol: "🪥",
        q: {
          fr: "Que signifie « brush my teeth » dans une routine du matin ?",
          ar: "ماذا تعني عبارة « brush my teeth » في روتين الصباح؟",
          en: "What does “brush my teeth” mean in a morning routine?"
        },
        options: ["Me brosser les dents", "Prendre le bus", "Lire un livre"], correct: "Me brosser les dents"
      },
      {
        id: 6, level: 2, skills: ["Listening"], type: "listen", symbol: "🧥", audioWord: "Jacket",
        q: {
          fr: "Écoute le vêtement puis choisis le bon mot.", ar: "استمع إلى اسم الملابس ثم اختر الكلمة الصحيحة.", en: "Listen to the clothing word and choose it."
        },
        options: ["Jacket", "Shoes", "Hat"], correct: "Jacket"
      },
      {
        id: 7, level: 2, skills: ["Speaking"], type: "speak", symbol: "🗺️", targetSpeech: "The library is next to the school.", audioWord: "The library is next to the school.",
        q: {
          fr: "Dis cette phrase en anglais : « The library is next to the school. »",
          ar: "قل هذه الجملة بالإنجليزية: « The library is next to the school. »",
          en: "Say this sentence in English: “The library is next to the school.”"
        },
      },
      {
        id: 8, level: 2, skills: ["Writing"], type: "write", symbol: "🕢",
        q: {
          fr: "Écris l’heure en anglais : 7 h 30 (half past …).",
          ar: "اكتب الوقت بالإنجليزية: 7:30 (half past …).",
          en: "Write the time in English: 7:30 (half past …)."
        },
        correct: "half past seven"
      },
      {
        id: 9, level: 3, skills: ["Reading"], type: "choice", symbol: "📖",
        q: {
          fr: "Quel moyen de transport la tante d’Amir a-t-elle utilisé ?",
          ar: "ما وسيلة النقل التي استخدمتها عمة أمير؟",
          en: "How did Amir’s aunt travel?"
        },
        passage: "Amir went to the market by bus. His aunt travelled to Spain by plane.", options: ["By train", "By plane", "By boat"], correct: "By plane"
      },
      {
        id: 10, level: 3, skills: ["Listening", "Speaking"], type: "speak", symbol: "♻️", targetSpeech: "We should recycle plastic to protect nature.", audioWord: "We should recycle plastic to protect nature.",
        q: {
          fr: "Écoute puis répète cette phrase en anglais : « We should recycle plastic to protect nature. »",
          ar: "استمع ثم كرر هذه الجملة بالإنجليزية: « We should recycle plastic to protect nature. »",
          en: "Listen and repeat in English: “We should recycle plastic to protect nature.”"
        }
      },
      {
        id: 11, level: 3, skills: ["Writing", "Grammar"], type: "write", symbol: "✈️",
        q: {
          fr: "Complète au passé : « Last summer, we _____ to Spain by plane. »",
          ar: "أكمل بصيغة الماضي: « Last summer, we _____ to Spain by plane. »",
          en: "Complete in the past tense: “Last summer, we _____ to Spain by plane.”"
        },
        correct: "travelled"
      },
      {
        id: 12, level: 3, skills: ["Vocabulary", "Grammar"], type: "choice", symbol: "🥗",
        q: {
          fr: "Complète correctement : « She _____ vegetables every day. »",
          ar: "أكمل بشكل صحيح: « She _____ vegetables every day. »",
          en: "Choose the correct form: “She _____ vegetables every day.”"
        },
        options: ["eat", "eats", "eating"], correct: "eats"
      }
    ];

    let step = -1; // -1 = accueil village, 0..11 = étapes, 12 = résultat
    let answers = {};
    let selectedLeft = null;
    let matchedKeys = {};
    let isRecording = false;
    let recognition = null;
    let isSubmittingResult = false;
    const supportsSpeechRecognition = !!(window.SpeechRecognition || window.webkitSpeechRecognition);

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

      // Page d'accueil dédiée au test, avec l'illustration de la classe.
      if (step === -1) {
        stage.innerHTML = `
          <div class="intro-white-panel">
            <span class="intro-green-tag">${t.introBadge}</span>
            <h1 class="intro-big-title">${t.introTitle}</h1>
            <p style="font-size:0.88rem;font-weight:800;color:#2563eb;margin-bottom:14px;">${t.introTag}</p>
            <img src="assets/placement-classroom.png" alt="Élèves dans une classe" class="intro-center-img test-intro-image" />
            <div class="intro-desc-card">
              <p>${t.introDesc}</p>
            </div>
            <button type="button" class="btn-black-start" onclick="startDiscovery()">${t.introStart}</button>
            <p class="intro-sub-hint">${t.introHint}</p>
          </div>
        `;
        return;
      }

      // Évaluation silencieuse puis message d'accueil personnalisé.
      if (step >= QUESTIONS.length) {
        finishAndShowResult();
        return;
      }

      const q = QUESTIONS[step];
      const dotsHtml = QUESTIONS.map((_, idx) =>
        `<span class="s-dot ${idx <= step ? "on" : ""}"></span>`
      ).join("");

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
              </button>
            `).join("")}
          </div>
        `;
      } else if (q.type === "match") {
        const leftItems = q.pairs.map(p => p.en);
        const rightItems = [...q.pairs].reverse().map(p => ({ en: p.en, label: p.tr[currentLang] || p.tr.fr }));
        const usedRightItems = new Set(Object.values(matchedKeys));
        interactiveHtml = `
          <p style="text-align:center;font-size:0.9rem;color:#475569;font-weight:700;margin-bottom:8px;">${t.matchHint}</p>
          <div class="matching-grid">
            <div class="matching-col">
              ${leftItems.map(en => {
                const isMatched = Object.prototype.hasOwnProperty.call(matchedKeys, en);
                const isSel = selectedLeft === en;
                return `<button type="button" class="match-card-btn ${isSel ? "selected" : ""} ${isMatched ? "matched" : ""}" onclick="pickLeft('${en}')">${en}</button>`;
              }).join("")}
            </div>
            <div class="matching-col">
              ${rightItems.map(item => {
                const isMatched = usedRightItems.has(item.en);
                return `<button type="button" class="match-card-btn ${isMatched ? "matched" : ""}" onclick="pickRight('${item.en}')">${item.label}</button>`;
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
        interactiveHtml = `
          <div style="text-align:center;">
            <button type="button" class="village-audio-btn" onclick="speakEnglish('${q.audioWord || q.targetSpeech}')">${t.listenBtn}</button>
          </div>
          ${supportsSpeechRecognition
            ? `<button type="button" class="village-mic-btn ${isRecording ? "is-rec" : ""}" onclick="toggleMic(${q.id})">${t.micIdle}</button>`
            : `<input type="text" class="village-text-input en-ltr" placeholder="${t.writePh}" value="${answers[q.id] || ""}" oninput="answers[${q.id}] = this.value; updateNextBtnState();" />`}
        `;
      }

      const canGoNext = isQuestionAnswered(q);
      const visual = `<div class="village-illustration-frame test-symbol-frame" aria-hidden="true"><span class="test-question-symbol">${q.symbol}</span></div>`;
      stage.innerHTML = `
        <div class="slide-status-bar">
          <span>${t.stepLabel(step + 1, QUESTIONS.length)}</span>
          <div class="dots-row">${dotsHtml}</div>
        </div>

        <div class="slide-stage-card">
          ${visual}
          ${q.passage ? `<p class="test-passage en-ltr">${q.passage}</p>` : ""}
          <h2 class="village-question-title">${q.q[currentLang] || q.q.fr}</h2>
          ${interactiveHtml}
        </div>

        <button id="btn-next-q" type="button" class="save-cta" ${canGoNext ? "" : "disabled style='opacity:0.45;cursor:not-allowed;'"} onclick="advanceFastWithBoost()">
          ${step === QUESTIONS.length - 1 ? t.finishBtn : t.nextBtn}
        </button>
      `;

    }

    function isQuestionAnswered(q) {
      const a = (answers[q.id] || "").trim();
      return a.length > 0;
    }

    function updateNextBtnState() {
      const btn = document.getElementById("btn-next-q");
      if (!btn) return;
      const ok = isQuestionAnswered(QUESTIONS[step]);
      btn.disabled = !ok;
      btn.style.opacity = ok ? "1" : "0.45";
      btn.style.cursor = ok ? "pointer" : "not-allowed";
    }

    window.startDiscovery = function () {
      step = 0;
      render();
    };

    window.selectChoice = function (qId, val) {
      answers[qId] = val;
      render();
    };

    window.pickLeft = function (en) {
      if (Object.prototype.hasOwnProperty.call(matchedKeys, en)) return;
      selectedLeft = en;
      render();
    };

    window.pickRight = function (en) {
      if (!selectedLeft || Object.values(matchedKeys).includes(en)) return;
      matchedKeys[selectedLeft] = en;
      selectedLeft = null;
      if (Object.keys(matchedKeys).length === QUESTIONS[step].pairs.length) {
        answers[QUESTIONS[step].id] = JSON.stringify(matchedKeys);
      }
      render();
    };

    window.toggleMic = function (qId) {
      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRec) {
        return;
      }
      if (isRecording && recognition) {
        recognition.stop();
        isRecording = false;
        render();
        return;
      }
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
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
        isRecording = false;
        render();
      };
      recognition.onend = () => {
        isRecording = false;
        render();
      };
      recognition.start();
    };

    // Le test passe directement à la question suivante sans révéler si la réponse est juste.
    window.advanceFastWithBoost = function () {
      if (!isQuestionAnswered(QUESTIONS[step])) return;
      if (recognition && isRecording) recognition.stop();
      isRecording = false;
      selectedLeft = null;
      step += 1;
      render();
    };

    function getLocalPlacementLevel() {
      const normalize = (value) => String(value || "").toLowerCase().replace(/[^a-z0-9\s']/g, "").trim().split(/\s+/).filter(Boolean);
      const expected = {
        "1": "good morning", "2": "seven", "5": "me brosser les dents",
        "6": "jacket", "8": "half past seven", "9": "by plane", "11": "travelled", "12": "eats"
      };
      const correct = new Set();
      Object.entries(expected).forEach(([id, value]) => {
        const answer = normalize(answers[id]).join(" ");
        if (answer === value || (id === "11" && answer === "traveled")) correct.add(id);
      });
      try {
        const selectedPairs = JSON.parse(answers["3"] || "{}");
        const expectedPairs = currentLang === "ar"
          ? { Schoolbag: "حقيبة مدرسية", Pencil: "قلم رصاص", Book: "كتاب" }
          : currentLang === "en"
            ? { Schoolbag: "Bag for school", Pencil: "A writing tool", Book: "Pages to read" }
            : { Schoolbag: "Cartable", Pencil: "Crayon", Book: "Livre" };
        if (JSON.stringify(Object.keys(selectedPairs).sort().map((key) => [key, selectedPairs[key]])) === JSON.stringify(Object.keys(expectedPairs).sort().map((key) => [key, expectedPairs[key]]))) correct.add("3");
      } catch {}
      const includesAll = (id, words) => words.every((word) => normalize(answers[id]).includes(word));
      if (includesAll("4", ["this", "sister"])) correct.add("4");
      if (includesAll("7", ["library", "next", "school"])) correct.add("7");
      if (includesAll("10", ["recycle", "plastic", "nature"])) correct.add("10");

      const beginner = ["1", "2", "3", "4"].filter((id) => correct.has(id)).length;
      const intermediate = ["5", "6", "7", "8"].filter((id) => correct.has(id)).length;
      const advanced = ["9", "10", "11", "12"].filter((id) => correct.has(id)).length;
      const beginnerReady = beginner >= 3 && correct.has("2") && correct.has("4");
      const intermediateReady = intermediate >= 3 && correct.has("8");
      const advancedReady = advanced >= 3 && ["9", "10", "11"].every((id) => correct.has(id));
      return !beginnerReady ? 1 : !intermediateReady ? 2 : advancedReady ? 3 : 2;
    }

    function openAssignedChapters() {
      window.location.href = `index.html?test_done=1&lang=${encodeURIComponent(currentLang)}`;
    }
    window.openAssignedChapters = openAssignedChapters;

    function savePlacementToBrowser(levelNumber, serverUser = {}) {
      const updatedUser = {
        ...studentProfile,
        ...serverUser,
        levelNumber,
        testCompleted: true,
        test_completed: 1,
        placement_test_done: 1,
        placement_level: levelNumber
      };
      localStorage.setItem("funglish_user", JSON.stringify(updatedUser));
      const email = String(updatedUser.email || "").trim().toLowerCase();
      if (email) {
        const accountKey = encodeURIComponent(email);
        localStorage.setItem(`funglish_student_level_${accountKey}`, JSON.stringify(updatedUser));
        localStorage.setItem(`funglish_active_level_${accountKey}`, String(levelNumber));
        localStorage.setItem(`funglish_test_done_${email}`, "true");
      }
      studentProfile = updatedUser;
    }

    function renderPlacementWelcome(encouragement) {
      const t = UI[currentLang] || UI.fr;
      const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
      }[char]));
      stage.innerHTML = `
        <div class="intro-white-panel">
          <span class="lesson-badge-blue">${t.doneBadge}</span>
          <img src="${companionAvatar}" alt="${companionName}" class="intro-center-img" style="width:120px;height:120px;border-radius:50%;object-fit:cover;margin-top:16px;border:3px solid #cbd5e1;" />
          <h1 class="intro-big-title">${t.doneTitle}</h1>
          <div class="intro-desc-card">
            <p>${escapeHtml(encouragement || "")}</p>
            <p style="margin-top:10px;">${t.doneDesc}</p>
          </div>
          <button type="button" class="btn-black-start" onclick="openAssignedChapters()">${t.goChapters}</button>
        </div>
      `;
      window.setTimeout(openAssignedChapters, 2800);
    }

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

        const levelNumber = Number(data.levelNumber || data.user?.placement_level || 1);
        savePlacementToBrowser(levelNumber, data.user || {});
        renderPlacementWelcome(data.encouragement);
      } catch (error) {
        // Si le serveur est momentanément indisponible, le résultat local permet
        // quand même d'ouvrir les chapitres adaptés sans laisser l'élève bloqué.
        if (studentProfile.email) {
          const levelNumber = getLocalPlacementLevel();
          savePlacementToBrowser(levelNumber);
          const encouragement = currentLang === "ar"
            ? `أحسنت يا ${studentName}! لقد حددنا المسار المناسب لك. مرحباً بك في Funglish!`
            : currentLang === "en"
              ? `Well done, ${studentName}! We found your learning path. Welcome to Funglish!`
              : `Bravo ${studentName} ! Nous avons déterminé le parcours qui te convient. Bienvenue dans Funglish !`;
          renderPlacementWelcome(encouragement);
          return;
        }
        isSubmittingResult = false;
        stage.innerHTML = `
          <div class="intro-white-panel">
            <h1 class="intro-big-title">${currentLang === "ar" ? "سجّل الدخول لمتابعة دروسك" : currentLang === "en" ? "Sign in to open your chapters" : "Connecte-toi pour ouvrir tes chapitres"}</h1>
            <p class="intro-desc-card">${currentLang === "ar" ? "تم إنهاء الاختبار. سجّل الدخول لحفظ نتيجتك وفتح مسارك." : currentLang === "en" ? "Your test is complete. Sign in to save your placement and open your learning path." : "Ton test est terminé. Connecte-toi pour enregistrer ton parcours et ouvrir tes chapitres."}</p>
            <button type="button" class="btn-black-start" onclick="window.location.href='index.html?lang=${encodeURIComponent(currentLang)}'">${currentLang === "ar" ? "تسجيل الدخول" : currentLang === "en" ? "Sign in" : "Se connecter"}</button>
          </div>
        `;
      }
    }

    render();
  
