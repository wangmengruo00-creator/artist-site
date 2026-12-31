(() => {
  const isZh = () => (document.documentElement.lang || "").toLowerCase().startsWith("zh");
  const isProjectSubdir = window.location.pathname.includes("/projects/");
  const assetPrefix = isProjectSubdir ? "../" : "";

  /* ---------------------------------------------------------
   * 1. Gallery Lightbox Module (click-to-zoom on artwork plates)
   * --------------------------------------------------------- */
  function initLightbox() {
    if (
      document.body.classList.contains("landing-page") ||
      document.body.classList.contains("works-index-page") ||
      document.querySelector(".order-sketchbook-lightbox")
    ) {
      return;
    }

    const candidates = Array.from(document.querySelectorAll("main img")).filter((img) => {
      if (img.dataset.noLightbox !== undefined) return false;
      if (img.closest("a[href]")) return false;
      if (img.closest(".qr-modal")) return false;
      if (img.width && img.width < 120 && img.naturalWidth && img.naturalWidth < 160) return false;
      return Boolean(img.getAttribute("src"));
    });

    if (!candidates.length) return;

    const modal = document.createElement("div");
    modal.className = "site-lightbox";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-hidden", "true");
    modal.innerHTML = `
      <div class="site-lightbox-bar">
        <span class="site-lightbox-counter"></span>
        <button type="button" class="site-lightbox-close" aria-label="Close">ESC / CLOSE</button>
      </div>
      <div class="site-lightbox-stage">
        <button type="button" class="site-lightbox-nav site-lightbox-prev" aria-label="Previous image">←</button>
        <figure class="site-lightbox-figure">
          <img class="site-lightbox-img" alt="">
          <figcaption class="site-lightbox-caption"></figcaption>
        </figure>
        <button type="button" class="site-lightbox-nav site-lightbox-next" aria-label="Next image">→</button>
      </div>
    `;
    document.body.appendChild(modal);

    const imgEl = modal.querySelector(".site-lightbox-img");
    const capEl = modal.querySelector(".site-lightbox-caption");
    const counterEl = modal.querySelector(".site-lightbox-counter");
    const closeBtn = modal.querySelector(".site-lightbox-close");
    const prevBtn = modal.querySelector(".site-lightbox-prev");
    const nextBtn = modal.querySelector(".site-lightbox-next");

    let currentIndex = 0;

    function getCaption(img) {
      const fig = img.closest("figure");
      if (fig) {
        const fc = fig.querySelector("figcaption");
        if (fc && fc.textContent.trim()) return fc.textContent.trim();
      }
      return img.getAttribute("alt") || "";
    }

    function render(index) {
      currentIndex = (index + candidates.length) % candidates.length;
      const target = candidates[currentIndex];
      imgEl.src = target.currentSrc || target.src;
      imgEl.alt = target.alt || "";
      capEl.textContent = getCaption(target);
      counterEl.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(candidates.length).padStart(2, "0")}`;
      closeBtn.textContent = isZh() ? "ESC / 关闭" : "ESC / CLOSE";
    }

    function open(index) {
      render(index);
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.documentElement.style.overflow = "hidden";
      closeBtn.focus();
    }

    function close() {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.documentElement.style.overflow = "";
    }

    candidates.forEach((img, idx) => {
      img.classList.add("lightbox-zoomable");
      img.addEventListener("click", () => open(idx));
    });

    closeBtn.addEventListener("click", close);
    prevBtn.addEventListener("click", () => render(currentIndex - 1));
    nextBtn.addEventListener("click", () => render(currentIndex + 1));
    modal.addEventListener("click", (e) => {
      if (e.target === modal || e.target.classList.contains("site-lightbox-stage")) close();
    });

    document.addEventListener("keydown", (e) => {
      if (!modal.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") render(currentIndex - 1);
      else if (e.key === "ArrowRight") render(currentIndex + 1);
    });
  }

  /* ---------------------------------------------------------
   * 2. Back-to-Top Floating Module
   * --------------------------------------------------------- */
  function initBackToTop() {
    if (document.body.classList.contains("landing-page")) return;
    if (document.querySelector(".field-world")) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "site-back-top";
    btn.setAttribute("aria-label", "Back to top");
    const updateLabel = () => {
      btn.textContent = isZh() ? "↑ 顶部" : "↑ TOP";
    };
    updateLabel();
    document.body.appendChild(btn);

    const toggle = () => {
      btn.classList.toggle("is-visible", window.scrollY > 680);
    };
    window.addEventListener("scroll", toggle, { passive: true });
    toggle();

    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    new MutationObserver(updateLabel).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"],
    });
  }

  /* ---------------------------------------------------------
   * 3. Copy Email Utility Module
   * --------------------------------------------------------- */
  function initCopyEmail() {
    document.querySelectorAll("[data-copy-email]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const email = btn.getAttribute("data-copy-email") || "wangmengruo00@gmail.com";
        const orig = btn.textContent;
        try {
          await navigator.clipboard.writeText(email);
        } catch (_) {
          const ta = document.createElement("textarea");
          ta.value = email;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          ta.remove();
        }
        btn.textContent = isZh() ? "已复制 ✓" : "Copied ✓";
        btn.classList.add("is-copied");
        setTimeout(() => {
          btn.textContent = orig;
          btn.classList.remove("is-copied");
        }, 1800);
      });
    });
  }

  /* ---------------------------------------------------------
   * 4. Portfolio QR Card Modal Module
   * --------------------------------------------------------- */
  function initQrModal() {
    const triggers = document.querySelectorAll("[data-open-qr]");
    if (!triggers.length) return;

    const modal = document.createElement("div");
    modal.className = "site-qr-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-hidden", "true");
    modal.innerHTML = `
      <div class="site-qr-card">
        <div class="site-qr-header">
          <span class="site-qr-kicker">PORTFOLIO QR</span>
          <button type="button" class="site-qr-close" aria-label="Close">✕</button>
        </div>
        <div class="site-qr-frame">
          <img src="${assetPrefix}assets/mengruo-wang-qr.svg" alt="QR code for https://mengruo.wang" data-no-lightbox>
        </div>
        <div class="site-qr-meta">
          <strong>Mengruo Wang</strong>
          <span>https://mengruo.wang</span>
        </div>
        <a class="site-qr-download" href="${assetPrefix}assets/mengruo-wang-qr-paper.png" download="mengruo-wang-qr.png">Download PNG</a>
      </div>
    `;
    document.body.appendChild(modal);

    const closeBtn = modal.querySelector(".site-qr-close");
    const dlLink = modal.querySelector(".site-qr-download");

    function open() {
      dlLink.textContent = isZh() ? "下载二维码 PNG" : "Download PNG";
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.documentElement.style.overflow = "hidden";
      closeBtn.focus();
    }

    function close() {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.documentElement.style.overflow = "";
    }

    triggers.forEach((btn) => btn.addEventListener("click", open));
    closeBtn.addEventListener("click", close);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) close();
    });
  }

  /* ---------------------------------------------------------
   * 5. Interactive Studio Table Mode (Works: GRID / TABLE)
   * --------------------------------------------------------- */
  function initStudioTable() {
    const group = document.querySelector(".current-practice-group");
    if (!group) return;
    const modeBtns = group.querySelectorAll("[data-works-mode]");
    const gridList = group.querySelector(".work-group-items");
    const tableStage = group.querySelector(".works-table-stage");
    const surface = group.querySelector(".works-table-surface");
    const resetBtn = group.querySelector(".works-table-reset");
    if (!modeBtns.length || !gridList || !tableStage || !surface) return;

    let topZ = 10;
    let built = false;

    function getSourceItems() {
      return Array.from(gridList.querySelectorAll(".current-work-row")).map((row, idx) => {
        const img = row.querySelector("img");
        const title = row.querySelector("h3");
        const year = row.querySelector(".work-index");
        const meta = row.querySelector(".work-meta-line");
        return {
          idx,
          href: row.getAttribute("href"),
          src: img ? img.getAttribute("src") : "",
          alt: img ? img.getAttribute("alt") || "" : "",
          title: title ? title.textContent.trim() : "",
          year: year ? year.textContent.trim() : "",
          meta: meta ? meta.textContent.trim() : "",
        };
      });
    }

    function layoutCards() {
      const items = getSourceItems();
      const w = surface.clientWidth || 1000;
      const isCompact = w < 720;
      const cardW = isCompact ? Math.min(248, w - 36) : 296;
      const presets = isCompact
        ? [
            { x: 16, y: 18, rot: -1.8 },
            { x: Math.max(24, w - cardW - 18), y: 112, rot: 1.6 },
            { x: 20, y: 218, rot: -1.2 },
            { x: Math.max(24, w - cardW - 16), y: 312, rot: 2.0 },
          ]
        : [
            { x: Math.round(w * 0.04), y: 36, rot: -2.4 },
            { x: Math.round(w * 0.34), y: 74, rot: 1.8 },
            { x: Math.round(w * 0.65), y: 30, rot: -1.6 },
            { x: Math.round(w * 0.22), y: 248, rot: 2.2 },
          ];

      surface.innerHTML = "";
      topZ = 10;

      items.forEach((item, i) => {
        const p = presets[i % presets.length];
        const card = document.createElement("article");
        card.className = "studio-table-card";
        card.style.width = `${cardW}px`;
        card.style.left = `${Math.max(8, Math.min(w - cardW - 8, p.x))}px`;
        card.style.top = `${p.y}px`;
        card.style.transform = `rotate(${p.rot}deg)`;
        card.style.zIndex = String(i + 1);
        card.innerHTML = `
          <div class="studio-card-frame">
            <img src="${item.src}" alt="${item.alt}" draggable="false" data-no-lightbox>
          </div>
          <div class="studio-card-body">
            <div class="studio-card-top">
              <strong>${item.title}</strong>
              <span>${item.year}</span>
            </div>
            <div class="studio-card-bottom">
              <span class="studio-card-meta">${item.meta}</span>
              <a class="studio-card-open" href="${item.href}">${isZh() ? "打开 ↗" : "Open ↗"}</a>
            </div>
          </div>
        `;

        let dragging = false;
        let moved = false;
        let startX = 0;
        let startY = 0;
        let origX = 0;
        let origY = 0;

        card.addEventListener("pointerdown", (e) => {
          if (e.target.closest("a")) return;
          dragging = true;
          moved = false;
          card.classList.add("is-dragging");
          card.style.zIndex = String(++topZ);
          card.setPointerCapture(e.pointerId);
          startX = e.clientX;
          startY = e.clientY;
          origX = parseFloat(card.style.left) || 0;
          origY = parseFloat(card.style.top) || 0;
        });

        card.addEventListener("pointermove", (e) => {
          if (!dragging) return;
          const dx = e.clientX - startX;
          const dy = e.clientY - startY;
          if (Math.abs(dx) > 3 || Math.abs(dy) > 3) moved = true;
          const maxX = Math.max(0, surface.clientWidth - card.offsetWidth);
          const maxY = Math.max(0, surface.clientHeight - card.offsetHeight);
          card.style.left = `${Math.max(0, Math.min(maxX, origX + dx))}px`;
          card.style.top = `${Math.max(0, Math.min(maxY, origY + dy))}px`;
        });

        card.addEventListener("pointerup", () => {
          dragging = false;
          card.classList.remove("is-dragging");
        });

        card.addEventListener("dblclick", (e) => {
          if (!moved && !e.target.closest("a")) {
            window.location.href = item.href;
          }
        });

        surface.appendChild(card);
      });
      built = true;
    }

    function setMode(mode) {
      const isTable = mode === "table";
      gridList.hidden = isTable;
      tableStage.hidden = !isTable;
      modeBtns.forEach((btn) => {
        const active = btn.dataset.worksMode === mode;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
      if (isTable) {
        requestAnimationFrame(() => layoutCards());
      }
    }

    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => setMode(btn.dataset.worksMode));
    });
    if (resetBtn) {
      resetBtn.addEventListener("click", () => layoutCards());
    }

    // Keep card labels synced when language switches while in table mode
    new MutationObserver(() => {
      if (built && !tableStage.hidden) layoutCards();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  }

  /* ---------------------------------------------------------
   * 6. Floating Editorial Plate + Magnetic Cursor (Research)
   * --------------------------------------------------------- */
  function initKineticResearchIndex() {
    const list = document.querySelector("[data-kinetic-index]");
    if (!list) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const plate = document.createElement("div");
    plate.className = "kinetic-float-plate";
    plate.setAttribute("aria-hidden", "true");
    plate.innerHTML = `<img alt="" data-no-lightbox>`;
    document.body.appendChild(plate);

    const cursor = document.createElement("div");
    cursor.className = "kinetic-mag-cursor";
    cursor.setAttribute("aria-hidden", "true");
    cursor.textContent = "VIEW ↗";
    document.body.appendChild(cursor);

    const plateImg = plate.querySelector("img");
    let active = false;
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let plateX = 0;
    let plateY = 0;
    let tilt = -2;
    let rafId = null;

    function tick() {
      curX += (targetX - curX) * 0.22;
      curY += (targetY - curY) * 0.22;
      plateX += (targetX - plateX) * 0.12;
      plateY += (targetY - plateY) * 0.12;

      cursor.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%)`;
      const clampedX = Math.min(window.innerWidth - 290, Math.max(24, plateX + 36));
      const clampedY = Math.min(window.innerHeight - 210, Math.max(24, plateY - 96));
      plate.style.transform = `translate3d(${clampedX}px, ${clampedY}px, 0) rotate(${tilt}deg)`;

      if (active) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    function show(e, row) {
      const src = row.getAttribute("data-preview-src");
      if (src) plateImg.src = src;
      tilt = parseFloat(row.getAttribute("data-preview-tilt") || "-2");
      cursor.textContent = isZh() ? "查看 ↗" : "VIEW ↗";
      targetX = e.clientX;
      targetY = e.clientY;
      if (!active) {
        curX = targetX;
        curY = targetY;
        plateX = targetX;
        plateY = targetY;
        active = true;
        plate.classList.add("is-visible");
        cursor.classList.add("is-visible");
        list.classList.add("is-kinetic-active");
        if (!rafId) rafId = requestAnimationFrame(tick);
      }
    }

    function hide() {
      active = false;
      plate.classList.remove("is-visible");
      cursor.classList.remove("is-visible");
      list.classList.remove("is-kinetic-active");
    }

    list.querySelectorAll(".research-index-row").forEach((row) => {
      row.addEventListener("pointerenter", (e) => show(e, row));
      row.addEventListener("pointermove", (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
      });
    });
    list.addEventListener("pointerleave", hide);
    window.addEventListener("scroll", hide, { passive: true });
  }

  /* ---------------------------------------------------------
   * 7. SURFACE / STRUCTURE Architectural X-Ray Mode
   * --------------------------------------------------------- */
  function initStructureMode() {
    const nav = document.querySelector(".site-header .nav, .landing-header .landing-nav");
    if (!nav) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "structure-toggle-btn";
    btn.setAttribute("aria-pressed", "false");
    btn.setAttribute("data-structure-toggle", "");

    const updateBtnLabel = () => {
      const on = document.documentElement.classList.contains("is-structure-mode");
      btn.setAttribute("aria-pressed", String(on));
      btn.innerHTML = `<span class="structure-dot" aria-hidden="true"></span><span>${isZh() ? "结构" : "Structure"}</span>`;
    };

    nav.appendChild(btn);

    // 12-column architectural grid overlay
    const gridOverlay = document.createElement("div");
    gridOverlay.className = "structure-grid-overlay";
    gridOverlay.setAttribute("aria-hidden", "true");
    gridOverlay.innerHTML = `<div class="structure-grid-inner">${"<span></span>".repeat(12)}</div>`;
    document.body.appendChild(gridOverlay);

    // Bottom architectural telemetry bar
    const hud = document.createElement("div");
    hud.className = "structure-hud";
    hud.setAttribute("aria-hidden", "true");
    document.body.appendChild(hud);

    let lastX = 0;
    let lastY = 0;

    function updateHud() {
      if (!document.documentElement.classList.contains("is-structure-mode")) return;
      const path = window.location.pathname.replace(/^\/+/, "") || "index.html";
      const modeText = isZh() ? "模式: 结构显影" : "MODE: STRUCTURE";
      const gridText = isZh() ? "12栏瑞士网格" : "12-COL SWISS GRID";
      hud.textContent = `${modeText}  ·  ${window.innerWidth}×${window.innerHeight}  ·  ${gridText}  ·  X:${String(lastX).padStart(4, "0")} Y:${String(lastY).padStart(4, "0")}  ·  ${path.toUpperCase()}`;
    }

    function annotateSpecs() {
      document.querySelectorAll("main img").forEach((img, i) => {
        const host = img.closest(".work-thumb-frame, figure, .studio-card-frame");
        if (!host || host.dataset.structSpec) return;
        const setSpec = () => {
          const nw = img.naturalWidth || img.width || 0;
          const nh = img.naturalHeight || img.height || 0;
          const label = nw && nh ? `PLATE ${String(i + 1).padStart(2, "0")} · ${nw}×${nh}PX` : `PLATE ${String(i + 1).padStart(2, "0")}`;
          host.dataset.structSpec = label;
        };
        if (img.complete) setSpec();
        else img.addEventListener("load", setSpec, { once: true });
      });

      document.querySelectorAll(".research-index-row").forEach((row, i) => {
        if (!row.dataset.structSpec) {
          const href = (row.getAttribute("href") || "").split("/").pop();
          row.dataset.structSpec = `STRAND 0${i + 1} · REF → ${href.toUpperCase()}`;
        }
      });

      document.querySelectorAll("main > section, .research-editorial > section, .about-page > section").forEach((sec, i) => {
        if (!sec.dataset.structSec) {
          const id = sec.getAttribute("aria-labelledby") || sec.className.split(" ")[0] || `sec-${i + 1}`;
          sec.dataset.structSec = `MODULE ${String(i + 1).padStart(2, "0")} · ${id.toUpperCase()}`;
        }
      });
    }

    function setStructure(on) {
      document.documentElement.classList.toggle("is-structure-mode", on);
      try {
        sessionStorage.setItem("mw-structure-mode", on ? "1" : "0");
      } catch (_) {}
      if (on) {
        annotateSpecs();
        updateHud();
      }
      updateBtnLabel();
    }

    btn.addEventListener("click", () => {
      setStructure(!document.documentElement.classList.contains("is-structure-mode"));
    });

    window.addEventListener(
      "pointermove",
      (e) => {
        lastX = Math.round(e.clientX);
        lastY = Math.round(e.clientY);
        updateHud();
      },
      { passive: true }
    );
    window.addEventListener("resize", updateHud, { passive: true });

    // Restore state if user enabled it on another page
    try {
      if (sessionStorage.getItem("mw-structure-mode") === "1") {
        setStructure(true);
      } else {
        updateBtnLabel();
      }
    } catch (_) {
      updateBtnLabel();
    }

    new MutationObserver(() => {
      updateBtnLabel();
      updateHud();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  }

  /* ---------------------------------------------------------
   * 8. 1.5px Binding Thread Reading Progress (Site Header)
   * --------------------------------------------------------- */
  function initBindingThread() {
    const header = document.querySelector(".site-header");
    if (!header) return;

    const thread = document.createElement("div");
    thread.className = "site-binding-thread";
    thread.setAttribute("aria-hidden", "true");
    header.appendChild(thread);

    function update() {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      thread.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();
  }

  /* ---------------------------------------------------------
   * 9. Subtle Tactile Soundscape Module (Web Audio, OFF by default)
   * --------------------------------------------------------- */
  let audioCtx = null;
  let soundEnabled = false;

  function ensureAudio() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playSound(kind) {
    if (!soundEnabled) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (kind === "paper") {
      const duration = 0.042;
      const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * duration), ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        const env = Math.sin((i / data.length) * Math.PI);
        data[i] = (Math.random() * 2 - 1) * env * 0.12;
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 1800;
      filter.Q.value = 0.9;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.28, now);
      src.connect(filter).connect(gain).connect(ctx.destination);
      src.start(now);
      return;
    }

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    if (kind === "tick") {
      osc.frequency.setValueAtTime(980, now);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.016);
      gain.gain.setValueAtTime(0.028, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.018);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.02);
    } else {
      osc.frequency.setValueAtTime(640, now);
      osc.frequency.exponentialRampToValueAtTime(420, now + 0.024);
      gain.gain.setValueAtTime(0.036, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.026);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.028);
    }
  }

  function initTactileSound() {
    const nav = document.querySelector(".site-header .nav, .landing-header .landing-nav");
    if (!nav) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "sound-toggle-btn";
    btn.setAttribute("aria-pressed", "false");

    const updateLabel = () => {
      btn.setAttribute("aria-pressed", String(soundEnabled));
      btn.classList.toggle("is-on", soundEnabled);
      btn.innerHTML = `<span class="structure-dot" aria-hidden="true"></span><span>${isZh() ? "声音" : "Sound"}</span>`;
    };

    try {
      soundEnabled = sessionStorage.getItem("mw-sound-mode") === "1";
    } catch (_) {
      soundEnabled = false;
    }
    updateLabel();
    nav.appendChild(btn);

    btn.addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      try {
        sessionStorage.setItem("mw-sound-mode", soundEnabled ? "1" : "0");
      } catch (_) {}
      updateLabel();
      if (soundEnabled) {
        ensureAudio();
        playSound("click");
      }
    });

    // Bind subtle tactile cues across existing interactive modules
    document.addEventListener("pointerdown", (e) => {
      if (!soundEnabled) return;
      if (e.target.closest(".studio-table-card")) playSound("paper");
      else if (e.target.closest(".works-mode-btn, .structure-toggle-btn, .site-lightbox-nav, .site-lightbox-close, .lightbox-zoomable")) {
        playSound("click");
      }
    });

    document.querySelectorAll(".research-index-row").forEach((row) => {
      row.addEventListener("pointerenter", () => playSound("tick"));
    });

    new MutationObserver(updateLabel).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"],
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initLightbox();
    initCopyEmail();
    initQrModal();
    initStudioTable();
    initKineticResearchIndex();
    initStructureMode();
    initBindingThread();
    initTactileSound();
  });
})();
