(() => {
  const root = document.querySelector("[data-generative-study]");
  if (!root) return;

  const SAMPLES = {
    G01: {
      input: "../assets/skin-of-writing/11_generative-study/G01_input.jpg",
      poster: "../assets/skin-of-writing/11_generative-study/G01_poster.jpg",
      video: "../assets/skin-of-writing/11_generative-study/G01_Trace.mp4",
      frames: [
        "../assets/skin-of-writing/11_generative-study/V1_f1.jpg",
        "../assets/skin-of-writing/11_generative-study/V1_f2.jpg",
        "../assets/skin-of-writing/11_generative-study/V1_f3.jpg",
        "../assets/skin-of-writing/11_generative-study/V1_f4.jpg"
      ],
      en: {
        inputAlt: "Monochrome blue calligraphy mark on off-white paper.",
        frameAltPrefix: "Recorded frame from 1.MOV in chronological order",
        stripCap: "Recorded frames (1.MOV · 39.60 s · manual sampling; overhead camera rotated 90° relative to cropped trace).",
        condition: "A1 (1.MOV · 39.60 s · first pass completes ~32–34 s)",
        summary: "No post-completion return; 2D brush width & lift simulated",
        coding: [
          ["Perception", "Artist notes the 2D side-view brush looks like a flat cutout over top-down paper, yet bristle motion still conveys stroke feel."],
          ["Mechanism", "Trace.mm simulates brush width and lift in 2D image space rather than physical grip."],
          ["Sequence", "No post-completion return after the outer curve finishes (matches A1, 1.MOV, 39.60 s; first pass completes ~32–34 s)."],
          ["Unconfirmed", "Animation draws the outer right curve upward and bottom dot last; exact stroke sub-order is unconfirmed in ~2 s strips."]
        ],
        reflection: "The brush looked like a flat cutout. Then I noticed the bristles moving. Somehow I could feel the stroke."
      },
      zh: {
        inputAlt: "米白色纸面上的蓝色毛笔墨迹。",
        frameAltPrefix: "1.MOV 真实录像抽帧（按时间顺序）",
        stripCap: "真实录像抽帧（1.MOV · 总长 39.60 秒 · 人工抽帧；俯拍原始方向，与裁切后字迹呈 90° 旋转）。",
        condition: "A1（1.MOV · 总长 39.60 秒 · 第一遍约 32–34 秒完成）",
        summary: "未见完成后再次返回；程序模拟了笔锋宽度与提离",
        coding: [
          ["创作者感知", "作者感到二维侧视毛笔像平贴在俯视纸面上，但笔锋摆动仍带来触觉般的笔触感。"],
          ["程序机制", "Trace.mm 在二维画面内模拟笔锋宽度与提离，而非真实握笔。"],
          ["完成顺序", "外弧完成后未见再次返回（与 A1 一致，1.MOV，总长 39.60 秒，第一遍约 32–34 秒完成）。"],
          ["待确认", "动画中右弧上行、底点最后；~2 秒抽帧无法逐笔确证先后。"]
        ],
        reflection: "那支笔像一张平贴上去的图。可我看到笔毛在动的时候，居然能感觉到笔触。"
      }
    },
    G02: {
      input: "../assets/skin-of-writing/11_generative-study/G02_input.jpg",
      poster: "../assets/skin-of-writing/11_generative-study/G02_poster.jpg",
      video: "../assets/skin-of-writing/11_generative-study/G02_Trace.mp4",
      frames: [
        "../assets/skin-of-writing/11_generative-study/V2_f1.jpg",
        "../assets/skin-of-writing/11_generative-study/V2_f2.jpg",
        "../assets/skin-of-writing/11_generative-study/V2_f3.jpg",
        "../assets/skin-of-writing/11_generative-study/V2_f4.jpg",
        "../assets/skin-of-writing/11_generative-study/V2_f5.jpg",
        "../assets/skin-of-writing/11_generative-study/V2_f6.jpg"
      ],
      en: {
        inputAlt: "Monochrome blue calligraphy mark on off-white paper.",
        frameAltPrefix: "Recorded frame from 2.MOV in chronological order",
        stripCap: "Recorded frames (2.MOV · 56.40 s · manual sampling; overhead camera rotated 90° relative to cropped trace; final frame captures second-pass re-entry at ~40–50 s).",
        condition: "B1 (2.MOV · 56.40 s · first pass ~32–34 s · second pass ~40–50 s)",
        summary: "Second pass (~40–50 s) not shown; outer curve downward (cross-sample difference vs. G01)",
        coding: [
          ["Omitted vs. B1", "Animation does not show B1’s pause/brush switch after ~32–34 s or its second-pass retrace (~40–50 s in 2.MOV)."],
          ["Cross-sample comparison", "Outer right curve is drawn downward (opposite to G01’s upward stroke); noted as a cross-sample comparison rather than an error relative to B1."],
          ["Surface result", "Despite reversed stroke direction and pressure shifts, the final revealed pixels closely match the input."]
        ],
        reflection: "Some strokes went the opposite way from standard Chinese character stroke order. Even the changes in pressure felt reversed. Yet the marks still looked like mine."
      },
      zh: {
        inputAlt: "米白色纸面上的蓝色毛笔墨迹。",
        frameAltPrefix: "2.MOV 真实录像抽帧（按时间顺序）",
        stripCap: "真实录像抽帧（2.MOV · 总长 56.40 秒 · 人工抽帧；俯拍原始方向，与裁切后字迹呈 90° 旋转；末帧可见约 40–50 秒再次进入）。",
        condition: "B1（2.MOV · 总长 56.40 秒 · 第一遍约 32–34 秒 · 回描约 40–50 秒）",
        summary: "未显示约 40–50 秒第二次返回；外弧自上而下绘制（相对 G01 的跨样本差异）",
        coding: [
          ["相对 B1 的遗漏", "动画未显示 B1 在约 32–34 秒后的停顿换笔，也未显示约 40–50 秒的第二次返回（2.MOV，总长 56.40 秒）。"],
          ["跨样本比较", "外侧右弧自上而下绘制（与 G01 的上行方向相反）；此项属于跨样本比较，不作为相对 B1 录像的错误编码。"],
          ["终态结果", "尽管笔顺与轻重变化与习惯相反，最终显现的墨迹仍与原图高度接近。"]
        ],
        reflection: "有几笔跟汉字的笔画和书写顺序正好相反，连轻重的变化都像是倒过来了。可写完一看，还是像我的字。"
      }
    },
    G03: {
      input: "../assets/skin-of-writing/11_generative-study/G03_input.jpg",
      poster: "../assets/skin-of-writing/11_generative-study/G03_poster.jpg",
      video: "../assets/skin-of-writing/11_generative-study/G03_Trace.mp4",
      frames: [
        "../assets/skin-of-writing/11_generative-study/V3_f1.jpg",
        "../assets/skin-of-writing/11_generative-study/V3_f2.jpg",
        "../assets/skin-of-writing/11_generative-study/V3_f3.jpg",
        "../assets/skin-of-writing/11_generative-study/V3_f4.jpg",
        "../assets/skin-of-writing/11_generative-study/V3_f5.jpg"
      ],
      en: {
        inputAlt: "Calligraphy mark in blue and brown ink on off-white paper.",
        frameAltPrefix: "Recorded frame from 3.MOV in chronological order",
        stripCap: "Recorded frames (3.MOV · 58.17 s · manual sampling; overhead camera rotated 90° relative to cropped trace; blue first pass ~32–34 s, brown return ~40–50 s).",
        condition: "C1 (3.MOV · 58.17 s · blue first pass ~32–34 s · brown return ~40–50 s)",
        summary: "Inferred order from blue edge; placed partial brown under-trace before blue",
        coding: [
          ["Color inference", "Model inferred stroke order from the blue edge/contour and laid down a partial brown under-trace before covering it with blue."],
          ["Order vs. C1", "In C1 (3.MOV, 58.17 s), the complete blue first pass finishes (~32–34 s) before brown retracing enters (~40–50 s); the animation constructs a different history."],
          ["Limitation", "Final-frame color match does not verify the recorded temporal sequence."]
        ],
        reflection: "My first thought was, it did it.\nThen I thought, that's completely different from how I wrote it."
      },
      zh: {
        inputAlt: "米白色纸面上的蓝、棕双色毛笔墨迹。",
        frameAltPrefix: "3.MOV 真实录像抽帧（按时间顺序）",
        stripCap: "真实录像抽帧（3.MOV · 总长 58.17 秒 · 人工抽帧；俯拍原始方向，与裁切后字迹呈 90° 旋转；蓝色第一遍约 32–34 秒，棕色回描约 40–50 秒）。",
        condition: "C1（3.MOV · 总长 58.17 秒 · 蓝色第一遍约 32–34 秒 · 棕色回描约 40–50 秒）",
        summary: "模型依据蓝边轮廓推测顺序，先铺局部棕色底迹再覆蓝色",
        coding: [
          ["颜色与轮廓推测", "模型依据蓝边轮廓推断顺序，先铺局部棕色底迹再以蓝色覆盖。"],
          ["与 C1 录像对比", "在 C1（3.MOV，总长 58.17 秒）中，完整蓝色第一遍先于约 32–34 秒完成，棕色回描随后在约 40–50 秒进入；动画构造了不同的书写历史。"],
          ["限制说明", "终态颜色与原图吻合，并不代表形成顺序与录像一致。"]
        ],
        reflection: "第一反应是，它写出来了。\n再一想，跟我写的时候完全不一样。"
      }
    }
  };

  const tabs = [...root.querySelectorAll("[data-gen-tab]")];
  const stageEl = root.querySelector(".skin-gen-stage");
  const mobileToggleBtn = root.querySelector("[data-gen-mobile-toggle]");
  const imgEl = root.querySelector("[data-gen-input]");
  const videoEl = root.querySelector("[data-gen-video]");
  const fallbackEl = root.querySelector("[data-gen-fallback]");
  const fallbackLink = root.querySelector("[data-gen-fallback-link]");
  const playBtn = root.querySelector("[data-gen-play]");
  const replayBtn = root.querySelector("[data-gen-replay]");
  const scrubEl = root.querySelector("[data-gen-scrub]");
  const timeEl = root.querySelector("[data-gen-time]");
  const revealBtn = root.querySelector("[data-gen-reveal-btn]");
  const revealPanel = root.querySelector("[data-gen-reveal-panel]");
  const framesGrid = root.querySelector("[data-gen-frames-grid]");
  const stripCap = root.querySelector("[data-gen-strip-cap]");
  const evidenceDetails = root.querySelector("[data-gen-evidence-details]");
  const condEl = root.querySelector("[data-gen-condition]");
  const summaryEl = root.querySelector("[data-gen-summary]");
  const codingList = root.querySelector("[data-gen-coding-list]");
  const reflEl = root.querySelector("[data-gen-reflection]");
  const lightbox = root.querySelector("[data-gen-lightbox]");
  const lightboxImg = root.querySelector("[data-gen-lightbox-img]");
  const lightboxClose = root.querySelector("[data-gen-lightbox-close]");

  let activeId = "G01";
  let mobileView = "animation";
  let lastFocusedFrameBtn = null;

  const getLang = () => (document.documentElement.lang.startsWith("zh") ? "zh" : "en");

  const formatTime = (sec) => {
    const s = Math.max(0, Math.round(sec || 0));
    const mm = String(Math.floor(s / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  };

  const syncPlayLabel = () => {
    const isZh = getLang() === "zh";
    if (videoEl.paused || videoEl.ended) {
      playBtn.textContent = isZh ? "播放" : "Play";
    } else {
      playBtn.textContent = isZh ? "暂停" : "Pause";
    }
  };

  const syncRevealLabel = (expanded) => {
    const isZh = getLang() === "zh";
    revealBtn.textContent = expanded
      ? (isZh ? "收起书写录像抽帧 ↑" : "Hide the recorded frames ↑")
      : (isZh ? "查看书写录像抽帧 ↓" : "Show the recorded frames ↓");
  };

  const syncMobileToggleLabel = () => {
    if (!mobileToggleBtn || !stageEl) return;
    const isZh = getLang() === "zh";
    const showingTrace = mobileView === "trace";
    stageEl.dataset.mobileView = mobileView;
    mobileToggleBtn.setAttribute("aria-pressed", String(showingTrace));
    mobileToggleBtn.textContent = showingTrace
      ? (isZh ? "返回生成动画" : "Back to Animation")
      : (isZh ? "对照原始静态痕迹" : "Compare Original Trace");
  };

  const showFallback = (videoSrc) => {
    if (!fallbackEl || !fallbackLink) return;
    const isZh = getLang() === "zh";
    fallbackEl.querySelector("p").textContent = isZh
      ? "当前浏览器无法直接播放该视频。"
      : "Video playback could not start in this browser.";
    fallbackLink.textContent = isZh ? "直接打开 MP4 视频" : "Open MP4 video directly";
    fallbackLink.href = videoSrc;
    fallbackEl.hidden = false;
  };

  const hideFallback = () => {
    if (fallbackEl) fallbackEl.hidden = true;
  };

  const renderFrames = (item, copy) => {
    framesGrid.innerHTML = "";
    item.frames.forEach((src, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "skin-gen-frame-btn";
      const altText = `${copy.frameAltPrefix} (${index + 1}/${item.frames.length})`;
      btn.setAttribute("aria-label", altText);
      const img = document.createElement("img");
      img.src = src;
      img.alt = altText;
      img.loading = "lazy";
      img.decoding = "async";
      btn.append(img);
      btn.addEventListener("click", () => {
        if (!lightbox || typeof lightbox.showModal !== "function") return;
        lastFocusedFrameBtn = btn;
        lightboxImg.src = src;
        lightboxImg.alt = altText;
        lightbox.showModal();
      });
      framesGrid.append(btn);
    });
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

    renderFrames(item, copy);
    stripCap.textContent = copy.stripCap;

    if (evidenceDetails) {
      const sumEl = evidenceDetails.querySelector("summary");
      const dts = evidenceDetails.querySelectorAll("dt");
      if (sumEl) sumEl.textContent = lang === "zh" ? "差异编码与时序明细" : "Evidence & timing";
      if (dts[0]) dts[0].textContent = lang === "zh" ? "真实条件" : "Condition";
      if (dts[1]) dts[1].textContent = lang === "zh" ? "观察摘要" : "Observation";
    }

    condEl.textContent = copy.condition;
    summaryEl.textContent = copy.summary;
    reflEl.textContent = copy.reflection;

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
      hideFallback();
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
      if (evidenceDetails) evidenceDetails.open = false;
    }

    syncPlayLabel();
    syncRevealLabel(!revealPanel.hidden);
    syncMobileToggleLabel();
  };

  tabs.forEach((btn) => {
    btn.addEventListener("click", () => renderSample(btn.dataset.genTab, true));
  });

  if (mobileToggleBtn) {
    mobileToggleBtn.addEventListener("click", () => {
      if (mobileView === "animation") {
        videoEl.pause();
        mobileView = "trace";
      } else {
        mobileView = "animation";
      }
      syncMobileToggleLabel();
      syncPlayLabel();
    });
  }

  playBtn.addEventListener("click", () => {
    if (videoEl.paused) {
      hideFallback();
      videoEl.play().catch((err) => {
        if (err && err.name !== "AbortError") {
          showFallback(SAMPLES[activeId].video);
        }
      });
    } else {
      videoEl.pause();
    }
  });

  replayBtn.addEventListener("click", () => {
    hideFallback();
    videoEl.currentTime = 0;
    videoEl.play().catch((err) => {
      if (err && err.name !== "AbortError") {
        showFallback(SAMPLES[activeId].video);
      }
    });
  });

  videoEl.addEventListener("error", () => {
    showFallback(SAMPLES[activeId].video);
  });
  videoEl.addEventListener("loadeddata", hideFallback);
  videoEl.addEventListener("play", syncPlayLabel);
  videoEl.addEventListener("pause", syncPlayLabel);
  videoEl.addEventListener("ended", syncPlayLabel);
  videoEl.addEventListener("timeupdate", () => {
    const dur = videoEl.duration || 8;
    const cur = videoEl.currentTime || 0;
    scrubEl.value = String((cur / dur) * 100);
    timeEl.textContent = `${formatTime(cur)} / ${formatTime(dur)}`;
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

  if (lightbox && lightboxClose) {
    const restoreFocus = () => {
      if (lastFocusedFrameBtn && typeof lastFocusedFrameBtn.focus === "function") {
        lastFocusedFrameBtn.focus();
      }
    };
    lightboxClose.addEventListener("click", () => {
      lightbox.close();
      restoreFocus();
    });
    lightbox.addEventListener("cancel", () => {
      restoreFocus();
    });
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) {
        lightbox.close();
        restoreFocus();
      }
    });
  }

  window.addEventListener("skin:languagechange", () => renderSample(activeId, false));
  renderSample("G01", true);
})();
