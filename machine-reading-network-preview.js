(() => {
  const records = window.MACHINE_READING_NETWORK || [];
  const field = document.querySelector("[data-network-field]");
  const stage = document.querySelector("[data-network-stage]");
  const nodesLayer = document.querySelector("[data-network-nodes]");
  const canvas = document.querySelector(".bureau-lines");
  const drawer = document.querySelector("[data-network-record]");
  const guide = document.querySelector("[data-guide]");
  if (!records.length || !field || !stage || !nodesLayer || !canvas || !drawer) return;

  const WIDTH = 2400;
  const HEIGHT = 1500;
  const ctx = canvas.getContext("2d");
  const byId = new Map(records.map((record) => [record.id, record]));
  const elements = new Map();
  const reviewed = records.filter((record) => record.reviewed);
  const state = {
    mode: "visual",
    scale: .5,
    x: 0,
    y: 0,
    selected: null,
    relations: [],
    evidence: "object",
    trail: [],
    dragging: false,
    px: 0,
    py: 0
  };

  const modeCopy = {
    visual: {
      kicker: "PROVISIONAL MACHINE RELATION / VISUAL FORM",
      title: "Choose one record.\nFollow what it connects to.",
      note: "The whole collection remains present. Selecting one scan reveals its three nearest visual neighbours in run 02.",
      key: "Measured visual proximity",
      keyNote: "A line proposes formal resemblance; it does not establish historical relation.",
      relationHeading: "RELATIONS / VISUAL FORM"
    },
    text: {
      kicker: "PROVISIONAL MACHINE RELATION / SHARED TEXT",
      title: "The image recedes.\nFragments begin to connect.",
      note: "Relations are proposed through shared years, places, units and OCR fragments. Misread text may also produce a connection.",
      key: "Shared machine-readable fragment",
      keyNote: "The relation may preserve, distort or reconstruct what the paper contains.",
      relationHeading: "RELATIONS / SHARED TEXT"
    },
    discrepancy: {
      kicker: "COMPARATIVE REVIEW / 20 BOUNDED RECORDS",
      title: "Some failures recur.\nFollow the discrepancy.",
      note: "Only the first twenty object-level comparisons remain active. Relations connect similar patterns of omission, alteration or flattening.",
      key: "Shared review pattern",
      keyNote: "20 reviewed records · 165 awaiting object-level comparison.",
      relationHeading: "RELATIONS / READING DISCREPANCY"
    }
  };

  const dom = {
    fieldKicker: document.querySelector("[data-field-kicker]"),
    fieldTitle: document.querySelector("[data-field-title]"),
    fieldNote: document.querySelector("[data-field-note]"),
    keyTitle: document.querySelector("[data-key-title]"),
    keyNote: document.querySelector("[data-key-note]"),
    id: document.querySelector("[data-record-id]"),
    recordState: document.querySelector("[data-record-state]"),
    image: document.querySelector("[data-record-image]"),
    page: document.querySelector("[data-record-page]"),
    cluster: document.querySelector("[data-record-cluster]"),
    relationHeading: document.querySelector("[data-relation-heading]"),
    assessment: document.querySelector("[data-record-assessment]"),
    relationExplanation: document.querySelector("[data-relation-explanation]"),
    connectionList: document.querySelector("[data-connection-list]"),
    visible: document.querySelector("[data-record-visible]"),
    confidence: document.querySelector("[data-record-confidence]"),
    clusterValue: document.querySelector("[data-record-cluster-value]"),
    machine: document.querySelector("[data-record-machine]"),
    preserved: document.querySelector("[data-record-preserved]"),
    altered: document.querySelector("[data-record-altered]"),
    omitted: document.querySelector("[data-record-omitted]"),
    reconstructed: document.querySelector("[data-record-reconstructed]"),
    next: document.querySelector("[data-record-next]"),
    trailItems: document.querySelector("[data-trail-items]"),
    trailClear: document.querySelector("[data-trail-clear]")
  };

  const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
  const escapeHtml = (value = "") => String(value).replace(/[&<>'"]/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#039;", '"': "&quot;"
  })[character]);

  const clusterCentres = {
    1: [550, 470],
    2: [1190, 330],
    3: [1855, 495],
    4: [790, 1060],
    5: [1590, 1055]
  };

  const grouped = new Map();
  records.forEach((record) => {
    if (!grouped.has(record.cluster)) grouped.set(record.cluster, []);
    grouped.get(record.cluster).push(record);
  });

  grouped.forEach((group, cluster) => {
    const [cx, cy] = clusterCentres[cluster] || [WIDTH / 2, HEIGHT / 2];
    group.sort((left, right) => left.id.localeCompare(right.id));
    group.forEach((record, index) => {
      const angle = index * 2.399963 + cluster * .47;
      const radius = 25 + Math.sqrt(index) * 62;
      record.size = 49 + ((Number(record.id.slice(2)) * 13) % 20);
      record.x = cx + Math.cos(angle) * radius - record.size / 2;
      record.y = cy + Math.sin(angle) * radius * .78 - record.size / 2;
    });
  });

  for (let iteration = 0; iteration < 55; iteration += 1) {
    for (let a = 0; a < records.length; a += 1) {
      for (let b = a + 1; b < records.length; b += 1) {
        const left = records[a];
        const right = records[b];
        let dx = right.x - left.x;
        let dy = right.y - left.y;
        const distance = Math.max(.01, Math.hypot(dx, dy));
        const minimum = (left.size + right.size) * .55 + 12;
        if (distance >= minimum) continue;
        const force = (minimum - distance) * .18;
        dx /= distance;
        dy /= distance;
        left.x -= dx * force;
        left.y -= dy * force;
        right.x += dx * force;
        right.y += dy * force;
      }
      records[a].x = clamp(records[a].x, 70, WIDTH - 120);
      records[a].y = clamp(records[a].y, 70, HEIGHT - 120);
    }
  }

  const structuredTextTokens = (record) => {
    const tokens = [];
    (record.years || []).forEach((value) => tokens.push(`year:${value}`));
    (record.measurements || []).forEach((value) => tokens.push(`unit:${value}`));
    (record.places || []).forEach((value) => tokens.push(`place:${value}`));
    return tokens;
  };

  const bigrams = (value = "") => {
    const clean = value.replace(/[^\u3400-\u9fffA-Za-z0-9]/g, "");
    const output = new Set();
    for (let index = 0; index < clean.length - 1; index += 1) output.add(clean.slice(index, index + 2));
    return output;
  };

  const bigramFrequency = new Map();
  records.forEach((record) => {
    record.structuredTokens = structuredTextTokens(record);
    record.bigramTokens = bigrams(record.ocr);
    record.bigramTokens.forEach((token) => bigramFrequency.set(token, (bigramFrequency.get(token) || 0) + 1));
  });

  const rareBigrams = (record) => [...record.bigramTokens].filter((token) => (bigramFrequency.get(token) || 0) <= 18);

  const discrepancyTags = (record) => {
    const text = `${record.assessment} ${record.omitted} ${record.altered}`.toLowerCase();
    const tags = [];
    if (/flatten|merge|segmentation|hierarchy|direction|sequence|form logic/.test(text)) tags.push("form logic flattened");
    if (/omission|omit|incomplete|lost|thin|blankness/.test(text)) tags.push("material or contextual omission");
    if (/error|transcription|character|ocr/.test(text)) tags.push("transcription error");
    if (/semantic|ontology|classification|function/.test(text)) tags.push("semantic classification gap");
    if (/accurate|positive control|strong transcription|correct/.test(text)) tags.push("strong textual preservation");
    if (/visual|formal|cluster/.test(text)) tags.push("visual and semantic divergence");
    return [...new Set(tags)];
  };
  reviewed.forEach((record) => { record.discrepancyTags = discrepancyTags(record); });

  const visualRelations = (record) => record.neighbours.slice(0, 3).map((item, index) => ({
    record: byId.get(item.id),
    strength: Math.max(.18, 1 - item.distance / 12),
    reason: index === 0 ? `nearest measured neighbour · d ${item.distance.toFixed(2)}` : `visual neighbour ${index + 1} · d ${item.distance.toFixed(2)}`
  })).filter((item) => item.record);

  const textRelations = (record) => {
    const leftStructured = new Set(record.structuredTokens);
    const leftBigrams = new Set(rareBigrams(record));
    const ranked = records.filter((candidate) => candidate.id !== record.id).map((candidate) => {
      const sharedStructured = candidate.structuredTokens.filter((token) => leftStructured.has(token));
      const sharedBigrams = rareBigrams(candidate).filter((token) => leftBigrams.has(token));
      const score = sharedStructured.length * 14 + Math.min(8, sharedBigrams.length) * 1.4;
      const primary = sharedStructured[0]?.replace(/^year:/, "year ").replace(/^unit:/, "unit ").replace(/^place:/, "place ");
      const fragment = sharedBigrams.slice(0, 2).join(" / ");
      return {
        record: candidate,
        score,
        strength: Math.min(1, .25 + score / 30),
        reason: primary ? `shared ${primary}` : fragment ? `shared OCR fragment · ${fragment}` : "no reliable shared fragment"
      };
    }).filter((item) => item.score > 0).sort((a, b) => b.score - a.score || a.record.id.localeCompare(b.record.id));
    return ranked.slice(0, 3);
  };

  const discrepancyRelations = (record) => {
    if (!record.reviewed) return [];
    const leftTags = new Set(record.discrepancyTags || []);
    return reviewed.filter((candidate) => candidate.id !== record.id).map((candidate) => {
      const shared = (candidate.discrepancyTags || []).filter((tag) => leftTags.has(tag));
      return {
        record: candidate,
        score: shared.length,
        strength: Math.min(1, .35 + shared.length * .25),
        reason: shared[0] ? `shared review pattern · ${shared[0]}` : "different review pattern"
      };
    }).filter((item) => item.score > 0).sort((a, b) => b.score - a.score || a.record.id.localeCompare(b.record.id)).slice(0, 3);
  };

  const getRelations = (record) => {
    if (state.mode === "text") return textRelations(record);
    if (state.mode === "discrepancy") return discrepancyRelations(record);
    return visualRelations(record);
  };

  records.forEach((record) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `bureau-node${record.reviewed ? " is-reviewed" : ""}`;
    button.dataset.id = record.id;
    button.style.left = `${record.x}px`;
    button.style.top = `${record.y}px`;
    button.style.setProperty("--node-size", `${record.size}px`);
    button.setAttribute("aria-label", `${record.id}, collected source scan`);
    button.innerHTML = `<span class="bureau-node-image"><img src="${escapeHtml(record.image)}" alt="" loading="lazy" decoding="async"></span><span class="bureau-node-meta">${escapeHtml(record.id.replace("-", "–"))}</span>`;
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      selectRecord(record, true);
    });
    nodesLayer.append(button);
    elements.set(record.id, button);
  });

  const setEvidence = (name) => {
    state.evidence = name;
    document.querySelectorAll("[data-evidence-tab]").forEach((button) => button.classList.toggle("is-active", button.dataset.evidenceTab === name));
    document.querySelectorAll("[data-evidence-panel]").forEach((panel) => {
      const active = panel.dataset.evidencePanel === name;
      panel.hidden = !active;
      panel.classList.toggle("is-active", active);
    });
  };

  const renderConnections = () => {
    const words = modeCopy[state.mode];
    dom.relationHeading.textContent = words.relationHeading;
    dom.assessment.textContent = state.relations.length ? `${state.relations.length} local connection${state.relations.length === 1 ? "" : "s"}` : "No relation in this lens";
    dom.relationExplanation.textContent = state.mode === "visual"
      ? "These links are generated from measured image features in run 02. Follow a neighbour to continue the path."
      : state.mode === "text"
        ? "Shared machine-readable fragments create this local path. A connection can also be produced by the same OCR error."
        : "These links join recurring patterns found during the first twenty human–machine comparisons.";
    dom.connectionList.innerHTML = "";
    if (!state.relations.length) {
      dom.connectionList.innerHTML = `<p class="bureau-empty-relation">No verified local relation is available under this lens.</p>`;
      return;
    }
    state.relations.forEach((relation) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "bureau-connection";
      button.innerHTML = `<img src="${escapeHtml(relation.record.image)}" alt=""><span>${escapeHtml(relation.record.id.replace("-", "–"))}<small>${escapeHtml(relation.reason)}</small></span><b>follow →</b>`;
      button.addEventListener("click", () => selectRecord(relation.record, true));
      dom.connectionList.append(button);
    });
  };

  const renderRecord = () => {
    const record = state.selected;
    if (!record) return;
    dom.id.textContent = `${record.id.replace("-", "–")} / SOURCE SCAN`;
    dom.recordState.textContent = record.reviewed ? "Review 01" : "Awaiting comparison";
    dom.image.src = record.image;
    dom.image.alt = `${record.id}, selected source scan`;
    dom.page.textContent = `SOURCE PAGE ${String(record.sourcePage).padStart(2, "0")}`;
    dom.cluster.textContent = `VISUAL GROUP ${String(record.cluster).padStart(2, "0")}`;
    dom.visible.textContent = record.visible || "Object-level visual review pending.";
    dom.confidence.textContent = record.confidence.toFixed(3);
    dom.clusterValue.textContent = String(record.cluster).padStart(2, "0");
    dom.machine.textContent = record.ocr || "No text detected in run 02.";
    dom.preserved.textContent = record.preserved || "Comparison pending.";
    dom.altered.textContent = record.altered || "Comparison pending.";
    dom.omitted.textContent = record.omitted || "Comparison pending.";
    dom.reconstructed.textContent = record.reconstructed || "Comparison pending.";
    dom.next.textContent = record.nextAction || "Carry out object-level comparison before interpretation.";
    const differenceButton = document.querySelector('[data-evidence-tab="difference"]');
    differenceButton.disabled = !record.reviewed;
    differenceButton.title = record.reviewed ? "" : "Available after comparative review";
    if (!record.reviewed && state.evidence === "difference") setEvidence("object");
    else setEvidence(state.evidence);
    renderConnections();
  };

  const renderTrail = () => {
    dom.trailItems.innerHTML = "";
    if (!state.trail.length) {
      dom.trailItems.innerHTML = "<em>No record selected</em>";
      dom.trailClear.hidden = true;
      return;
    }
    state.trail.forEach((id) => {
      const link = document.createElement("a");
      link.href = `#${id.toLowerCase()}`;
      link.textContent = id.replace("-", "–");
      link.addEventListener("click", (event) => {
        event.preventDefault();
        selectRecord(byId.get(id), false);
      });
      dom.trailItems.append(link);
    });
    dom.trailClear.hidden = false;
  };

  const selectRecord = (record, addToTrail) => {
    if (!record || (state.mode === "discrepancy" && !record.reviewed)) return;
    state.selected = record;
    state.relations = getRelations(record);
    state.evidence = "object";
    if (addToTrail && state.trail[state.trail.length - 1] !== record.id) {
      state.trail.push(record.id);
      state.trail = state.trail.slice(-7);
    }
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    render();
  };

  const closeRecord = () => {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
  };

  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!state.selected || !state.relations.length) return;
    const source = state.selected;
    const colours = { visual: "62,96,118", text: "141,57,47", discrepancy: "141,57,47" };
    state.relations.forEach((relation, index) => {
      const target = relation.record;
      const sx = source.x + source.size / 2;
      const sy = source.y + source.size / 2;
      const tx = target.x + target.size / 2;
      const ty = target.y + target.size / 2;
      const dx = tx - sx;
      const dy = ty - sy;
      const bend = (index - 1) * 42;
      const mx = (sx + tx) / 2 - dy * .07 + bend;
      const my = (sy + ty) / 2 + dx * .07 - bend * .35;
      ctx.save();
      ctx.strokeStyle = `rgba(${colours[state.mode]},${.46 + relation.strength * .4})`;
      ctx.lineWidth = 1.2 + relation.strength * 1.1;
      if (index > 0) ctx.setLineDash([7, 8]);
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.quadraticCurveTo(mx, my, tx, ty);
      ctx.stroke();
      ctx.fillStyle = `rgba(${colours[state.mode]},.9)`;
      ctx.beginPath();
      ctx.arc(tx, ty, 3.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  };

  const render = () => {
    const neighbourIds = new Set(state.relations.map((relation) => relation.record.id));
    elements.forEach((element, id) => {
      const record = byId.get(id);
      const selected = state.selected?.id === id;
      const neighbour = neighbourIds.has(id);
      const distant = Boolean(state.selected && !selected && !neighbour);
      element.classList.toggle("is-selected", selected);
      element.classList.toggle("is-neighbour", neighbour);
      element.classList.toggle("is-distant", distant);
      element.setAttribute("aria-pressed", selected ? "true" : "false");
      element.tabIndex = state.mode === "discrepancy" && !record.reviewed ? -1 : 0;
      element.style.setProperty("--relation-color", state.mode === "visual" ? "var(--brs-blue)" : "var(--brs-red)");
    });
    renderRecord();
    renderTrail();
    draw();
  };

  const setMode = (mode) => {
    state.mode = mode;
    document.body.dataset.mode = mode;
    document.querySelectorAll("[data-mode-button]").forEach((button) => button.classList.toggle("is-active", button.dataset.modeButton === mode));
    const words = modeCopy[mode];
    dom.fieldKicker.textContent = words.kicker;
    dom.fieldTitle.innerHTML = escapeHtml(words.title).replace("\n", "<br>");
    dom.fieldNote.textContent = words.note;
    dom.keyTitle.textContent = words.key;
    dom.keyNote.textContent = words.keyNote;
    if (state.selected && mode === "discrepancy" && !state.selected.reviewed) {
      state.selected = null;
      state.relations = [];
      closeRecord();
    } else if (state.selected) {
      state.relations = getRelations(state.selected);
    }
    render();
  };

  const updateZoomBand = () => { document.body.dataset.zoomBand = state.scale > .69 ? "near" : "far"; };
  const applyTransform = () => {
    stage.style.transform = `translate(${state.x}px, ${state.y}px) scale(${state.scale})`;
    updateZoomBand();
  };
  const fit = () => {
    const scaleX = field.clientWidth / WIDTH;
    const scaleY = field.clientHeight / HEIGHT;
    state.scale = Math.min(scaleX, scaleY) * .94;
    state.x = (field.clientWidth - WIDTH * state.scale) / 2;
    state.y = (field.clientHeight - HEIGHT * state.scale) / 2;
    applyTransform();
  };
  const fill = () => {
    const scaleX = field.clientWidth / WIDTH;
    const scaleY = field.clientHeight / HEIGHT;
    state.scale = Math.min(1, Math.max(scaleX, scaleY) * .82);
    state.x = (field.clientWidth - WIDTH * state.scale) / 2;
    state.y = (field.clientHeight - HEIGHT * state.scale) / 2;
    applyTransform();
  };

  document.querySelectorAll("[data-mode-button]").forEach((button) => button.addEventListener("click", () => setMode(button.dataset.modeButton)));
  document.querySelectorAll("[data-evidence-tab]").forEach((button) => button.addEventListener("click", () => { if (!button.disabled) setEvidence(button.dataset.evidenceTab); }));
  document.querySelector("[data-record-close]")?.addEventListener("click", closeRecord);
  document.querySelector("[data-zoom-in]")?.addEventListener("click", () => { state.scale = Math.min(1.35, state.scale * 1.16); applyTransform(); });
  document.querySelector("[data-zoom-out]")?.addEventListener("click", () => { state.scale = Math.max(.24, state.scale / 1.16); applyTransform(); });
  document.querySelector("[data-fit]")?.addEventListener("click", fit);
  dom.trailClear?.addEventListener("click", () => { state.trail = []; renderTrail(); });

  const closeGuide = () => guide?.classList.add("is-closed");
  const openGuide = () => guide?.classList.remove("is-closed");
  document.querySelector("[data-help-open]")?.addEventListener("click", openGuide);
  document.querySelectorAll("[data-help-close]").forEach((button) => button.addEventListener("click", closeGuide));

  field.addEventListener("pointerdown", (event) => {
    if (event.target.closest(".bureau-node") || event.target.closest(".bureau-map-tools") || event.target.closest(".bureau-trail")) return;
    state.dragging = true;
    state.px = event.clientX;
    state.py = event.clientY;
    field.classList.add("is-dragging");
    field.setPointerCapture(event.pointerId);
  });
  field.addEventListener("pointermove", (event) => {
    if (!state.dragging) return;
    state.x += event.clientX - state.px;
    state.y += event.clientY - state.py;
    state.px = event.clientX;
    state.py = event.clientY;
    applyTransform();
  });
  const stopDrag = (event) => {
    state.dragging = false;
    field.classList.remove("is-dragging");
    if (field.hasPointerCapture(event.pointerId)) field.releasePointerCapture(event.pointerId);
  };
  field.addEventListener("pointerup", stopDrag);
  field.addEventListener("pointercancel", stopDrag);
  field.addEventListener("wheel", (event) => {
    event.preventDefault();
    const oldScale = state.scale;
    state.scale = clamp(state.scale * (event.deltaY > 0 ? .91 : 1.1), .24, 1.35);
    const rect = field.getBoundingClientRect();
    const localX = event.clientX - rect.left;
    const localY = event.clientY - rect.top;
    state.x = localX - ((localX - state.x) / oldScale) * state.scale;
    state.y = localY - ((localY - state.y) / oldScale) * state.scale;
    applyTransform();
  }, { passive: false });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (guide && !guide.classList.contains("is-closed")) closeGuide();
    else closeRecord();
  });

  window.addEventListener("resize", fill);
  fill();
  setMode("visual");
})();
