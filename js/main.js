document.documentElement.classList.add("js");

// EDIT HERE: Set a portrait path here when ready (for example: "assets/images/profile.jpg").
const PORTRAIT_SRC = "";

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-navigation");

const astronautIllustration = (clipId) => `
  <svg class="astronaut-svg" viewBox="0 0 360 560" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Full-body astronaut in an ivory and copper spacesuit">
    <defs>
      <linearGradient id="suit-${clipId}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fff8ed" />
        <stop offset=".54" stop-color="#e4ddcf" />
        <stop offset="1" stop-color="#c5c0b7" />
      </linearGradient>
      <linearGradient id="visor-${clipId}" x1=".1" y1="0" x2=".8" y2="1">
        <stop offset="0" stop-color="#425766" />
        <stop offset=".5" stop-color="#162431" />
        <stop offset="1" stop-color="#090e17" />
      </linearGradient>
      <linearGradient id="copper-${clipId}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#e2b08b" />
        <stop offset="1" stop-color="#a96c49" />
      </linearGradient>
      <clipPath id="visor-clip-${clipId}" clipPathUnits="userSpaceOnUse">
        <path d="M180 80 C216 80 241 94 245 116 L242 140 C238 160 214 170 180 171 C146 170 122 160 118 140 L115 116 C119 94 144 80 180 80 Z" />
      </clipPath>
    </defs>
    <g class="astronaut-body">
      <g class="astronaut-thrusters" aria-hidden="true">
        <path d="M137 362 L108 424 Q133 411 150 373 Z" fill="#e4774f" class="astronaut-thruster" />
        <path d="M223 362 L252 424 Q227 411 210 373 Z" fill="#e4774f" class="astronaut-thruster astronaut-thruster-right" />
        <path d="M136 373 L116 411 L144 378 Z" fill="#ffd28a" class="astronaut-thruster" />
        <path d="M224 373 L244 411 L216 378 Z" fill="#ffd28a" class="astronaut-thruster astronaut-thruster-right" />
      </g>
      <g stroke="#293545" stroke-linejoin="round" stroke-width="4">
        <path d="M132 202 Q119 199 113 215 L104 310 Q100 328 113 339 L130 341 L148 272 L151 218 Z" fill="url(#suit-${clipId})" />
        <path d="M228 202 Q241 199 247 215 L256 310 Q260 328 247 339 L230 341 L212 272 L209 218 Z" fill="url(#suit-${clipId})" />
        <path d="M141 351 L137 423 L142 476 L172 484 L180 427 L180 368 Z" fill="url(#suit-${clipId})" />
        <path d="M219 351 L223 423 L218 476 L188 484 L180 427 L180 368 Z" fill="url(#suit-${clipId})" />
      </g>
      <g fill="#253244" stroke="#171f2b" stroke-width="3">
        <rect x="101" y="286" width="31" height="31" rx="11" transform="rotate(7 116 301)" />
        <rect x="228" y="286" width="31" height="31" rx="11" transform="rotate(-7 243 301)" />
        <rect x="139" y="409" width="36" height="28" rx="10" />
        <rect x="185" y="409" width="36" height="28" rx="10" />
        <path d="M108 318 Q119 309 132 320 L130 344 Q125 366 114 373 Q100 372 96 361 L99 339 Z" />
        <path d="M252 318 Q241 309 228 320 L230 344 Q235 366 246 373 Q260 372 264 361 L261 339 Z" />
        <path d="M140 464 Q159 475 175 466 L173 497 Q168 513 157 521 L119 522 Q111 518 116 508 L130 481 Z" />
        <path d="M220 464 Q201 475 185 466 L187 497 Q192 513 203 521 L241 522 Q249 518 244 508 L230 481 Z" />
      </g>
      <g fill="url(#copper-${clipId})">
        <path d="M103 319 Q115 325 130 319 L127 329 Q115 335 101 328 Z" />
        <path d="M257 319 Q245 325 230 319 L233 329 Q245 335 259 328 Z" />
        <path d="M117 509 L159 510 L158 519 L116 520 Z" />
        <path d="M201 510 L243 509 L244 520 L202 519 Z" />
        <path d="M110 358 Q120 364 130 357 L127 366 Q117 372 108 366 Z" />
        <path d="M250 358 Q240 364 230 357 L233 366 Q243 372 252 366 Z" />
      </g>
      <g stroke="#aa704d" stroke-linejoin="round" stroke-width="3">
        <rect x="119" y="204" width="122" height="179" rx="30" fill="#364252" />
        <path d="M134 222 Q180 210 226 222 L225 355 Q180 369 135 355 Z" fill="#4a5865" />
        <rect x="128" y="229" width="19" height="37" rx="7" fill="#d2a17d" />
        <rect x="213" y="229" width="19" height="37" rx="7" fill="#d2a17d" />
        <rect x="148" y="191" width="64" height="32" rx="12" fill="#c6c1b7" />
      </g>
      <g stroke="#303b49" stroke-linejoin="round" stroke-width="4">
        <path d="M132 205 Q145 190 164 192 L196 192 Q215 190 228 205 L240 225 L226 350 Q223 371 205 379 L155 379 Q137 371 134 350 L120 225 Z" fill="url(#suit-${clipId})" />
        <path d="M136 218 Q180 233 224 218" fill="none" stroke="#bd865f" stroke-width="5" />
        <path d="M135 349 Q180 361 225 349" fill="none" stroke="#bd865f" stroke-width="5" />
        <path d="M139 225 L145 254 M221 225 L215 254" fill="none" stroke="#c28c68" stroke-linecap="round" stroke-width="5" />
        <path d="M180 190 L180 210" fill="none" stroke="#273344" stroke-width="13" />
      </g>
      <g>
        <rect x="151" y="266" width="58" height="57" rx="10" fill="#343f4c" stroke="#b57e5b" stroke-width="3" />
        <path d="M180 272 L188 286 L203 294 L188 301 L180 315 L172 301 L157 294 L172 286 Z" fill="#dda77f" />
        <path d="M166 308 H194 M170 313 H190" fill="none" stroke="#dda77f" stroke-linecap="round" stroke-width="2" />
      </g>
      <g stroke="#303b49" stroke-width="5">
        <path d="M105 329 Q118 338 130 330" fill="none" />
        <path d="M255 329 Q242 338 230 330" fill="none" />
        <path d="M126 413 Q151 422 177 412 M183 412 Q209 422 234 413" fill="none" stroke="#bd865f" stroke-width="4" />
        <path d="M119 520 Q137 530 158 522 M202 522 Q223 530 241 520" fill="none" stroke="#c89570" stroke-width="5" />
      </g>
      <g stroke="#a76c4c" stroke-width="4">
        <path d="M130 213 L117 232 M230 213 L243 232" fill="none" />
        <path d="M147 375 Q180 387 213 375" fill="none" />
      </g>
      <g>
        <path d="M180 49 C225 49 257 77 259 117 C261 158 243 186 215 198 L145 198 C117 186 99 158 101 117 C103 77 135 49 180 49 Z" fill="url(#suit-${clipId})" stroke="#303b49" stroke-width="5" />
        <path d="M180 59 C218 59 247 83 249 116 C251 151 234 174 211 184 L149 184 C126 174 109 151 111 116 C113 83 142 59 180 59 Z" fill="#263544" stroke="#bd865f" stroke-width="5" />
        <path d="M180 80 C216 80 241 94 245 116 L242 140 C238 160 214 170 180 171 C146 170 122 160 118 140 L115 116 C119 94 144 80 180 80 Z" fill="url(#visor-${clipId})" />
        <!-- EDIT HERE: Adjust x, y, width, and height to fine-tune the visor portrait crop. -->
        <image class="astronaut-portrait" x="115" y="80" width="130" height="91" preserveAspectRatio="xMidYMid slice" clip-path="url(#visor-clip-${clipId})" />
        <path d="M128 103 Q158 89 190 90" fill="none" stroke="#e9f1f3" stroke-linecap="round" stroke-opacity=".48" stroke-width="3" />
        <path d="M220 137 L226 147 L237 152 L226 157 L220 167 L214 157 L203 152 L214 147 Z" fill="#f3f5ef" opacity=".96" />
        <path d="M124 120 Q128 151 153 163" fill="none" stroke="#e2ebef" stroke-linecap="round" stroke-opacity=".22" stroke-width="3" />
      </g>
    </g>
  </svg>`;

