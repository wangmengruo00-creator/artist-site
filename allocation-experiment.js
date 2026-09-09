(() => {
  const source = (window.INVALIDATED_ARCHIVE_ITEMS || []).filter((item) => item.published && !item.duplicateOf);
  const ticketIds = ["T-001", "T-012", "T-038", "T-072", "T-105", "T-148"];
  const records = ticketIds.map((id) => source.find((item) => item.id === id)).filter(Boolean);
  if (records.length !== ticketIds.length) return;

  const assetRoot = "../assets/invalidated-tickets/";
  const storageKey = "bureau-allocation-prototype-v1";
  const stages = ["residue", "tracing", "translation", "testing", "aftereffect"];
  const eligibilityWindows = [
    { label: "Window A", indices: [0, 1, 2] },
    { label: "Window B", indices: [2, 3, 4] },
    { label: "Window C", indices: [4, 5, 0] }
  ];

  const freshSystem = () => ({
    round: 1,
    capacities: Object.fromEntries(ticketIds.map((id) => [id, 2])),
    history: []
  });

  const loadSystem = () => {
    try {
      const stored = JSON.parse(window.localStorage.getItem(storageKey));
      if (!stored || !stored.capacities || !Array.isArray(stored.history)) return freshSystem();
      return {
        round: Number(stored.round) || 1,
        capacities: Object.fromEntries(ticketIds.map((id) => [id, Math.max(0, Number(stored.capacities[id] ?? 2))])),
        history: stored.history.slice(-12)
      };
    } catch (_) {
      return freshSystem();
    }
  };

  const saveSystem = () => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(system));
    } catch (_) {
      // The experiment still works within the current page when storage is unavailable.
    }
  };

  let system = loadSystem();
  let currentStage = "residue";
  let selectedId = null;
  let chosenId = null;
  const reached = new Set(["residue"]);

  const ticketGrid = document.querySelector("[data-ticket-grid]");
  const testGrid = document.querySelector("[data-test-grid]");
  const selectedImage = document.querySelector("[data-selected-image]");
  const selectedRef = document.querySelector("[data-selected-ref]");
  const residueNote = document.querySelector("[data-residue-note]");
  const testingNote = document.querySelector("[data-testing-note]");
  const participantNumber = document.querySelector("[data-participant-number]");
  const participantSummary = document.querySelector("[data-participant-summary]");
  const windowLabel = document.querySelector("[data-window-label]");
  const choiceCount = document.querySelector("[data-choice-count]");
  const actionSummary = document.querySelector("[data-action-summary]");
  const fieldSummary = document.querySelector("[data-field-summary]");
  const nextSummary = document.querySelector("[data-next-summary]");
  const eventLog = document.querySelector("[data-event-log]");
  const recordParticipant = document.querySelector("[data-record-participant]");
  const recordMaterial = document.querySelector("[data-record-material]");
  const recordEffect = document.querySelector("[data-record-effect]");
  const recordNext = document.querySelector("[data-record-next]");
  const saveTrace = document.querySelector("[data-save-trace]");

  const pad = (value) => String(value).padStart(2, "0");
  const recordById = (id) => records.find((item) => item.id === id);
  const currentWindow = () => eligibilityWindows[(system.round - 1) % eligibilityWindows.length];

  const makeCardMarkup = (item) => `
    <img src="${assetRoot + item.image}" alt="${item.title}">
    <span>${item.id} / Material record</span>
    <strong>${item.title}</strong>
  `;

  const renderResidue = () => {
    ticketGrid.innerHTML = "";
    records.forEach((item) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "allocation-ticket-card";
      button.dataset.id = item.id;
      button.innerHTML = makeCardMarkup(item);
      button.addEventListener("click", () => {
        selectedId = item.id;
        ticketGrid.querySelectorAll(".allocation-ticket-card").forEach((candidate) => {
          candidate.classList.toggle("is-selected", candidate === button);
        });
        residueNote.textContent = `${item.id} selected. The next stage separates direct observation from contextual claims.`;
        document.querySelector('[data-stage="residue"] [data-next="tracing"]').disabled = false;
        selectedImage.src = assetRoot + item.image;
        selectedImage.alt = item.title;
        selectedRef.textContent = `${item.id} / ${item.title} / identification unresolved`;
      });
      ticketGrid.appendChild(button);
    });
  };

  const renderTesting = () => {
    const rule = currentWindow();
    const eligibleIds = new Set(rule.indices.map((index) => records[index].id));
    const available = records.filter((item) => eligibleIds.has(item.id) && system.capacities[item.id] > 0);
    participantNumber.textContent = pad(system.round);
    windowLabel.textContent = rule.label;
    choiceCount.textContent = pad(available.length);
    participantSummary.textContent = `Participant ${pad(system.round)} / eligibility ${rule.label}`;
    testingNote.textContent = available.length
      ? "Select one eligible record. No personal information is used."
      : "No eligible records remain in this window. Reset the system or pass through a completed round.";

    testGrid.innerHTML = "";
    records.forEach((item) => {
      const capacity = system.capacities[item.id];
      const eligible = eligibleIds.has(item.id);
      const button = document.createElement("button");
      button.type = "button";
      button.className = "allocation-test-card";
      button.dataset.id = item.id;
      button.innerHTML = makeCardMarkup(item);
      button.disabled = Boolean(chosenId) || !eligible || capacity <= 0;
      button.dataset.stateLabel = capacity <= 0
        ? "Unavailable / used in earlier rounds"
        : eligible
          ? `Eligible / ${capacity} access unit${capacity === 1 ? "" : "s"} remain`
          : `Outside ${rule.label}`;
      if (capacity <= 0) button.classList.add("is-depleted");
      if (chosenId === item.id) button.classList.add("is-chosen");
      button.addEventListener("click", () => chooseRecord(item.id));
      testGrid.appendChild(button);
    });
  };

  const chooseRecord = (id) => {
    if (chosenId || system.capacities[id] <= 0) return;
    const rule = currentWindow();
    const before = system.capacities[id];
    system.capacities[id] -= 1;
    chosenId = id;
    system.history.push({ round: system.round, window: rule.label, id, before, after: system.capacities[id] });
    system.history = system.history.slice(-12);
    saveSystem();
    testingNote.textContent = `${id} opened. Its availability has changed from ${before} to ${system.capacities[id]}.`;
    document.querySelector('[data-stage="testing"] [data-next="aftereffect"]').disabled = false;
    renderTesting();
    renderAftereffect();
  };

  const renderAftereffect = () => {
    const latest = system.history[system.history.length - 1];
    if (latest) {
      actionSummary.textContent = `Participant ${pad(latest.round)} opened ${latest.id} under ${latest.window}.`;
      fieldSummary.textContent = `${latest.id} changed from ${latest.before} to ${latest.after} remaining access unit${latest.after === 1 ? "" : "s"}.`;
      const nextRound = latest.round + 1;
      const nextWindow = eligibilityWindows[(nextRound - 1) % eligibilityWindows.length];
      nextSummary.textContent = `Participant ${pad(nextRound)} will enter ${nextWindow.label} and inherit the altered field.`;
      recordParticipant.textContent = `${pad(latest.round)} / ${latest.window}`;
      recordMaterial.textContent = latest.id;
      recordEffect.textContent = `${latest.id}: ${latest.before} → ${latest.after} access units`;
      recordNext.textContent = `Participant ${pad(nextRound)} / ${nextWindow.label}`;
      saveTrace.disabled = false;
    }

    eventLog.innerHTML = "";
    if (!system.history.length) {
      eventLog.innerHTML = "<li><span>No events</span><p>The field is in its initial state.</p></li>";
      return;
    }
    [...system.history].reverse().forEach((event) => {
      const item = document.createElement("li");
      item.innerHTML = `<span>Round ${pad(event.round)} / ${event.window}</span><p>${event.id} changed from ${event.before} to ${event.after} remaining access units.</p>`;
      eventLog.appendChild(item);
    });
  };

  const showStage = (name) => {
    currentStage = name;
    reached.add(name);
    document.querySelectorAll("[data-stage]").forEach((section) => {
      const active = section.dataset.stage === name;
      section.hidden = !active;
      section.classList.toggle("is-active", active);
    });
    document.querySelectorAll("[data-stage-nav]").forEach((button) => {
      const allowed = reached.has(button.dataset.stageNav);
      button.disabled = !allowed;
      button.classList.toggle("is-active", button.dataset.stageNav === name);
      button.classList.toggle("is-complete", allowed && button.dataset.stageNav !== name);
    });
    const activeActors = {
      residue: ["material"],
      tracing: ["material", "artist"],
      translation: ["artist", "system"],
      testing: ["system", "participant"],
      aftereffect: ["material", "system", "participant"]
    }[name] || [];
    document.querySelectorAll("[data-actor]").forEach((actor) => {
      actor.classList.toggle("is-active", activeActors.includes(actor.dataset.actor));
    });
    if (name === "testing") renderTesting();
    if (name === "aftereffect") renderAftereffect();
    document.querySelector(".allocation-progress")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  document.querySelectorAll("[data-next]").forEach((button) => {
    button.addEventListener("click", () => showStage(button.dataset.next));
  });

  document.querySelectorAll("[data-stage-nav]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!button.disabled) showStage(button.dataset.stageNav);
    });
  });

  document.querySelector("[data-next-participant]")?.addEventListener("click", () => {
    system.round += 1;
    chosenId = null;
    saveSystem();
    document.querySelector('[data-stage="testing"] [data-next="aftereffect"]').disabled = true;
    showStage("testing");
  });

  document.querySelector("[data-reset-system]")?.addEventListener("click", () => {
    system = freshSystem();
    chosenId = null;
    saveSystem();
    document.querySelector('[data-stage="testing"] [data-next="aftereffect"]').disabled = true;
    renderTesting();
    renderAftereffect();
  });

  saveTrace?.addEventListener("click", () => {
    const latest = system.history[system.history.length - 1];
    if (!latest) return;
    const nextRound = latest.round + 1;
    const nextWindow = eligibilityWindows[(nextRound - 1) % eligibilityWindows.length];
    const trace = [
      "THE BUREAU OF INVALIDATED TICKETS",
      "ALLOCATION PROTOTYPE / AR–01",
      "",
      `PARTICIPANT ${pad(latest.round)} / ${latest.window}`,
      `MATERIAL ENCOUNTERED ${latest.id}`,
      `SYSTEM EFFECT ${latest.id}: ${latest.before} -> ${latest.after} access units`,
      `NEXT CONDITION Participant ${pad(nextRound)} / ${nextWindow.label}`,
      "",
      "UNRESOLVED",
      "Did this produce a relation, or only an illustration of allocation?",
      "",
      "This trace records the translated digital experiment, not a historical event."
    ].join("\n");
    const url = URL.createObjectURL(new Blob([trace], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `bureau-allocation-trace-${pad(latest.round)}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  });

  renderResidue();
  renderAftereffect();
  showStage(currentStage);
})();
