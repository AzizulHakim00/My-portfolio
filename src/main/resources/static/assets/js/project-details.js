(() => {
  "use strict";

  const addStyle = (href) => {
    if (document.querySelector(`link[href^="${href.split("?")[0]}"]`)) return;
    const node = document.createElement("link");
    node.rel = "stylesheet";
    node.href = href;
    document.head.appendChild(node);
  };
  const addScript = (src) => {
    if (document.querySelector(`script[src^="${src.split("?")[0]}"]`)) return;
    const node = document.createElement("script");
    node.src = src;
    node.async = false;
    document.head.appendChild(node);
  };

  addStyle("/assets/css/upgrade.css?v=20261116-portfolio");
  addScript("/assets/js/upgrade.js?v=20261116-portfolio");

  addStyle("/assets/css/project-details.css?v=20261201-gallery");

  const cards = [...document.querySelectorAll(".project-card[data-category]")];
  const modal = document.createElement("dialog");
  modal.className = "project-details-modal";
  modal.innerHTML = `<button class="project-details-close" type="button" aria-label="Close project details">×</button><div class="project-details-layout"><section class="project-details-visual"><div class="project-details-stage"><img alt=""></div><div class="project-details-gallery-controls"><button type="button" data-prev aria-label="Previous screenshot">←</button><b>1 / 1</b><button type="button" data-next aria-label="Next screenshot">→</button></div><div class="project-details-thumbs"></div></section><section class="project-details-copy"><p class="project-type" data-type></p><h2 data-title></h2><p class="project-details-description" data-description></p><div class="project-details-section"><h3>Technology stack</h3><ul data-tech></ul></div><div class="project-details-section"><h3>Project highlights</h3><ul data-highlights></ul></div><div class="project-details-actions" data-actions></div></section></div>`;
  document.body.appendChild(modal);

  const q = (selector) => modal.querySelector(selector);
  const stage = q(".project-details-stage img");
  const thumbs = q(".project-details-thumbs");
  const counter = q(".project-details-gallery-controls b");
  const previous = q("[data-prev]");
  const next = q("[data-next]");
  const modalTitle = q("[data-title]");
  let images = [];
  let imageIndex = 0;
  let returnFocus = null;
  let timer;
  let paused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const visual = q(".project-details-visual");
  const play = document.createElement("button");
  play.type = "button";
  q(".project-details-gallery-controls").append(play);
  const schedule = () => {
    window.clearTimeout(timer);
    play.hidden = images.length < 2;
    play.textContent = paused ? "▶" : "Ⅱ";
    play.setAttribute("aria-label", paused ? "Play slideshow" : "Pause slideshow");
    if (!modal.open || paused || images.length < 2 || document.hidden || visual.matches(":hover") || visual.contains(document.activeElement)) return;
    timer = window.setTimeout(() => { show(imageIndex + 1); schedule(); }, 4500);
  };
  play.addEventListener("click", () => { paused = !paused; schedule(); });
  visual.addEventListener("pointerenter", schedule);
  visual.addEventListener("pointerleave", schedule);
  visual.addEventListener("focusin", schedule);
  visual.addEventListener("focusout", () => window.setTimeout(schedule, 0));
  document.addEventListener("visibilitychange", schedule);

  const highlights = {
    "AquaMapper": ["Dashboard and three water-quality map outputs tested with sample data","Planned pH, relative turbidity and temperature sensing with GPS tagging","Physical boat, calibration and field validation are pending"],
    "Bangla Voice Bookkeeper": ["Review and confirm speech-filled transaction fields before recording","Sales and expense totals in a responsive dashboard","Durable storage and speech reliability testing are pending"],
    "Bangla Handwritten Answer Assessment Assistant": ["Separate teacher, marker and moderator workflows","Versioned rubrics and human verification of OCR text","Bangla handwriting recognition and end-to-end reliability remain under refinement"],
    "PresenceIQ": ["Five-window temporal observation and CSV reporting","Human review of uncertain observations; track IDs are not personal identities","Tracking validation and production privacy/security hardening remain pending"],
    "AgenticSL — Agentic AI Learning Hub": ["120 interactive visual lectures and 16 academic modules documented","Private learning progress, quizzes and GitHub-based submission review","Exploring planning, tool use, RAG, multimodal agents and evaluation; simulations are educational, not live agents"],
    "BusBD Intelligence": ["PostgreSQL persistence and Flyway migrations","Redis-compatible seat locking and idempotent booking","Signed QR ticket verification and mock payments","Live GPS tracking and a journey planner with fare, time, and carbon estimates"],
    "JerseySee": ["JWT authentication with customer and staff roles","Product variants and SKU-level inventory","Transaction-aware Caffeine cache and optional Cloudinary uploads","Simulated checkout and payment workflows"],
    "Food Mobo Chain": ["Spring Security with JWT cookies and CSRF protection","Spring Data MongoDB and a cached public catalog","Server-signed Cloudinary image upload support","Render staging with a MongoDB readiness endpoint"],
    "Ase Naki?": ["Power Grid Bangladesh and IODA status feeds","Optional Cloudflare Radar integration","Signed-in reporting with image evidence","Persisted snapshots with clear unavailable states"],
    "IncidentCommander AI": ["Plain text, JSON Lines, and CSV log ingestion","TF-IDF, K-Means, and Isolation Forest","Request traces, service dependencies, and evidence-backed cause ranking","Replayable scenarios and optional sensitive-data redaction"],
    "CreatorOS Studio": ["Publishing queue with calendar export","Transcript import, editing, and SRT export","Campaign planning, creator CRM, and approval queues","IndexedDB workspace storage with D1 and R2 support"],
    "StreamNova": ["TMDB discovery for movies, TV, and anime","Regional streaming, rental, and purchase provider links","Watchlist, Continue Watching, ratings, and reviews","HTML5 media playback, HLS, and official trailer embeds"],
    "Neon Bay": ["Five purchasable properties and eight replayable contracts","Adaptive enemy AI and five-star police escalation","Vehicle upgrades, contract rewards, and persistent location data","Multi-slot saves, backups, and legacy-save migration"],
    "Expense Tracker": ["Authenticated expense creation and browsing","Category breakdowns and personal dashboards","MongoDB persistence","Spring Security sessions, CSRF protection, and BCrypt passwords"],
    "Maze Bank Management System": ["Client and administrator workflows backed by SQLite","Atomic transfers with balance validation and rollback","PBKDF2 password hashing","Transaction history and client account management"],
    "Monthly Cost Planner": ["Monthly income, planned spending, and remaining budget","Editable expense categories and amounts","Visual breakdown of budget allocations"],
    "PrintPulse": ["Request form with print options and estimated costs","Campus print queue with job status","Completed jobs and charge history"],
    "TaskFlow": ["Registration, authentication and user-scoped dashboards", "Tasks with priority, status, due dates, search and filtering", "Profile editing and password management", "Deployed full-stack Django application"],
    "Assignment Writer Hire": ["Student and administrator stakeholder workflows", "Requests, writer selection, orders and history", "Administration screens for users and writers", "JavaFX, FXML and MySQL architecture"],
    "Real Madrid Club Management": ["Players, matches, transfers and training management", "Formation editing and performance records", "FXML controllers and database persistence", "Six documented working screens"],
    "CareerPilot AI": ["Explainable ATS scoring and skills-gap analysis", "Role matching and a 90-day roadmap", "Interview practice and private application tracking"],
    "CivicLens AI": ["Road hazard reports with location and evidence", "Severity, duplicate warnings, and an authority dashboard", "Rule-based demo inference and an optional FastAPI / ONNX service"],
    "Firebase CRUD App": ["Firebase Authentication", "Realtime Database create, update and delete operations", "Restaurant, food and order screens", "Android learning project"],
    "CPU Scheduling Visualizer": ["Six CPU scheduling algorithms", "Editable process inputs and Round Robin quantum", "Gantt charts and per-process metrics", "Side-by-side comparisons with independent inputs"],
    "DVWA Security Casebook": ["Ten controlled-lab vulnerability modules", "Twenty-five payload and command records", "Thirty-eight indexed evidence screenshots", "Search, severity filters, fullscreen evidence and remediation guidance"]
  };
  const studies = {
    "TaskFlow": "/projects/taskflow",
    "Assignment Writer Hire": "/projects/assignment-writer-hire",
    "Real Madrid Club Management": "/projects/real-madrid-management",
    "DVWA Security Casebook": "/projects/dvwa-security-casebook"
  };

  const show = (requested) => {
    if (!images.length) return;
    imageIndex = (requested + images.length) % images.length;
    stage.src = images[imageIndex].src;
    stage.alt = images[imageIndex].alt || `${modalTitle.textContent} visual ${imageIndex + 1}`;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && stage.animate) stage.animate([{opacity:.35},{opacity:1}], {duration:450,easing:"ease-out"});
    counter.textContent = `${imageIndex + 1} / ${images.length}`;
    previous.hidden = images.length < 2;
    next.hidden = images.length < 2;
    [...thumbs.children].forEach((button, index) => button.classList.toggle("active", index === imageIndex));
  };

  const open = (card, trigger) => {
    returnFocus = trigger;
    const name = card.querySelector(".project-body h3")?.textContent.trim() || "Project details";
    const type = card.querySelector(".project-type")?.textContent.trim() || "Portfolio project";
    const description = card.querySelector(".project-body > p:not(.project-type)")?.textContent.trim() || "";
    const technologies = [...card.querySelectorAll(".project-body li")].map((item) => item.textContent.trim());
    const links = [...card.querySelectorAll(".project-links a")];
    images = [...card.querySelectorAll("figure img")].map((image) => ({ src: image.dataset.src || image.currentSrc || image.src, alt: image.alt }));
    modal.classList.toggle("project-details-text-only", !images.length);
    if (!images.length) { stage.removeAttribute("src"); stage.alt = ""; }

    q("[data-type]").textContent = type;
    modalTitle.textContent = name;
    q("[data-description]").textContent = description;
    q("[data-tech]").replaceChildren(...technologies.map((text) => Object.assign(document.createElement("li"), { textContent: text })));
    q("[data-highlights]").replaceChildren(...(highlights[name] || ["Portfolio project summary", `${images.length} project visuals`, "Verified links are shown below"]).map((text) => Object.assign(document.createElement("li"), { textContent: text })));
    q("[data-actions]").replaceChildren(...links.map((link) => { const clone = link.cloneNode(true); clone.className = "project-details-action"; return clone; }));
    thumbs.replaceChildren(...images.map((data, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.setAttribute("aria-label", `Show visual ${index + 1}`);
      const image = document.createElement("img");
      image.src = data.src;
      image.alt = "";
      image.loading = "lazy";
      button.appendChild(image);
      button.addEventListener("click", () => show(index));
      return button;
    }));
    imageIndex = 0;
    if (images.length) show(0);
    modal.showModal();
    document.body.classList.add("project-details-open");
    q(".project-details-close").focus();
    schedule();
    document.dispatchEvent(new Event("portfolio-gallery-refresh"));
  };

  cards.forEach((card) => {
    const name = card.querySelector(".project-body h3")?.textContent.trim();
    const links = card.querySelector(".project-links");
    if (!links) return;
    if (studies[name]) {
      const link = document.createElement("a");
      link.className = "project-case-study-link";
      link.href = studies[name];
      link.textContent = "Full case study ↗";
      links.prepend(link);
    }
    const button = document.createElement("button");
    button.type = "button";
    button.className = "project-view-details";
    button.textContent = "Quick view ↗";
    button.addEventListener("click", () => open(card, button));
    links.prepend(button);
  });

  previous.addEventListener("click", () => show(imageIndex - 1));
  next.addEventListener("click", () => show(imageIndex + 1));
  const close = () => { window.clearTimeout(timer); modal.close(); document.body.classList.remove("project-details-open"); returnFocus?.focus(); document.dispatchEvent(new Event("portfolio-gallery-refresh")); };
  q(".project-details-close").addEventListener("click", close);
  modal.addEventListener("click", (event) => { if (event.target === modal) close(); });
  modal.addEventListener("cancel", (event) => { event.preventDefault(); close(); });
  document.addEventListener("keydown", (event) => { if (!modal.open) return; if (event.key === "ArrowLeft") show(imageIndex - 1); if (event.key === "ArrowRight") show(imageIndex + 1); });
})();