let astronautId = 0;
const astronautMounts = document.querySelectorAll("[data-astronaut]");

astronautMounts.forEach((mount) => {
  const clipId = `astronaut-${astronautId}`;
  astronautId += 1;
  mount.innerHTML = astronautIllustration(clipId);
});

const profilePhotos = document.querySelectorAll(".profile-photo");
const setAstronautPortrait = (source) => {
  document.querySelectorAll(".astronaut-portrait").forEach((portrait) => {
    portrait.setAttribute("href", source);
    portrait.closest(".astronaut-svg").classList.add("has-portrait");
  });
};

if (PORTRAIT_SRC) {
  const portraitCheck = new Image();
  portraitCheck.addEventListener("load", () => {
    setAstronautPortrait(PORTRAIT_SRC);
    profilePhotos.forEach((photo) => {
      photo.style.display = "block";
      const placeholder = photo.parentElement.querySelector(".profile-photo-placeholder");
      if (placeholder) placeholder.hidden = true;
    });
  });
  portraitCheck.addEventListener("error", () => {
    profilePhotos.forEach((photo) => {
      photo.removeAttribute("src");
      photo.style.display = "none";
    });
  });
  portraitCheck.src = PORTRAIT_SRC;
  profilePhotos.forEach((photo) => {
    photo.addEventListener("error", () => {
      photo.removeAttribute("src");
      photo.style.display = "none";
    });
    photo.src = PORTRAIT_SRC;
  });
}

if (menuButton && navigation) {
  const closeMenu = () => {
    menuButton.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  };

  menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    navigation.classList.toggle("is-open", !isExpanded);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 560) closeMenu();
  });
}

const solarStage = document.querySelector("#solar-stage");

