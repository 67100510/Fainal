document.addEventListener("DOMContentLoaded", () => {
  const scenes = [
    {
      scene: "ฉาก 1.1 ป้ายบอกทางสีจาง",
      story: "ป้ายบอกทางในเมืองซีดจนอ่านแทบไม่ออก เราจะแก้ยังไงให้คนเดินผ่านเข้าใจทันที?",
      options: [
        { text: "จัดเลย์เอาต์และสีตัดกันให้เด่นอ่านง่ายในแวบเดียว", major: "GAD" },
        { text: "วาดสัญลักษณ์หรือตัวนำทางน่ารักๆ ให้คนตามไปได้เอง", major: "DGA" },
        { text: "ทำแสงวิบวับหรือลูกเล่นขยับได้ดึงสายตาให้มองป้าย", major: "AFX" },
        { text: "เปลี่ยนเป็นมินิเกมให้ลองกดสำรวจเส้นทางเอง", major: "IGD" },
        { text: "ทำเป็นป้ายชวนคุย/มีกิมมิกสนุกๆ ให้คนแวะรวมตัวกัน", major: "DEN", support: "GAD" }
      ]
    },
    {
      scene: "ฉาก 1.2 ร้านค้าเงียบเหงา",
      story: "ร้านค้ากลางเมืองไม่มีคนแวะเลย ถ้าเราช่วยพลิกฟื้นบรรยากาศ จะเริ่มตรงไหนก่อน?",
      options: [
        { text: "รีดีไซน์ป้ายหน้าร้านและแพ็กเกจจิ้งให้ดูมีเอกลักษณ์", major: "GAD" },
        { text: "สร้างมาสคอตประจำร้านและภาพเล่าเรื่องให้คนจำได้", major: "DGA" },
        { text: "ทำจอภาพเคลื่อนไหวแสงสีจัดจ้านหน้าร้าน", major: "AFX" },
        { text: "ทำระบบสะสมแต้มหรือภารกิจลุ้นรางวัลในร้าน", major: "IGD" },
        { text: "จัดกิจกรรม/โชว์สนุกๆ เรียกคนให้คึกคักทั้งซอย", major: "DEN", support: "DGA" }
      ]
    },
    {
      scene: "ฉาก 2.1 กำแพงความทรงจำที่แตก",
      story: "กำแพงหินกลางเมืองร้าวและขาดสีสัน เราจะซ่อมให้กลับมาสมบูรณ์แบบไหน?",
      options: [
        { text: "วางกริดและสัดส่วนรอยต่อให้เรียบร้อยแม่นยำ", major: "GAD" },
        { text: "วาดลวดลายใหม่ต่อเติมเรื่องราวลงบนรอยร้าว", major: "DGA" },
        { text: "ใส่เอฟเฟกต์แสงทะลุรอยร้าวให้ดูมีพลัง", major: "AFX" },
        { text: "ออกแบบให้ผู้เล่นขยับชิ้นส่วนต่อเข้าด้วยกันเอง", major: "IGD" },
        { text: "ชวนทุกคนมาช่วยกันเติมสีลงบนกำแพงร่วมกัน", major: "DEN", support: "DGA" }
      ]
    },
    {
      scene: "ฉาก 2.2 เพื่อนลืมหน้าตา",
      story: "เพื่อนร่วมทางจำหน้าตัวเองไม่ได้เพราะสีเลือนหาย เราจะช่วยดึงตัวตนเขากลับมาได้ยังไง?",
      options: [
        { text: "สรุปจุดเด่นและคาแรคเตอร์หลักให้เห็นชัดเป็นรูปธรรม", major: "GAD" },
        { text: "สเก็ตช์ภาพใบหน้าและอารมณ์ของเขาขึ้นมาใหม่", major: "DGA" },
        { text: "ทำภาพซ้อนจังหวะและแสงเงาให้เห็นมิติความทรงจำ", major: "AFX" },
        { text: "ให้เขาเลือกไอเทมและตัวเลือกเพื่อประกอบร่างใหม่", major: "IGD" },
        { text: "ชวนเพื่อนๆ มาเล่าเรื่องสนุกๆ ที่เคยทำด้วยกัน", major: "DEN", support: "AFX" }
      ]
    },
    {
      scene: "ฉาก 3.1 ลานกลางเมืองที่มืดสนิท",
      story: "ไฟลานกลางเมืองดับหมดช่วงพลบค่ำ เราจะทำให้พื้นที่นี้กลับมามีชีวิตชีวาได้อย่างไร?",
      options: [
        { text: "จัดโซนและป้ายไฟบอกจุดต่างๆ ให้ชัดเจนไม่สับสน", major: "GAD" },
        { text: "วาดภาพเรืองแสงและคาแรคเตอร์แต่งแต้มรอบลาน", major: "DGA" },
        { text: "ยิงแสงโปรเจกต์เตอร์และเอฟเฟกต์เคลื่อนไหวเต็มพื้นที่", major: "AFX" },
        { text: "สร้างกติกาเล่นเกมกลางลานที่รับส่งกันได้ต่อเนื่อง", major: "IGD" },
        { text: "เปิดเวที/กิจกรรมรวมคนให้สนุกกันเต็มที่", major: "DEN", support: "IGD" }
      ]
    },
    {
      scene: "ฉาก 3.2 วินาทีสุดท้ายก่อนเมืองสว่าง",
      story: "สีสันกำลังจะพุ่งกลับคืนทั้งเมือง เราเลือกใช้พลังแบบไหนปิดจ็อบภารกิจนี้?",
      options: [
        { text: "จัดองค์ประกอบรวมให้คมชัดสมบูรณ์แบบทุกจุด", major: "GAD" },
        { text: "ฝากลายเส้นและภาพเล่าเรื่องที่ติดตาไม่รู้ลืม", major: "DGA" },
        { text: "ระเบิดแสงสีและจังหวะภาพให้ตระการตาสุดๆ", major: "AFX" },
        { text: "ส่งต่อด่านต่อไปให้ทุกคนได้ลองเล่นและพิชิตต่อ", major: "IGD" },
        { text: "ฉลองร่วมกันกับทุกคนให้เสียงหัวเราะดังทั่วเมือง", major: "DEN", support: "IGD" }
      ]
    }
  ];

  const interludeList = [
    {
      msg: "สีเริ่มกลับมาแล้ว แต่ดูเหมือนเราเพิ่งเดินไปได้แป๊บเดียวเองนะ",
      image: "../HOME/มีม2.jpeg",
      fallback: "· · ·",
      btn: "ไปต่อ ไม่รอแล้ว"
    },
    {
      msg: "แจ้งเตือน: ห้ามเดาสุ่ม เพราะสีของเมืองขึ้นอยู่กับใจเราล้วนๆ",
      image: "../HOME/มีม4.jpeg",
      fallback: "· · ·",
      btn: "โอเค เลือกจากใจ"
    },
    {
      msg: "มีประกายไฟลอยมาถามว่า \"ข้อเมื่อกี้ใช่คำตอบแรกที่แวบมาไหม?\"",
      image: "../HOME/มีม3.jpeg",
      fallback: "· · ·",
      btn: "ใช่เลย ไปต่อ"
    }
  ];

  const outcomeByMajor = {
    DGA: {
      code: "DGA · Digital Arts",
      title: "ภูตสายจินตนาการและลายเส้น",
      image: "../HOME/DGA.png",
      accent: "#48E5C2",
      desc: "วิ่งสำรวจโลกด้วยหนวดรับสัมผัสและจินตนาการสดใหม่ ถ่ายทอดอารมณ์และเรื่องราวผ่านลายเส้นและตัวละคร",
      keywords: ["ลายเส้นมีชีวิต", "เล่าเรื่องด้วยภาพ", "จินตนาการสดใหม่"],
      careers: "Character Designer, Illustrator, Concept Artist, Comic & Webtoon Creator"
    },
    GAD: {
      code: "GAD · Graphic & Digital Design",
      title: "ภูตสายโครงสร้างและจุดเด่น",
      image: "../HOME/GAD.png",
      accent: "#FF6B9D",
      desc: "ใช้ตะเกียงและมุมมองคมๆ ส่องให้เห็นระเบียบและเอกลักษณ์ จัดวางภาพและสื่อสารให้คนเข้าใจได้ทันที",
      keywords: ["โครงสร้างคม", "เอกลักษณ์ชัด", "สื่อสารตรงจุด"],
      careers: "Graphic Designer, Brand Identity Designer, Art Director, UX/UI Designer"
    },
    IGD: {
      code: "IGD · Interactive & Game Design",
      title: "ภูตสายกลไกและการผจญภัย",
      image: "../HOME/GAME.png",
      accent: "#FFC857",
      desc: "สวมหมวกหัวมังกรออกสำรวจโลก วางกติกา ระบบ และด่านให้ผู้เล่นได้ลองผิดลองถูกและสนุกไปกับโลกที่สร้างขึ้น",
      keywords: ["วางระบบและกติกา", "ออกแบบด่าน", "สร้างประสบการณ์โต้ตอบ"],
      careers: "Game Designer, Level Designer, Game Developer, Interactive Media Creator"
    },
    AFX: {
      code: "AFX · Visual Effects & Motion",
      title: "ภูตสายแสงเงาและการเคลื่อนไหว",
      image: "../HOME/AFX.png",
      accent: "#A882FF",
      desc: "ใช้ปีกแสงและประกายดาวทำให้ภาพมีมิติและขยับได้ สร้างจังหวะ แสงเงา และภาพเหนือจริงที่น่าตื่นตา",
      keywords: ["จังหวะและมิติ", "แสงเงาสมจริง", "ภาพขยับมีชีวิต"],
      careers: "VFX Artist, Motion Graphic Designer, 3D Animator, Compositor"
    }
  };

  const CORE_MAJORS = ["DGA", "GAD", "IGD", "AFX"];

  let stepIndex = 0;
  let scoreMap = { DGA: 0, GAD: 0, IGD: 0, AFX: 0 };
  let answerHistory = [];
  let randomInterludeIndices = [];
  let chosenInterludes = [];
  let shownInterludeCount = 0;
  let userNickname = "";

  function shuffleArr(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function switchScene(id) {
    document.querySelectorAll(".scene-box").forEach(el => {
      el.classList.remove("active");
      el.style.display = "none";
    });
    const target = document.getElementById(id);
    if (target) {
      target.classList.add("active");
      target.style.display = "block";
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderSceneStep() {
    const current = scenes[stepIndex];
    if (!current) {
      switchScene("screen-pass");
      return;
    }

    const headerEl = document.getElementById("scene-header");
    const storyEl = document.getElementById("scene-story");
    const pctEl = document.getElementById("chroma-percent");
    const fillEl = document.getElementById("chroma-fill");

    if (headerEl) headerEl.textContent = current.scene;
    if (storyEl) storyEl.textContent = current.story;

    const pct = Math.round((stepIndex / scenes.length) * 100);
    if (pctEl) pctEl.textContent = `สีสันกลับมา ${pct}%`;
    if (fillEl) fillEl.style.width = `${pct}%`;

    const prevBtn = document.getElementById("btn-prev-question");
    if (prevBtn) prevBtn.disabled = stepIndex === 0;

    const optionContainer = document.getElementById("option-container");
    if (!optionContainer) return;
    optionContainer.innerHTML = "";

    current.options.forEach(opt => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-pill";
      btn.textContent = opt.text;
      btn.onclick = () => {
        const allBtns = optionContainer.querySelectorAll(".option-pill");
        allBtns.forEach(b => (b.style.pointerEvents = "none"));
        btn.classList.add("selected");

        const recorded = [];
        if (CORE_MAJORS.includes(opt.major)) {
          scoreMap[opt.major] += 1;
          recorded.push({ major: opt.major, pts: 1 });
        } else if (opt.support && CORE_MAJORS.includes(opt.support)) {
          scoreMap[opt.support] += 0.75;
          recorded.push({ major: opt.support, pts: 0.75 });
        }
        answerHistory[stepIndex] = recorded;

        setTimeout(() => {
          stepIndex++;
          handleNextStep();
        }, 340);
      };
      optionContainer.appendChild(btn);
    });
  }

  function handleNextStep() {
    if (stepIndex >= scenes.length) {
      const pctEl = document.getElementById("chroma-percent");
      const fillEl = document.getElementById("chroma-fill");
      if (pctEl) pctEl.textContent = "สีสันกลับมา 100%";
      if (fillEl) fillEl.style.width = "100%";
      switchScene("screen-pass");
      return;
    }

    const shouldShowInterlude =
      shownInterludeCount < 2 &&
      randomInterludeIndices.includes(stepIndex) &&
      chosenInterludes[shownInterludeCount];

    if (shouldShowInterlude) {
      const item = chosenInterludes[shownInterludeCount];
      shownInterludeCount++;
      renderInterludeScreen(item);
    } else {
      renderSceneStep();
    }
  }

  function renderInterludeScreen(item) {
    const msgEl = document.getElementById("interlude-msg");
    if (msgEl) msgEl.textContent = item.msg;

    const pct = Math.round((stepIndex / scenes.length) * 100);
    const fillEl = document.getElementById("interlude-chroma-fill");
    if (fillEl) fillEl.style.width = `${pct}%`;

    const visualBox = document.getElementById("interlude-visual");
    if (visualBox) {
      if (item.image) {
        visualBox.innerHTML = `<img src="${item.image}" alt="Interlude" class="freeform-img" onerror="this.style.display='none'; this.parentElement.innerHTML='<span class=interlude-placeholder-text>${item.fallback}</span>'" />`;
      } else {
        visualBox.innerHTML = `<span class="interlude-placeholder-text">${item.fallback}</span>`;
      }
    }

    const box = document.getElementById("interlude-actions");
    if (box) {
      box.innerHTML = "";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "action-btn";
      btn.textContent = item.btn;
      btn.onclick = () => {
        renderSceneStep();
        switchScene("screen-quiz");
      };
      box.appendChild(btn);
    }

    switchScene("screen-interlude");
  }

  function computeFinalOutcome() {
    let bestMajor = CORE_MAJORS[0];
    let bestScore = -1;

    CORE_MAJORS.forEach(major => {
      const s = scoreMap[major] || 0;
      if (s > bestScore) {
        bestScore = s;
        bestMajor = major;
      }
    });

    return outcomeByMajor[bestMajor] || outcomeByMajor.DGA;
  }

  function showResultScreen() {
    document.body.classList.remove("mode-twilight");
    document.body.classList.add("mode-dawn");

    const res = computeFinalOutcome();
    if (res.accent) {
      document.documentElement.style.setProperty("--theme-accent", res.accent);
    }

    const nickTag = document.getElementById("result-nickname-tag");
    if (nickTag) {
      nickTag.textContent = userNickname ? `CHROMA RESULT · ${userNickname}` : "CHROMA RESULT";
    }

    const visualBox = document.getElementById("result-visual");
    if (visualBox) {
      if (res.image) {
        visualBox.innerHTML = `<img src="${res.image}" alt="${res.title}" class="freeform-img" />`;
      } else {
        visualBox.innerHTML = "";
      }
    }

    const titleEl = document.getElementById("result-title");
    const codeEl = document.getElementById("result-code");
    const descEl = document.getElementById("result-desc");
    const careersEl = document.getElementById("result-careers");

    if (titleEl) titleEl.textContent = res.title;
    if (codeEl) codeEl.textContent = res.code;
    if (descEl) descEl.textContent = res.desc;
    if (careersEl) careersEl.textContent = res.careers || "";

    const kwBox = document.getElementById("result-keywords");
    if (kwBox) {
      kwBox.innerHTML = "";
      (res.keywords || []).forEach(k => {
        const span = document.createElement("span");
        span.textContent = k;
        kwBox.appendChild(span);
      });
    }

    switchScene("screen-result");
  }

  document.getElementById("btn-start")?.addEventListener("click", () => {
    document.body.classList.remove("mode-dawn");
    document.body.classList.add("mode-twilight");

    scoreMap = { DGA: 0, GAD: 0, IGD: 0, AFX: 0 };
    answerHistory = [];
    stepIndex = 0;
    shownInterludeCount = 0;

    const firstHalf = shuffleArr([1, 2])[0];
    const secondHalf = shuffleArr([3, 4])[0];
    randomInterludeIndices = [firstHalf, secondHalf];
    chosenInterludes = shuffleArr(interludeList).slice(0, 2);

    renderSceneStep();
    switchScene("screen-quiz");
  });

  document.getElementById("btn-prev-question")?.addEventListener("click", () => {
    if (stepIndex <= 0) return;

    stepIndex -= 1;
    const prevRecords = answerHistory[stepIndex] || [];
    prevRecords.forEach(item => {
      if (scoreMap[item.major] !== undefined) {
        scoreMap[item.major] = Math.max(0, scoreMap[item.major] - item.pts);
      }
    });
    answerHistory[stepIndex] = [];

    renderSceneStep();
    switchScene("screen-quiz");
  });

  const priorityCheckboxes = document.querySelectorAll('input[name="priority"]');
  priorityCheckboxes.forEach(cb => {
    cb.addEventListener("change", () => {
      const checkedCount = document.querySelectorAll('input[name="priority"]:checked').length;
      priorityCheckboxes.forEach(box => {
        const pill = box.closest(".check-pill");
        if (!box.checked && checkedCount >= 2) {
          box.disabled = true;
          if (pill) pill.classList.add("disabled-limit");
        } else {
          box.disabled = false;
          if (pill) pill.classList.remove("disabled-limit");
        }
      });
    });
  });

  document.getElementById("pass-form")?.addEventListener("submit", e => {
    e.preventDefault();
    userNickname = document.getElementById("input-nickname")?.value.trim() || "";
    showResultScreen();
  });

  document.getElementById("btn-skip-pass")?.addEventListener("click", () => {
    userNickname = "";
    showResultScreen();
  });

  document.getElementById("btn-replay")?.addEventListener("click", () => {
    document.body.classList.remove("mode-twilight");
    document.body.classList.add("mode-dawn");
    document.documentElement.style.setProperty("--theme-accent", "#7B61FF");
    switchScene("screen-cover");
  });
});