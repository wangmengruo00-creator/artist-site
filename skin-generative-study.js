(() => {
  const root = document.querySelector("[data-generative-study]");
  if (!root) return;

  const SAMPLES = {
    G01: {
      input: "../assets/skin-of-writing/11_generative-study/G01_input.jpg",
      poster: "../assets/skin-of-writing/11_generative-study/G01_poster.jpg",
      video: "../assets/skin-of-writing/11_generative-study/G01_Trace.mp4",
      strip: "../assets/skin-of-writing/11_generative-study/V1_strip.jpg",
      en: {
        inputAlt: "Finished monochrome blue calligraphy trace A1 on paper.",
        stripAlt: "Recorded frames from Phase 2B trial A1 (1.MOV), rotated 90 degrees relative to square input.",
        stripCap: "Recorded frames (1.MOV · 39.60 s · approx. 2 s sampling; overhead camera rotated 90° relative to cropped trace).",
        title: "Feeling the Brush",
        finding: "The system invents a flat side-view brush over a top-down sheet—spatially impossible, yet its bending bristles still evoke tactile movement.",
        condition: "Natural completion (A1) · 1.MOV (39.60 s)",
        summary: "No post-completion return (Preserved) · Procedural side-view brush added (Reconstructed) · Human hand absent (Omitted)",
        coding: [
          ["Preserved", "No post-completion re-entry after the outer curve finishes (matches A1)."],
          ["Reconstructed", "Synthesizes a flat 2D side-view brush (black ferrule) sweeping over sampled paper."],
          ["Omitted", "Human hand, grip posture, and brush-lift dynamics are absent."],
          ["Indeterminate", "Outer right curve is drawn upward (5.96–6.99 s) and bottom dot last (7.28–7.73 s); exact sub-order is unconfirmed in 2 s strips."]
        ],
        reflection: "The brush itself felt synthetic—placed flat against a top-down page—yet watching its bristles bend still gave me a vivid sensation of brushwork.",
        tech: "Technical note: Trace.mm computes brush orientation and bristle spread within the 2D image plane rather than simulating physical grip or individual hairs."
      },
      zh: {
        inputAlt: "纸面蓝色单遍书写终态 A1。",
        stripAlt: "Phase 2B 试验 A1（1.MOV）真实录像抽帧条，俯拍方向与方形裁切图相差 90 度。",
        stripCap: "真实录像抽帧（1.MOV · 总长 39.60 秒 · 约每 2 秒抽帧；原始俯拍与方形图呈 90° 旋转）。",
        title: "质感与错位 / Feeling the Brush",
        finding: "系统在俯视纸面上叠出了一支平置侧视的毛笔——空间视角并不成立，但笔锋的弯曲运动依然带来了触觉般的笔触感。",
        condition: "自然完成（A1）· 1.MOV（39.60 秒）",
        summary: "未见完成后返回（保留）· 新构二维侧视毛笔（重构）· 真实握笔手部缺失（遗漏）",
        coding: [
          ["保留 Preserved", "完成后未见再次进入回描，与 A1 一致。"],
          ["新构 Reconstructed", "程序凭空生成了一支黑箍二维侧视毛笔与采样纸面遮罩。"],
          ["遗漏 Omitted", "真实手部握姿、提按与纸外运笔过程完全缺失。"],
          ["无法判断 Indeterminate", "动画中右弧上行（5.96–6.99 秒）、底点最后（7.28–7.73 秒），2 秒抽帧无法逐笔确证先后。"]
        ],
        reflection: "那支笔平插在俯视纸面上，空间上很不自然，也很像数码贴图；但在它笔毛弯曲摆动的时候，我还是真实感受到了笔触。",
        tech: "技术说明：Trace.mm 仅在二维画面内计算笔杆方向与笔锋宽度，并未模拟实际握笔手部或单根笔毛受力。"
      }
    },
    G02: {
      input: "../assets/skin-of-writing/11_generative-study/G02_input.jpg",
      poster: "../assets/skin-of-writing/11_generative-study/G02_poster.jpg",
      video: "../assets/skin-of-writing/11_generative-study/G02_Trace.mp4",
      strip: "../assets/skin-of-writing/11_generative-study/V2_strip.jpg",
      en: {
        inputAlt: "Finished monochrome blue retraced calligraphy trace B1 on paper.",
        stripAlt: "Recorded frames from Phase 2B trial B1 (2.MOV) showing re-entry for monochrome retracing.",
        stripCap: "Recorded frames (2.MOV · 56.40 s · approx. 2 s sampling; frame 6 captures monochrome re-entry at ~40–50 s).",
        title: "Writing in Reverse",
        finding: "With monochrome ink, the system treats a retraced mark as a single pass, misses the second entry, and draws the outer curve downward—opposite to G01—yet arrives at the same surface.",
        condition: "Monochrome retracing (B1) · 2.MOV (56.40 s)",
        summary: "Outer curve downward 7.18–7.95 s (Altered vs. G01 upward) · Monochrome re-entry at ~40–50 s missed (Omitted)",
        coding: [
          ["Omitted", "Misses the pause/brush switch after ~32–34 s and the monochrome blue retrace at ~40–50 s."],
          ["Altered", "Draws the outer right curve downward (7.18–7.95 s), opposite to G01 (5.96–6.99 s upward), and moves the bottom dot earlier (3.52–4.01 s)."],
          ["Reconstructed", "Synthesizes a different 2D brush (gold-banded ferrule) and reveals original pixels beneath sampled paper."]
        ],
        reflection: "Its stroke order and light–heavy transitions ran counter to how I write, even reversing a stroke’s direction—yet the finished mark still looked unmistakably like mine.",
        tech: "Technical note: Trace.swift infers 8 continuous strokes from width and contour cues and reveals source pixels beneath sampled paper, so a monochrome second pass cannot be separated."
      },
      zh: {
        inputAlt: "同色回描后的终态 B1。",
        stripAlt: "Phase 2B 试验 B1（2.MOV）真实录像抽帧条，末帧可见约 40–50 秒同色回描再次进入。",
        stripCap: "真实录像抽帧（2.MOV · 总长 56.40 秒 · 约每 2 秒抽帧；第 6 格记录约 40–50 秒同色回描）。",
        title: "反向与隐匿 / Writing in Reverse",
        finding: "由于墨色相同，系统把同色回描当成单遍书写，完全漏掉了约 40–50 秒的再次进入，外弧也按与 G01 相反的方向往下画——但最终画面仍和原图几乎一致。",
        condition: "同色回描（B1）· 2.MOV（56.40 秒）",
        summary: "外弧下行 7.18–7.95 秒（改变，与 G01 上行相反）· 约 40–50 秒同色回描未被识别（遗漏）",
        coding: [
          ["遗漏 Omitted", "完全漏掉约 32–34 秒停顿换笔及约 40–50 秒同色回描外弧的第二次进入。"],
          ["改变 Altered", "外侧右弧改为自上而下（7.18–7.95 秒，与 G01 上行相反），底点提前至第 4 笔（3.52–4.01 秒）。"],
          ["新构 Reconstructed", "再次生成外观不同的金属宽箍二维毛笔，并通过采样纸面遮罩显现原图像素。"]
        ],
        reflection: "它的笔顺和轻重起伏并不按书法习惯来，甚至把笔画方向反过来画，可最后留在纸上的视觉效果却依然像我写的。",
        tech: "技术说明：Trace.swift 依据轮廓与宽窄推断 8 笔连续路径，并用采样纸面遮罩后显现原图像素，无法分离同色二次回描。"
      }
    },
    G03: {
      input: "../assets/skin-of-writing/11_generative-study/G03_input.jpg",
      poster: "../assets/skin-of-writing/11_generative-study/G03_poster.jpg",
      video: "../assets/skin-of-writing/11_generative-study/G03_Trace.mp4",
      strip: "../assets/skin-of-writing/11_generative-study/V3_strip.jpg",
      en: {
        inputAlt: "Finished color-coded retraced calligraphy trace C1 with blue and brown ink.",
        stripAlt: "Recorded frames from Phase 2B trial C1 (3.MOV) showing blue first pass and brown retracing.",
        stripCap: "Recorded frames (3.MOV · 58.17 s · approx. 2 s sampling; blue first pass completes ~32–34 s, brown return ~40–50 s).",
        title: "A Different Past",
        finding: "Thin blue rims beside brown pigment prompt the system to paint local blue under-strokes before brown, yet it compresses a paused return into one continuous sequence.",
        condition: "Color-coded retracing (C1) · 3.MOV (58.17 s)",
        summary: "Blue-then-brown layer order (Preserved) · Local blue patch 4.78–5.19 s & continuous brown 5.83–7.54 s replace full first pass + pause (Altered)",
        coding: [
          ["Preserved", "Color contrast triggers explicit blue-before-brown layering along the outer right curve."],
          ["Altered", "Draws only localized blue fragments beneath brown (4.78–5.19 s) and sweeps brown (5.83–7.54 s) without a full blue first pass or ~4–8 s pause."],
          ["Reconstructed", "Synthesizes a wide-bristle procedural brush and curved wet-edge reveal shader."]
        ],
        reflection: "My first reaction was: it managed to write it. My second was: the way it arrived there felt completely unfamiliar to how I actually worked.",
        tech: "Technical note: paint.cpp detects thin blue rims along the brown contour and schedules localized blue under-strokes (4.78–5.19 s) before sweeping brown (5.83–7.54 s), collapsing the pause."
      },
      zh: {
        inputAlt: "蓝底与棕色回描并存的终态 C1。",
        stripAlt: "Phase 2B 试验 C1（3.MOV）真实录像抽帧条，记录蓝色首遍与棕色回描。",
        stripCap: "真实录像抽帧（3.MOV · 总长 58.17 秒 · 约每 2 秒抽帧；约 32–34 秒写完蓝底，40–50 秒棕色回描）。",
        title: "分色与改写 / A Different Past",
        finding: "褐色边缘露出的蓝色细边让系统在褐色下方局部先画了蓝底，但真实过程中“完整写完第一遍—停顿换笔—再次返回”的时间结构被压缩成了一次连续绘制。",
        condition: "对比色回笔（C1）· 3.MOV（58.17 秒）",
        summary: "局部先蓝后棕层次（保留）· 完整蓝遍与停顿换笔结构被改写（改变）",
        coding: [
          ["保留 Preserved", "颜色反差促使程序沿右弧安排先蓝后棕的先后层次。"],
          ["改变 Altered", "仅在 4.78–5.19 秒局部补画蓝色底迹，随即在 5.83–7.54 秒连续扫出棕色，未还原完整蓝遍与约 4–8 秒停顿换笔。"],
          ["新构 Reconstructed", "新构宽锋毛笔与湿润边缘像素显现着色器。"]
        ],
        reflection: "看到结果时，我的第一反应是“它写出来了”；紧接着第二个反应是，即使最终视觉效果一致，它走出来的过程却完全陌生。",
        tech: "技术说明：paint.cpp 识别出褐色边缘的蓝色残留，在 4.78–5.19 秒安排局部蓝底，随后在 5.83–7.54 秒直接扫出棕色，跳过了真实过程中的停顿换笔。"
      }
    }
  };

  let activeId = "G01";
  const tabs = [...root.querySelectorAll("[data-gen-tab]")];
  const imgEl = root.querySelector("[data-gen-input]");
  const videoEl = root.querySelector("[data-gen-video]");
  const playBtn = root.querySelector("[data-gen-play]");
  const replayBtn = root.querySelector("[data-gen-replay]");
  const scrubEl = root.querySelector("[data-gen-scrub]");
  const timeEl = root.querySelector("[data-gen-time]");
  const revealBtn = root.querySelector("[data-gen-reveal-btn]");
  const revealPanel = root.querySelector("[data-gen-reveal-panel]");
  const stripBtn = root.querySelector("[data-gen-strip-btn]");
  const stripImg = root.querySelector("[data-gen-strip-img]");
  const stripCap = root.querySelector("[data-gen-strip-cap]");
  const findingTitle = root.querySelector("[data-gen-finding-title]");
  const findingCopy = root.querySelector("[data-gen-finding-copy]");
  const condEl = root.querySelector("[data-gen-condition]");
  const summaryEl = root.querySelector("[data-gen-summary]");
  const codingList = root.querySelector("[data-gen-coding-list]");
  const reflEl = root.querySelector("[data-gen-reflection]");
  const techEl = root.querySelector("[data-gen-tech]");
  const lightbox = root.querySelector("[data-gen-lightbox]");
  const lightboxImg = root.querySelector("[data-gen-lightbox-img]");
  const lightboxClose = root.querySelector("[data-gen-lightbox-close]");

  const getLang = () => (document.documentElement.lang === "zh-CN" ? "zh" : "en");

  const fmt = (sec) => {
    const s = Math.max(0, Math.floor(sec || 0));
    const mm = String(Math.floor(s / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  };

  const syncPlayLabel = () => {
    const isZh = getLang() === "zh";
    playBtn.textContent = videoEl.paused ? (isZh ? "播放" : "Play") : (isZh ? "暂停" : "Pause");
  };

  const syncRevealLabel = (expanded) => {
    const isZh = getLang() === "zh";
    revealBtn.textContent = expanded
      ? (isZh ? "收起真实过程 ↑" : "Hide the recorded process ↑")
      : (isZh ? "揭示真实过程 ↓" : "Reveal the recorded process ↓");
  };

  const renderSample = (id, resetMedia = true) => {
    activeId = id;
    const item = SAMPLES[id];
    const lang = getLang();
    const copy = item[lang];

    tabs.forEach((btn) => {
      const on = btn.dataset.genTab === id;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-selected", String(on));
    });

    imgEl.src = item.input;
    imgEl.alt = copy.inputAlt;
    stripImg.src = item.strip;
    stripImg.alt = copy.stripAlt;
    stripCap.textContent = copy.stripCap;

    findingTitle.textContent = copy.title;
    findingCopy.textContent = copy.finding;
    condEl.textContent = copy.condition;
    summaryEl.textContent = copy.summary;
    reflEl.textContent = copy.reflection;
    techEl.textContent = copy.tech;

    codingList.innerHTML = "";
    copy.coding.forEach(([tag, desc]) => {
      const li = document.createElement("li");
      const span = document.createElement("span");
      span.className = "skin-gen-coding-tag";
      span.textContent = tag;
      const p = document.createElement("span");
      p.textContent = desc;
      li.append(span, p);
      codingList.append(li);
    });

    if (resetMedia) {
      videoEl.pause();
      if (item.poster) {
        videoEl.poster = item.poster;
      }
      if (!videoEl.getAttribute("src") || videoEl.getAttribute("src") !== item.video) {
        videoEl.src = item.video;
        videoEl.load();
      } else {
        videoEl.currentTime = 0;
      }
      scrubEl.value = 0;
      timeEl.textContent = "00:00 / 00:08";
      revealPanel.hidden = true;
      revealBtn.setAttribute("aria-expanded", "false");
    }

    syncPlayLabel();
    syncRevealLabel(!revealPanel.hidden);
  };

  tabs.forEach((btn) => {
    btn.addEventListener("click", () => renderSample(btn.dataset.genTab, true));
  });

  playBtn.addEventListener("click", () => {
    if (videoEl.paused) {
      videoEl.play().catch(() => {});
    } else {
      videoEl.pause();
    }
  });

  replayBtn.addEventListener("click", () => {
    videoEl.currentTime = 0;
    videoEl.play().catch(() => {});
  });

  videoEl.addEventListener("play", syncPlayLabel);
  videoEl.addEventListener("pause", syncPlayLabel);
  videoEl.addEventListener("ended", syncPlayLabel);
  videoEl.addEventListener("timeupdate", () => {
    const dur = videoEl.duration || 8;
    const pct = Math.min(100, Math.max(0, (videoEl.currentTime / dur) * 100));
    scrubEl.value = String(pct);
    timeEl.textContent = `${fmt(videoEl.currentTime)} / ${fmt(dur)}`;
  });

  scrubEl.addEventListener("input", () => {
    const dur = videoEl.duration || 8;
    videoEl.currentTime = (Number(scrubEl.value) / 100) * dur;
  });

  revealBtn.addEventListener("click", () => {
    const next = revealPanel.hidden;
    revealPanel.hidden = !next;
    revealBtn.setAttribute("aria-expanded", String(next));
    syncRevealLabel(next);
  });

  stripBtn.addEventListener("click", () => {
    lightboxImg.src = stripImg.src;
    lightboxImg.alt = stripImg.alt;
    lightbox.showModal();
  });

  lightboxClose.addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.close();
  });

  const langObserver = new MutationObserver(() => renderSample(activeId, false));
  langObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  renderSample("G01", true);
})();