if (solarStage) {
  const gamePanel = document.querySelector("#game-panel");
  const gamePanelContent = document.querySelector("#game-panel-content");
  const progressStatus = document.querySelector("#game-progress-status");
  const liveMessage = document.querySelector("#game-live-message");
  const ship = document.querySelector(".game-ship");
  const astronaut = document.querySelector("#game-astronaut");
  const planetStops = [...document.querySelectorAll(".planet-stop")];
  const touchMoveButtons = [...document.querySelectorAll("[data-move]")];
  const touchInteractButton = document.querySelector('[data-game-action="interact"]');
  const touchReturnButton = document.querySelector('[data-game-action="return-ship"]');
  const resumeButton = document.querySelector('[data-game-action="resume"]');
  const resetButton = document.querySelector('[data-game-action="reset"]');
  const biography = document.querySelector("#biography");
  const genesisField = document.querySelector("#genesis-asteroid-field");
  const genesisLandingScene = document.querySelector("#genesis-landing-scene");
  const genesisLandingCaption = document.querySelector("#genesis-landing-caption");
  const genesisRunHud = document.querySelector("#genesis-run-hud");
  const genesisRunTime = document.querySelector("#genesis-run-time");
  const genesisRunHull = document.querySelector("#genesis-run-hull");
  const genesisPostTemplate = document.querySelector("#genesis-post-template");
  const genesisPostDialog = document.querySelector("#genesis-post-dialog");
  const genesisPostDialogContent = document.querySelector("#genesis-post-dialog-content");
  const storageKey = "first-light-solar-progress-v1";
  const genesisRunDuration = 20000;
  const planets = new Map([
    ["genesis", { name: "Genesis", description: "A quiet green world. [Planet interaction will be added later.]" }],
    ["technos", { name: "Technos", description: "A world of blue circuits and quiet light. [Planet interaction will be added later.]" }],
    ["forge-prime", { name: "Forge Prime", description: "A copper-red world with a warm horizon. [Planet interaction will be added later.]" }],
    ["beacon", { name: "Beacon", description: "A small golden world above the dark. [Planet interaction will be added later.]" }]
  ]);
  const savedProgress = {
    visited: [],
    started: false,
    phase: "ship",
    planet: null,
    x: 50,
    y: 50,
    genesisLanded: false
  };
  let storageAvailable = true;
  let storageMessage = "";
  let phase = "start";
  let currentPlanet = null;
  let playerX = 50;
  let playerY = 50;
  let astronautDragPointerId = null;
  let astronautDragOffsetX = 0;
  let astronautDragOffsetY = 0;
  let fullLight = false;
  let phaseBeforeFullLight = "start";
  let flightTimer = 0;
  let trailTimer = 0;
  let genesisRunActive = false;
  let genesisRunPaused = false;
  let genesisLandingActive = false;
  let genesisLandingTimer = 0;
  let genesisEntryTimer = 0;
  let genesisRunElapsed = 0;
  let genesisLastFrame = 0;
  let genesisNextAsteroid = 0.55;
  let genesisHull = 3;
  let genesisInvulnerableUntil = 0;
  let genesisFrameId = 0;
  let genesisDisplayedSeconds = -1;
  let genesisAsteroids = [];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const genesisLandingEntryDelay = reducedMotion ? 100 : 1450;
  const genesisPostApproachDuration = reducedMotion ? 100 : 1250;
  const genesisPostLoadingDuration = reducedMotion ? 100 : 1300;
  const genesisPostHologramDuration = reducedMotion ? 100 : 1750;
  const genesisPostExpandDuration = reducedMotion ? 100 : 1550;
  const flightDuration = reducedMotion ? 0 : 920;

  const closeUpId = `astronaut-${astronautId++}`;
  const playerId = `astronaut-${astronautId++}`;
  astronaut.innerHTML = astronautIllustration(playerId);
  const closeUp = astronautIllustration(closeUpId).replace(
    'viewBox="0 0 360 560"',
    'viewBox="90 35 180 245"'
  );

  const showStorageIssue = () => {
    storageAvailable = false;
    storageMessage = " Progress is available for this visit, but browser storage is unavailable.";
  };

  try {
    const stored = window.localStorage.getItem(storageKey);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed && typeof parsed === "object") {
        savedProgress.visited = Array.isArray(parsed.visited)
          ? [...new Set(parsed.visited.filter((planet) => planets.has(planet)))]
          : [];
        savedProgress.started = parsed.started === true;
        savedProgress.phase = ["ship", "docked", "astronaut"].includes(parsed.phase)
          ? parsed.phase
          : "ship";
        savedProgress.planet = planets.has(parsed.planet) ? parsed.planet : null;
        savedProgress.x = Number.isFinite(parsed.x) ? Math.min(95, Math.max(5, parsed.x)) : 50;
        savedProgress.y = Number.isFinite(parsed.y) ? Math.min(84, Math.max(12, parsed.y)) : 50;
        savedProgress.genesisLanded = parsed.genesisLanded === true;
      }
    }
  } catch {
    showStorageIssue();
  }

  const announce = (message) => {
    liveMessage.textContent = message;
  };

  const updateProgress = () => {
    const count = savedProgress.visited.length;
    progressStatus.textContent = `${count} of 4 worlds visited.${storageMessage}`;
    resumeButton.hidden = !savedProgress.started;
    resetButton.disabled = !savedProgress.started && count === 0;

    planetStops.forEach((stop) => {
      const key = stop.dataset.planet;
      const planet = planets.get(key);
      const visited = savedProgress.visited.includes(key);
      stop.classList.toggle("is-visited", visited);
      stop.querySelector(".planet-visit-state").textContent = visited ? "VISITED" : "NOT VISITED";
      stop.setAttribute(
        "aria-label",
        `${planet.name}, ${visited ? "visited" : "not visited"}. ${
          phase === "ship" ? "Select to fly there." : "Travel is unavailable in this mode."
        }`
      );
      stop.disabled = phase !== "ship";
    });

    const walking = phase === "astronaut" && !genesisRunPaused
      && !genesisLandingActive && !genesisPostDialog.open;
    touchMoveButtons.forEach((button) => {
      button.disabled = !walking;
    });
    touchInteractButton.disabled = !walking;
    touchReturnButton.disabled = !["astronaut", "docked"].includes(phase);
    solarStage.dataset.phase = phase;
    solarStage.dataset.encounter = genesisLandingActive
      ? "genesis-landing"
      : genesisRunActive || genesisRunPaused ? "genesis-field" : "none";
    solarStage.classList.toggle("is-full-light", fullLight);
    solarStage.classList.toggle("is-thrusting", walking);
    astronaut.style.left = `${playerX}%`;
    astronaut.style.top = `${playerY}%`;
    if (phase === "ship" || phase === "start") {
      ship.style.left = "50%";
      ship.style.top = "50%";
    }
  };

  const saveProgress = () => {
    savedProgress.started = phase !== "start" || savedProgress.started;
    savedProgress.phase = ["ship", "docked", "astronaut"].includes(phase) ? phase : savedProgress.phase;
    savedProgress.planet = currentPlanet;
    savedProgress.x = playerX;
    savedProgress.y = playerY;

    if (storageAvailable) {
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(savedProgress));
      } catch {
        showStorageIssue();
      }
    }
    updateProgress();
  };

  const focusPanelAction = (selector) => {
    window.requestAnimationFrame(() => {
      const action = gamePanel.querySelector(selector);
      if (action) action.focus();
    });
  };

  const showPanel = (markup, focusSelector) => {
    gamePanelContent.innerHTML = markup;
    gamePanel.hidden = false;
    if (focusSelector) focusPanelAction(focusSelector);
  };

  const hidePanel = () => {
    const shouldRestoreFocus = gamePanel.contains(document.activeElement);
    gamePanel.hidden = true;
    if (shouldRestoreFocus) solarStage.focus();
  };

  const startPanelMarkup = () => `
    <p class="game-panel-kicker">MISSION CONTROL</p>
    <h3 id="game-panel-title">A quiet system.</h3>
    <p>The star is dark. Wake the ship when you are ready to explore.</p>
    <div class="game-panel-actions">
      <button class="game-panel-primary" type="button" data-game-action="start">Wake the ship</button>
      ${savedProgress.started ? '<button class="game-panel-secondary" type="button" data-game-action="resume">Resume journey</button>' : ""}
      <button class="game-panel-secondary" type="button" data-game-action="skip">Skip to full light</button>
    </div>`;

  const showStartPanel = () => {
    showPanel(startPanelMarkup());
  };

  const showDockPanel = (focus) => {
    const planet = planets.get(currentPlanet);
    const arrivalPrompt = currentPlanet === "genesis"
      ? "Fly through the asteroid field for about 20 seconds to land and read the Genesis post."
      : planet.description;
    const releaseLabel = currentPlanet === "genesis" ? "Enter asteroid field" : "Release astronaut";
    showPanel(`
      <p class="game-panel-kicker">DOCKING COMPLETE</p>
      <h3 id="game-panel-title">${planet.name}</h3>
      <p>${arrivalPrompt}</p>
      <div class="game-panel-actions">
        <button class="game-panel-primary" type="button" data-game-action="release">${releaseLabel}</button>
        <button class="game-panel-secondary" type="button" data-game-action="return-ship">Return to ship</button>
      </div>`, focus ? '[data-game-action="release"]' : undefined);
  };

  const showPlanetPanel = (focus) => {
    const planet = planets.get(currentPlanet);
    showPanel(`
      <p class="game-panel-kicker">PLANET / INTERACTION</p>
      <h3 id="game-panel-title">${planet.name}</h3>
      <div class="game-panel-portrait" aria-hidden="true">${closeUp}</div>
      <p>${planet.description}</p>
      <p class="game-placeholder-copy">[Temporary planet interaction panel. More content will be added later.]</p>
      <div class="game-panel-actions">
        <button class="game-panel-primary" type="button" data-game-action="close-panel">Continue exploring</button>
        <button class="game-panel-secondary" type="button" data-game-action="return-ship">Return to ship</button>
      </div>`, focus ? '[data-game-action="close-panel"]' : undefined);
  };

  const clearGenesisAsteroids = () => {
    genesisAsteroids.forEach((asteroid) => asteroid.element.remove());
    genesisAsteroids = [];
    genesisField.replaceChildren();
  };

  const stopGenesisRun = () => {
    genesisRunActive = false;
    genesisRunPaused = false;
    if (genesisFrameId) window.cancelAnimationFrame(genesisFrameId);
    genesisFrameId = 0;
    genesisLastFrame = 0;
    clearGenesisAsteroids();
    genesisField.hidden = true;
    genesisRunHud.hidden = true;
    astronaut.classList.remove("is-hit");
    updateProgress();
  };

  const stopGenesisLanding = () => {
    if (genesisLandingTimer) window.clearTimeout(genesisLandingTimer);
    if (genesisEntryTimer) window.clearTimeout(genesisEntryTimer);
    genesisLandingTimer = 0;
    genesisEntryTimer = 0;
    genesisLandingActive = false;
    genesisLandingScene.hidden = true;
    genesisLandingScene.classList.remove("is-landed", "is-entering", "is-loading", "is-hologram", "is-expanding");
    genesisLandingCaption.textContent = "LANDING ON GENESIS";
    astronaut.classList.remove("is-landing", "is-entering-post");
    genesisPostDialog.classList.remove("is-hologram", "is-projecting", "is-expanding", "is-screen-ready");
    const closeButton = genesisPostDialog.querySelector("#genesis-post-close");
    if (closeButton) closeButton.disabled = false;
    updateProgress();
  };

  const updateGenesisRunHud = () => {
    const remaining = Math.max(0, Math.ceil((genesisRunDuration - genesisRunElapsed) / 1000));
    if (remaining !== genesisDisplayedSeconds) {
      genesisDisplayedSeconds = remaining;
      genesisRunTime.textContent = `${remaining} s`;
    }
    genesisRunHull.textContent = `Hull ${genesisHull} / 3`;
  };

  const showGenesisPost = (focus, hologram = false) => {
    hidePanel();
    genesisPostDialogContent.innerHTML = genesisPostTemplate.innerHTML;
    const closeButton = genesisPostDialog.querySelector("#genesis-post-close");
    closeButton.disabled = false;
    if (!genesisPostDialog.open) {
      genesisPostDialog.classList.remove("is-hologram", "is-projecting", "is-expanding", "is-screen-ready");
      if (hologram) genesisPostDialog.classList.add("is-hologram");
      genesisPostDialog.showModal();
      if (hologram) {
        window.requestAnimationFrame(() => {
          if (genesisPostDialog.open) genesisPostDialog.classList.add("is-projecting");
        });
      }
    }
    if (focus) {
      window.requestAnimationFrame(() => genesisPostDialog.querySelector("#genesis-post-close").focus());
    }
  };

  const showGenesisPausePanel = () => {
    showPanel(`
      <p class="game-panel-kicker">GENESIS / FLIGHT PAUSED</p>
      <h3 id="game-panel-title">Take a breather.</h3>
      <p>${Math.max(0, Math.ceil((genesisRunDuration - genesisRunElapsed) / 1000))} seconds remain in the asteroid field. Hull: ${genesisHull} of 3.</p>
      <div class="game-panel-actions">
        <button class="game-panel-primary" type="button" data-game-action="resume-genesis-run">Resume flight</button>
        <button class="game-panel-secondary" type="button" data-game-action="return-ship">Return to ship</button>
      </div>`, '[data-game-action="resume-genesis-run"]');
  };

  const showGenesisRetryPanel = () => {
    showPanel(`
      <p class="game-panel-kicker">GENESIS / FLIGHT INTERRUPTED</p>
      <h3 id="game-panel-title">The ship took a hit.</h3>
      <p>The asteroid field was too rough this time. Try again to reach the planet.</p>
      <div class="game-panel-actions">
        <button class="game-panel-primary" type="button" data-game-action="retry-genesis-run">Retry flight</button>
        <button class="game-panel-secondary" type="button" data-game-action="return-ship">Return to ship</button>
      </div>`, '[data-game-action="retry-genesis-run"]');
  };

  const scheduleGenesisLanding = (callback, delay) => {
    if (genesisLandingTimer) window.clearTimeout(genesisLandingTimer);
    genesisLandingTimer = window.setTimeout(() => {
      genesisLandingTimer = 0;
      if (genesisLandingActive) callback();
    }, delay);
  };

  const finishGenesisLanding = () => {
    const postIsOpen = genesisPostDialog.open;
    genesisLandingActive = false;
    genesisLandingScene.hidden = true;
    genesisLandingScene.classList.remove("is-landed", "is-entering", "is-loading", "is-hologram", "is-expanding");
    astronaut.classList.remove("is-landing", "is-entering-post");
    genesisPostDialog.classList.add("is-screen-ready");
    genesisPostDialog.classList.remove("is-hologram", "is-projecting", "is-expanding");
    const closeButton = genesisPostDialog.querySelector("#genesis-post-close");
    if (closeButton) closeButton.disabled = false;
    savedProgress.genesisLanded = true;
    saveProgress();
    updateProgress();
    if (postIsOpen) {
      window.requestAnimationFrame(() => genesisPostDialog.querySelector("#genesis-post-close").focus());
    }
    announce(postIsOpen
      ? "The Genesis post has expanded to full screen."
      : "Genesis post activation is complete. Press E or Interact to read it.");
  };

  const landOnGenesis = () => {
    stopGenesisRun();
    genesisLandingActive = true;
    genesisLandingScene.hidden = false;
    genesisLandingScene.classList.remove("is-landed", "is-entering", "is-loading", "is-hologram", "is-expanding");
    genesisLandingCaption.textContent = "LANDING ON GENESIS";
    astronaut.classList.remove("is-moving", "is-entering-post");
    solarStage.dataset.encounter = "genesis-landing";
    playerX = 50;
    playerY = 80;
    updateProgress();
    window.requestAnimationFrame(() => {
      if (!genesisLandingActive) return;
      genesisLandingScene.classList.add("is-landed");
      astronaut.classList.add("is-landing");
      astronaut.style.left = `${playerX}%`;
      astronaut.style.top = `${playerY}%`;
    });
    genesisEntryTimer = window.setTimeout(() => {
      genesisEntryTimer = 0;
      if (!genesisLandingActive) return;
      genesisLandingScene.classList.add("is-entering");
      astronaut.classList.add("is-entering-post");
      playerY = 66;
      astronaut.style.top = `${playerY}%`;
      genesisLandingCaption.textContent = "ACTIVATING GENESIS POST";
      announce("The astronaut has landed and is activating the Genesis post.");
      scheduleGenesisLanding(() => {
        genesisLandingScene.classList.add("is-loading");
        genesisLandingCaption.textContent = "LOADING PLANET POST";
        announce("Loading information from the Genesis planet post.");
        scheduleGenesisLanding(() => {
          genesisLandingScene.classList.add("is-hologram");
          genesisLandingCaption.textContent = "GENESIS POST HOLOGRAM";
          showGenesisPost(false, true);
          announce("The Genesis post hologram is active.");
          scheduleGenesisLanding(() => {
            genesisPostDialog.classList.add("is-expanding");
            genesisLandingScene.classList.add("is-expanding");
            genesisLandingCaption.textContent = "EXPANDING FIELD NOTES";
            announce("The Genesis post hologram is expanding to full screen.");
            scheduleGenesisLanding(finishGenesisLanding, genesisPostExpandDuration);
          }, genesisPostHologramDuration);
        }, genesisPostLoadingDuration);
      }, genesisPostApproachDuration);
    }, genesisLandingEntryDelay);
    announce("Asteroid run complete. The astronaut is landing on Genesis.");
  };

  const endGenesisRun = () => {
    stopGenesisRun();
    showGenesisRetryPanel();
    announce("The ship took too many asteroid hits. Retry the Genesis flight.");
  };

  const spawnGenesisAsteroid = () => {
    const radius = 15 + Math.random() * 12;
    const targetX = Math.max(8, Math.min(92, playerX + (Math.random() - 0.5) * 12));
    const element = document.createElement("span");
    element.className = "genesis-asteroid";
    element.style.left = `${targetX}%`;
    element.style.top = "-7%";
    element.style.width = `${radius * 2}px`;
    element.style.setProperty("--asteroid-rotation", `${Math.round(Math.random() * 360)}deg`);
    genesisField.append(element);
    genesisAsteroids.push({
      element,
      x: targetX,
      y: -7,
      radius,
      speed: reducedMotion ? 26 : 36 + Math.random() * 20,
      drift: (Math.random() - 0.5) * 2
    });
  };

  const genesisRunFrame = (timestamp) => {
    if (!genesisRunActive) return;
    const delta = genesisLastFrame ? Math.min((timestamp - genesisLastFrame) / 1000, 0.05) : 0;
    genesisLastFrame = timestamp;

    if (!document.hidden) {
      genesisRunElapsed += delta * 1000;
      if (genesisRunElapsed >= genesisNextAsteroid * 1000) {
        spawnGenesisAsteroid();
        genesisNextAsteroid += reducedMotion ? 1.05 : 0.7;
      }

      const bounds = solarStage.getBoundingClientRect();
      const astronautX = playerX / 100 * bounds.width;
      const astronautY = playerY / 100 * bounds.height;
      const hitRadius = Math.min(bounds.width * 0.036, 30);
      genesisAsteroids = genesisAsteroids.filter((asteroid) => {
        asteroid.y += asteroid.speed * delta;
        asteroid.x += asteroid.drift * delta;
        asteroid.element.style.left = `${asteroid.x}%`;
        asteroid.element.style.top = `${asteroid.y}%`;
        if (asteroid.y > 108 || asteroid.x < -8 || asteroid.x > 108) {
          asteroid.element.remove();
          return false;
        }

        const asteroidX = asteroid.x / 100 * bounds.width;
        const asteroidY = asteroid.y / 100 * bounds.height;
        const radius = asteroid.radius + hitRadius;
        if (genesisRunElapsed >= genesisInvulnerableUntil
          && Math.hypot(asteroidX - astronautX, asteroidY - astronautY) < radius) {
          asteroid.element.remove();
          genesisHull -= 1;
          genesisInvulnerableUntil = genesisRunElapsed + 1300;
          astronaut.classList.add("is-hit");
          window.setTimeout(() => astronaut.classList.remove("is-hit"), 320);
          updateGenesisRunHud();
          announce(`Asteroid hit. Hull ${genesisHull} of 3.`);
          if (genesisHull <= 0) {
            endGenesisRun();
            return false;
          }
          return false;
        }
        return true;
      });

      if (!genesisRunActive) return;
      updateGenesisRunHud();
      if (genesisRunElapsed >= genesisRunDuration) {
        landOnGenesis();
        return;
      }
    }

    genesisFrameId = window.requestAnimationFrame(genesisRunFrame);
  };

  const resumeGenesisRun = () => {
    if (currentPlanet !== "genesis" || savedProgress.genesisLanded) return;
    genesisRunActive = true;
    genesisRunPaused = false;
    genesisField.hidden = false;
    genesisRunHud.hidden = false;
    genesisLastFrame = 0;
    solarStage.dataset.encounter = "genesis-field";
    updateProgress();
    hidePanel();
    announce("Genesis flight resumed. Move to dodge the falling asteroids.");
    genesisFrameId = window.requestAnimationFrame(genesisRunFrame);
  };

  const startGenesisRun = () => {
    if (currentPlanet !== "genesis" || savedProgress.genesisLanded) return;
    stopGenesisRun();
    genesisRunElapsed = 0;
    genesisNextAsteroid = 0.55;
    genesisHull = 3;
    genesisInvulnerableUntil = 0;
    genesisDisplayedSeconds = -1;
    playerX = 50;
    playerY = 72;
    updateGenesisRunHud();
    resumeGenesisRun();
    saveProgress();
    announce("Genesis asteroid run started. Dodge asteroids with the arrow keys, W A S D, or touch controls; survive for 20 seconds to land.");
  };

  const pauseGenesisRun = () => {
    if (!genesisRunActive) return;
    genesisRunActive = false;
    genesisRunPaused = true;
    if (genesisFrameId) window.cancelAnimationFrame(genesisFrameId);
    genesisFrameId = 0;
    genesisLastFrame = 0;
    updateProgress();
    showGenesisPausePanel();
    announce("Genesis flight paused.");
  };

  const renderFullLightPanel = () => {
    showPanel(`
      <p class="game-panel-kicker">FIRST LIGHT / OPEN SYSTEM</p>
      <h3 id="game-panel-title">All destinations revealed.</h3>
      <p>Every world is visible. This view does not add to your visited count.</p>
      <div class="game-panel-actions">
        <button class="game-panel-primary" type="button" data-game-action="read-bio">Read biography</button>
        ${savedProgress.started ? '<button class="game-panel-secondary" type="button" data-game-action="resume">Resume journey</button>' : '<button class="game-panel-secondary" type="button" data-game-action="start">Wake the ship</button>'}
        <button class="game-panel-secondary" type="button" data-game-action="return-journey">Return to this view</button>
      </div>`);
  };

  const scrollToBiography = () => {
    if (!biography) return;
    const targetY = biography.getBoundingClientRect().top + window.scrollY;
    window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}#biography`);
    const scrollBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "auto";
    window.scrollTo(0, targetY);
    window.requestAnimationFrame(() => {
      document.documentElement.style.scrollBehavior = scrollBehavior;
    });
  };

  const skipToFullLight = (scroll) => {
    if (genesisRunActive || genesisRunPaused) stopGenesisRun();
    if (genesisLandingActive) stopGenesisLanding();
    if (flightTimer) {
      window.clearTimeout(flightTimer);
      flightTimer = 0;
    }
    if (phase === "flight") {
      currentPlanet = null;
      phase = "ship";
      ship.style.left = "50%";
      ship.style.top = "50%";
    }
    phaseBeforeFullLight = phase === "full-light" ? phaseBeforeFullLight : phase;
    fullLight = true;
    phase = "full-light";
    updateProgress();
    renderFullLightPanel();
    announce("All four destinations are revealed. Your visited progress is unchanged.");
    if (scroll) window.requestAnimationFrame(scrollToBiography);
  };

  const beginGame = () => {
    fullLight = false;
    phase = "ship";
    currentPlanet = null;
    const query = new URLSearchParams(window.location.search);
    query.delete("start");
    query.delete("fullLight");
    const search = query.toString();
    window.history.replaceState(null, "", `${window.location.pathname}${search ? `?${search}` : ""}#game`);
    savedProgress.started = true;
    updateProgress();
    saveProgress();
    hidePanel();
    announce("Ship ready. Choose any planet to fly there.");
  };

  const resumeGame = () => {
    fullLight = false;
    if (!savedProgress.started) {
      beginGame();
      return;
    }
    currentPlanet = savedProgress.planet;
    playerX = savedProgress.x;
    playerY = savedProgress.y;
    phase = savedProgress.phase;
    if (phase === "astronaut" && currentPlanet) {
      updateProgress();
      if (currentPlanet === "genesis" && savedProgress.genesisLanded) {
        showGenesisPost(true);
        announce("Resumed on Genesis. The planet post is open.");
      } else if (currentPlanet === "genesis") {
        startGenesisRun();
      } else {
        showPlanetPanel(true);
        announce(`Resumed on ${planets.get(currentPlanet).name}.`);
      }
    } else if (phase === "docked" && currentPlanet) {
      updateProgress();
      showDockPanel(true);
      announce(`Resumed at ${planets.get(currentPlanet).name}.`);
    } else {
      phase = "ship";
      currentPlanet = null;
      updateProgress();
      hidePanel();
      announce("Journey resumed aboard the ship.");
    }
  };

  const travelTo = (stop) => {
    if (phase !== "ship") return;
    const key = stop.dataset.planet;
    const planet = planets.get(key);
    if (!planet) return;
    currentPlanet = key;
    phase = "flight";
    updateProgress();
    const stageRect = solarStage.getBoundingClientRect();
    const stopRect = stop.getBoundingClientRect();
    const x = ((stopRect.left + stopRect.width / 2 - stageRect.left) / stageRect.width) * 100;
    const y = ((stopRect.top + stopRect.height / 2 - stageRect.top) / stageRect.height) * 100;
    ship.style.left = `${x}%`;
    ship.style.top = `${y}%`;
    showPanel(`
      <p class="game-panel-kicker">IN TRANSIT</p>
      <h3 id="game-panel-title">Flying to ${planet.name}</h3>
      <p>Approaching destination.</p>`);
    announce(`Flying to ${planet.name}.`);
    flightTimer = window.setTimeout(() => {
      flightTimer = 0;
      if (phase !== "flight") return;
      phase = "docked";
      if (!savedProgress.visited.includes(key)) savedProgress.visited.push(key);
      saveProgress();
      showDockPanel(true);
      announce(`Docked at ${planet.name}. Visited ${savedProgress.visited.length} of 4 worlds.`);
    }, flightDuration);
  };

  const releaseAstronaut = () => {
    if (phase !== "docked" || !currentPlanet) return;
    const stop = planetStops.find((planet) => planet.dataset.planet === currentPlanet);
    if (stop) {
      const stageRect = solarStage.getBoundingClientRect();
      const stopRect = stop.getBoundingClientRect();
      playerX = Math.min(94, ((stopRect.left + stopRect.width / 2 - stageRect.left) / stageRect.width) * 100 + 6);
      playerY = Math.min(82, ((stopRect.top + stopRect.height / 2 - stageRect.top) / stageRect.height) * 100 + 9);
    }
    phase = "astronaut";
    updateProgress();
    saveProgress();
    if (currentPlanet === "genesis") {
      if (savedProgress.genesisLanded) {
        showGenesisPost(true);
        announce("Landed on Genesis. The planet post is ready to read.");
      } else {
        startGenesisRun();
      }
      return;
    }
    showPlanetPanel(true);
    announce(`Astronaut released on ${planets.get(currentPlanet).name}. Use arrow keys or W A S D to move.`);
  };

  const returnToShip = () => {
    if (flightTimer) {
      window.clearTimeout(flightTimer);
      flightTimer = 0;
    }
    if (!["astronaut", "docked", "flight"].includes(phase)) return;
    if (genesisPostDialog.open) genesisPostDialog.close();
    stopGenesisLanding();
    stopGenesisRun();
    phase = "ship";
    currentPlanet = null;
    astronaut.classList.remove("is-moving");
    updateProgress();
    saveProgress();
    hidePanel();
    announce("Returned to the ship. Choose another destination.");
  };

  const moveAstronaut = (direction) => {
    if (phase !== "astronaut" || genesisRunPaused || genesisLandingActive || genesisPostDialog.open) return;
    const step = 2.8;
    if (direction === "up") playerY = Math.max(12, playerY - step);
    if (direction === "down") playerY = Math.min(82, playerY + step);
    if (direction === "left") playerX = Math.max(5, playerX - step);
    if (direction === "right") playerX = Math.min(95, playerX + step);
    astronaut.style.left = `${playerX}%`;
    astronaut.style.top = `${playerY}%`;
    astronaut.classList.add("is-moving");
    if (trailTimer) window.clearTimeout(trailTimer);
    trailTimer = window.setTimeout(() => astronaut.classList.remove("is-moving"), 320);
    saveProgress();
  };

  const startAstronautDrag = (event) => {
    if (event.button !== 0 || !event.isPrimary || phase !== "astronaut"
      || genesisRunPaused || genesisLandingActive || genesisPostDialog.open) return;

    const astronautBounds = astronaut.getBoundingClientRect();
    astronautDragPointerId = event.pointerId;
    astronautDragOffsetX = event.clientX - (astronautBounds.left + astronautBounds.width / 2);
    astronautDragOffsetY = event.clientY - (astronautBounds.top + astronautBounds.height / 2);
    astronaut.setPointerCapture(event.pointerId);
    astronaut.classList.add("is-dragging", "is-moving");
    if (trailTimer) window.clearTimeout(trailTimer);
    event.preventDefault();
  };

  const moveAstronautByPointer = (event) => {
    if (event.pointerId !== astronautDragPointerId || phase !== "astronaut"
      || genesisRunPaused || genesisLandingActive || genesisPostDialog.open) return;

    const bounds = solarStage.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    playerX = Math.min(95, Math.max(5, ((event.clientX - astronautDragOffsetX - bounds.left) / bounds.width) * 100));
    playerY = Math.min(82, Math.max(12, ((event.clientY - astronautDragOffsetY - bounds.top) / bounds.height) * 100));
    astronaut.style.left = `${playerX}%`;
    astronaut.style.top = `${playerY}%`;
    event.preventDefault();
  };

  const finishAstronautDrag = (event) => {
    if (event.pointerId !== astronautDragPointerId) return;
    astronautDragPointerId = null;
    astronaut.classList.remove("is-dragging");
    if (phase === "astronaut" && !genesisRunPaused && !genesisLandingActive) {
      if (trailTimer) window.clearTimeout(trailTimer);
      trailTimer = window.setTimeout(() => astronaut.classList.remove("is-moving"), 320);
    } else {
      astronaut.classList.remove("is-moving");
    }
    saveProgress();
  };

  const openPlanetInteraction = () => {
    if (phase !== "astronaut" || !currentPlanet || genesisLandingActive || genesisPostDialog.open) return;
    if (currentPlanet === "genesis") {
      if (savedProgress.genesisLanded) showGenesisPost(true);
      else if (genesisRunActive) pauseGenesisRun();
      else if (genesisRunPaused) showGenesisPausePanel();
      else startGenesisRun();
      return;
    }
    showPlanetPanel(true);
    announce(`Planet interaction opened for ${planets.get(currentPlanet).name}.`);
  };

  const closeGenesisPost = () => {
    const activationInProgress = genesisLandingActive;
    if (genesisPostDialog.open) genesisPostDialog.close();
    updateProgress();
    solarStage.focus();
    announce(activationInProgress
      ? "Hologram closed. Genesis post activation will continue."
      : "Genesis post closed. Press E or Interact to read it again.");
  };

  genesisPostDialog.addEventListener("close", () => {
    if (phase === "astronaut" && currentPlanet === "genesis" && savedProgress.genesisLanded) {
      solarStage.focus();
      announce("Genesis post closed. Press E or Interact to read it again.");
    }
  });

  const returnFromFullLight = () => {
    fullLight = false;
    phase = phaseBeforeFullLight;
    if (phase === "full-light") phase = savedProgress.started ? "ship" : "start";
    updateProgress();
    if (phase === "start") showStartPanel();
    else if (phase === "docked" && currentPlanet) showDockPanel(false);
    else if (phase === "astronaut" && currentPlanet === "genesis") {
      if (savedProgress.genesisLanded) showGenesisPost(false);
      else showPanel(`
        <p class="game-panel-kicker">GENESIS / READY FOR APPROACH</p>
        <h3 id="game-panel-title">Back to the asteroid field.</h3>
        <p>Survive the 20-second flight to land and reveal the Genesis post.</p>
        <div class="game-panel-actions">
          <button class="game-panel-primary" type="button" data-game-action="retry-genesis-run">Start asteroid run</button>
          <button class="game-panel-secondary" type="button" data-game-action="return-ship">Return to ship</button>
        </div>`);
    } else if (phase === "astronaut" && currentPlanet) showPlanetPanel(false);
    else hidePanel();
    announce("Returned to the solar system view.");
  };

  const resetProgress = () => {
    if (genesisPostDialog.open) genesisPostDialog.close();
    stopGenesisLanding();
    stopGenesisRun();
    if (flightTimer) window.clearTimeout(flightTimer);
    flightTimer = 0;
    savedProgress.visited = [];
    savedProgress.started = false;
    savedProgress.phase = "ship";
    savedProgress.planet = null;
    savedProgress.x = 50;
    savedProgress.y = 50;
    savedProgress.genesisLanded = false;
    phase = "start";
    currentPlanet = null;
    playerX = 50;
    playerY = 50;
    fullLight = false;
    ship.style.left = "50%";
    ship.style.top = "50%";
    if (storageAvailable) {
      try {
        window.localStorage.removeItem(storageKey);
      } catch {
        showStorageIssue();
      }
    }
    updateProgress();
    showStartPanel();
    announce("Progress reset. No worlds are marked as visited.");
  };

  const handleAction = (action) => {
    if (action === "start") beginGame();
    if (action === "resume") resumeGame();
    if (action === "reset") resetProgress();
    if (action === "skip") skipToFullLight(true);
    if (action === "release") releaseAstronaut();
    if (action === "resume-genesis-run") resumeGenesisRun();
    if (action === "retry-genesis-run") startGenesisRun();
    if (action === "interact") openPlanetInteraction();
    if (action === "return-ship") returnToShip();
    if (action === "close-genesis-post") closeGenesisPost();
    if (action === "close-panel") hidePanel();
    if (action === "read-bio") scrollToBiography();
    if (action === "return-journey") returnFromFullLight();
  };

  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest("[data-game-action]");
    if (button) handleAction(button.dataset.gameAction);
  });
  planetStops.forEach((stop) => stop.addEventListener("click", () => travelTo(stop)));
  touchMoveButtons.forEach((button) => {
    button.addEventListener("click", () => moveAstronaut(button.dataset.move));
  });
  astronaut.addEventListener("pointerdown", startAstronautDrag);
  astronaut.addEventListener("pointermove", moveAstronautByPointer);
  astronaut.addEventListener("pointerup", finishAstronautDrag);
  astronaut.addEventListener("pointercancel", finishAstronautDrag);
  astronaut.addEventListener("lostpointercapture", finishAstronautDrag);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (genesisPostDialog.open) {
        event.preventDefault();
        closeGenesisPost();
        return;
      }
      if (phase === "full-light") returnFromFullLight();
      else if (["astronaut", "docked", "flight"].includes(phase)) returnToShip();
      return;
    }
    if (genesisPostDialog.open) return;
    if (phase !== "astronaut" || event.altKey || event.ctrlKey || event.metaKey) return;
    const key = event.key.toLowerCase();
    const directions = {
      arrowup: "up", w: "up",
      arrowdown: "down", s: "down",
      arrowleft: "left", a: "left",
      arrowright: "right", d: "right"
    };
    if (directions[key]) {
      event.preventDefault();
      moveAstronaut(directions[key]);
    } else if (key === "e" || key === "enter") {
      event.preventDefault();
      openPlanetInteraction();
    }
  });

  updateProgress();
  if (new URLSearchParams(window.location.search).get("fullLight") === "1") {
    skipToFullLight(true);
  } else if (new URLSearchParams(window.location.search).get("start") === "1") {
    beginGame();
  } else {
    showStartPanel();
    if (savedProgress.started) announce("Saved journey available. Choose Resume journey or start from the ship.");
  }
}