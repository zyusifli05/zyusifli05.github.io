document.documentElement.classList.add("js");

// EDIT HERE: Set the Home profile photo path.
const PORTRAIT_SRC = "assets/images/profile.jpg";
// EDIT HERE: Set the photo shown only inside the astronaut's visor.
const ASTRONAUT_PORTRAIT_SRC = "assets/images/astronaut-portrait.jpeg";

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
        <path d="M180 66 C222 66 250 83 255 112 L251 147 C246 168 217 181 180 182 C143 181 114 168 109 147 L105 112 C110 83 138 66 180 66 Z" />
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
        <path d="M180 35 C235 35 270 72 272 119 C274 164 247 195 215 205 L145 205 C113 195 86 164 88 119 C90 72 125 35 180 35 Z" fill="url(#suit-${clipId})" stroke="#303b49" stroke-width="6" />
        <path d="M180 48 C227 48 260 79 261 117 C262 153 240 178 210 190 L150 190 C120 178 98 153 99 117 C100 79 133 48 180 48 Z" fill="#263544" stroke="#bd865f" stroke-width="6" />
        <path d="M180 66 C222 66 250 83 255 112 L251 147 C246 168 217 181 180 182 C143 181 114 168 109 147 L105 112 C110 83 138 66 180 66 Z" fill="url(#visor-${clipId})" />
        <!-- EDIT HERE: Adjust x, y, width, and height to fine-tune the visor portrait crop. -->
        <image class="astronaut-portrait" x="105" y="66" width="150" height="116" preserveAspectRatio="xMidYMin slice" clip-path="url(#visor-clip-${clipId})" />
        <path d="M124 99 Q147 76 181 77" fill="none" stroke="#e9f1f3" stroke-linecap="round" stroke-opacity=".58" stroke-width="5" />
        <path d="M220 137 L226 147 L237 152 L226 157 L220 167 L214 157 L203 152 L214 147 Z" fill="#f3f5ef" opacity=".96" />
        <path d="M116 117 Q119 153 147 170" fill="none" stroke="#e2ebef" stroke-linecap="round" stroke-opacity=".28" stroke-width="4" />
        <path class="finale-visor-reflection" d="M112 145 Q121 171 149 181 M211 181 Q239 170 248 145" fill="none" stroke="#ffd889" stroke-linecap="round" stroke-width="5" />
        <path d="M180 36 V20" fill="none" stroke="#bd865f" stroke-linecap="round" stroke-width="5" />
        <circle cx="180" cy="17" r="7" fill="#e1ae83" stroke="#303b49" stroke-width="3" />
        <ellipse cx="92" cy="120" rx="8" ry="19" fill="#c99570" stroke="#303b49" stroke-width="4" />
        <ellipse cx="268" cy="120" rx="8" ry="19" fill="#c99570" stroke="#303b49" stroke-width="4" />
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

const setHomeProfilePhoto = (photo) => {
  photo.style.display = "block";
  const placeholder = photo.parentElement.querySelector(".profile-photo-placeholder");
  if (placeholder) placeholder.hidden = true;
};

if (ASTRONAUT_PORTRAIT_SRC) {
  const astronautPortraitCheck = new Image();
  astronautPortraitCheck.addEventListener("load", () => {
    setAstronautPortrait(ASTRONAUT_PORTRAIT_SRC);
  });
  astronautPortraitCheck.addEventListener("error", () => {
    console.error(`Could not load astronaut portrait: ${ASTRONAUT_PORTRAIT_SRC}`);
  });
  astronautPortraitCheck.src = ASTRONAUT_PORTRAIT_SRC;
}

if (PORTRAIT_SRC) {
  profilePhotos.forEach((photo) => {
    photo.addEventListener("load", () => setHomeProfilePhoto(photo));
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

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  const portfolioRevealTargets = document.querySelectorAll([
    ".home-quote",
    ".profile-preview",
    ".portfolio-scroll-cue",
    ".hero-copy > *",
    ".space-art",
    ".page-heading > *",
    ".about-feature > *",
    ".bio-content-heading > *",
    "#bio-lock-screen > *",
    ".bio-slot",
    ".bio-world-database > *",
    ".bio-record",
    ".archive-index > *",
    ".archive-entry-header",
    ".archive-media > *",
    ".archive-details > *",
    ".projects-return",
    ".site-footer"
  ].join(","));
  const portfolioRevealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -24px 0px" });
  const pendingPortfolioRevealTargets = new Set();
  const observePortfolioTarget = (element) => {
    if (element.closest("[hidden]")) {
      pendingPortfolioRevealTargets.add(element);
      return;
    }
    element.classList.add("scroll-reveal");
    portfolioRevealObserver.observe(element);
  };

  portfolioRevealTargets.forEach((element) => {
    observePortfolioTarget(element);
  });

  if (pendingPortfolioRevealTargets.size) {
    const hiddenContentObserver = new MutationObserver(() => {
      pendingPortfolioRevealTargets.forEach((element) => {
        if (element.closest("[hidden]")) return;
        pendingPortfolioRevealTargets.delete(element);
        observePortfolioTarget(element);
      });
      if (!pendingPortfolioRevealTargets.size) hiddenContentObserver.disconnect();
    });
    hiddenContentObserver.observe(document.body, { attributes: true, attributeFilter: ["hidden"], subtree: true });
  }
}

const solarStage = document.querySelector("#solar-stage");

if (solarStage) {
  const gamePanel = document.querySelector("#game-panel");
  const gamePanelContent = document.querySelector("#game-panel-content");
  const solarSystemSection = document.querySelector(".solar-system-section");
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
  const releaseAstronautButton = document.querySelector("#game-release-astronaut");
  const biography = document.querySelector("#biography");
  const biographyLockScreen = document.querySelector("#bio-lock-screen");
  const biographyDatabase = document.querySelector("#bio-database");
  const biographyWorldRecords = document.querySelector("#bio-world-records");
  const biographyUnlockButton = document.querySelector("#bio-unlock-database");
  const bioReturnButton = document.querySelector("#bio-return-to-game");
  const genesisField = document.querySelector("#genesis-asteroid-field");
  const genesisLandingScene = document.querySelector("#genesis-landing-scene");
  const genesisLandingCaption = document.querySelector("#genesis-landing-caption");
  const genesisRunHud = document.querySelector("#genesis-run-hud");
  const genesisRunTime = document.querySelector("#genesis-run-time");
  const genesisRunHull = document.querySelector("#genesis-run-hull");
  const genesisPostTemplate = document.querySelector("#genesis-post-template");
  const technosPostTemplate = document.querySelector("#technos-post-template");
  const genesisPostDialog = document.querySelector("#genesis-post-dialog");
  const genesisPostDialogContent = document.querySelector("#genesis-post-dialog-content");
  const technosPostScene = document.querySelector("#technos-post-scene");
  const technosPostCaption = document.querySelector("#technos-post-caption");
  const technosChallengeDialog = document.querySelector("#technos-challenge-dialog");
  const technosConstellationSky = document.querySelector("#technos-constellation-sky");
  const technosCurrentSkill = document.querySelector("#technos-current-skill");
  const technosCurrentRoute = document.querySelector("#technos-current-route");
  const technosChallengeStatus = document.querySelector("#technos-challenge-status");
  const technosSkillProgress = document.querySelector("#technos-skill-progress");
  const technosSkillReveal = document.querySelector("#technos-skill-reveal");
  const technosAdvanceButton = document.querySelector("#technos-advance");
  const beaconPostTemplate = document.querySelector("#beacon-post-template");
  const beaconPostScene = document.querySelector("#beacon-post-scene");
  const beaconPostCaption = document.querySelector("#beacon-post-caption");
  const beaconMatchDialog = document.querySelector("#beacon-match-dialog");
  const forgePostTemplate = document.querySelector("#forge-post-template");
  const forgeCodeTemplate = document.querySelector("#forge-code-template");
  const forgePostScene = document.querySelector("#forge-post-scene");
  const forgePostCaption = document.querySelector("#forge-post-caption");
  const beaconMemoryGrid = document.querySelector("#beacon-memory-grid");
  const beaconMatchCount = document.querySelector("#beacon-match-count");
  const beaconMatchStatus = document.querySelector("#beacon-match-status");
  const beaconProjectPreviewEmpty = document.querySelector("#beacon-project-preview-empty");
  const beaconProjectPreviewContent = document.querySelector("#beacon-project-preview-content");
  const beaconContinueButton = document.querySelector("#beacon-continue-button");
  const gameImmersiveEnterButton = document.querySelector("#game-immersive-enter");
  const immersiveExitButton = document.querySelector("#game-immersive-exit");
  const finaleDialog = document.querySelector("#solar-finale-dialog");
  const finaleScreen = document.querySelector("#solar-finale-screen");
  const finaleSkipButton = document.querySelector("#solar-finale-skip");
  const finaleFutureGoal = document.querySelector("#finale-future-goal");
  const storageKey = "first-light-solar-progress-v1";
  const genesisRunDuration = 20000;
  const genesisHullMax = 12;
  const postThemeClasses = [
    "post-theme-genesis",
    "post-theme-technos",
    "post-theme-forge-prime",
    "post-theme-beacon"
  ];
  const planets = new Map([
    ["genesis", { name: "Genesis", description: "A quiet green world. Navigate the asteroid field to reveal its three-part story post." }],
    ["technos", { name: "Technos", description: "A world of blue circuits and quiet light. Restore three skill constellations to activate its archive." }],
    ["forge-prime", { name: "Forge Prime", description: "A copper-red world with a warm horizon. Approach the signal post and decipher its code to reveal the contact page." }],
    ["beacon", { name: "Beacon", description: "A small golden world above the dark. Match three project pairs to reveal the Beacon archive." }]
  ]);
  const technosConstellations = [
    { nodes: [{ x: 145, y: 145 }, { x: 305, y: 340 }, { x: 450, y: 155 }], order: [0, 1, 2, 0] },
    { nodes: [{ x: 670, y: 105 }, { x: 855, y: 245 }, { x: 745, y: 420 }, { x: 555, y: 285 }], order: [0, 1, 2, 3, 0] },
    { nodes: [{ x: 420, y: 90 }, { x: 530, y: 175 }, { x: 500, y: 315 }, { x: 365, y: 350 }, { x: 320, y: 205 }], order: [0, 2, 4, 1, 3, 0] }
  ];
  const savedProgress = {
    visited: [],
    started: false,
    phase: "ship",
    planet: null,
    x: 50,
    y: 50,
    genesisLanded: false,
    technosConstellations: [],
    technosPostActivated: false,
    beaconMatchedProjects: [],
    beaconPostActivated: false,
    forgeApproached: false,
    forgeDialDecoded: false,
    forgeWordDecoded: false,
    forgeCodeSolved: false,
    forgePostActivated: false,
    databaseUnlocked: false,
    starIgnited: false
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
  let astronautReleasing = false;
  let astronautReleaseTimer = 0;
  let fullLight = false;
  let phaseBeforeFullLight = "start";
  let flightTimer = 0;
  let trailTimer = 0;
  let genesisRunActive = false;
  let genesisRunPaused = false;
  let genesisLandingActive = false;
  let genesisLandingTimer = 0;
  let genesisEntryTimer = 0;
  let technosPostActive = false;
  let beaconPostActive = false;
  let forgePostActive = false;
  let technosChallengeShape = 0;
  let technosConnectedStars = [];
  let technosDragPointerId = null;
  let technosDragFrom = null;
  let technosPreviewLine = null;
  let technosIgnoreClickUntil = 0;
  let technosAwaitingAdvance = false;
  let technosShownSkillIndex = -1;
  let beaconCards = [];
  let beaconFlippedCards = [];
  let beaconMatchLocked = false;
  let beaconFlipTimer = 0;
  let beaconPreviewProject = null;
  let forgeDialValue = 10;
  let forgeDialPointerId = null;
  let forgePuzzleMode = "dial";
  let forgeWordGuesses = [];
  let technosJustCompletedIndex = -1;
  let finaleTimer = 0;
  let finaleRunId = 0;
  let currentPostPlanet = null;
  let currentPostScene = null;
  let genesisRunElapsed = 0;
  let genesisLastFrame = 0;
  let genesisNextAsteroid = 0.55;
  let genesisHull = genesisHullMax;
  let genesisInvulnerableUntil = 0;
  let genesisFrameId = 0;
  let genesisDisplayedSeconds = -1;
  let genesisAsteroids = [];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const compactGameMotion = window.matchMedia("(max-width: 700px), (pointer: coarse)").matches;
  const genesisLandingEntryDelay = reducedMotion ? 100 : compactGameMotion ? 180 : 1450;
  const genesisPostApproachDuration = reducedMotion ? 100 : compactGameMotion ? 260 : 1250;
  const genesisPostLoadingDuration = reducedMotion ? 100 : compactGameMotion ? 220 : 1300;
  const genesisPostHologramDuration = reducedMotion ? 100 : compactGameMotion ? 320 : 1750;
  const genesisPostExpandDuration = reducedMotion ? 100 : compactGameMotion ? 360 : 1550;
  const flightDuration = reducedMotion ? 0 : compactGameMotion ? 520 : 920;
  const astronautReleaseLaunchDuration = reducedMotion ? 1 : compactGameMotion ? 240 : 340;
  const astronautReleaseFlightDuration = reducedMotion ? 1 : compactGameMotion ? 620 : 1080;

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
        savedProgress.technosConstellations = Array.isArray(parsed.technosConstellations)
          ? [...new Set(parsed.technosConstellations.filter((index) => Number.isInteger(index)
            && index >= 0 && index < technosConstellations.length))]
          : [];
        savedProgress.technosPostActivated = parsed.technosPostActivated === true;
        savedProgress.beaconMatchedProjects = Array.isArray(parsed.beaconMatchedProjects)
          ? [...new Set(parsed.beaconMatchedProjects.filter((index) => Number.isInteger(index)
            && index >= 0 && index < 3))]
          : [];
        savedProgress.beaconPostActivated = parsed.beaconPostActivated === true;
        savedProgress.forgeApproached = parsed.forgeApproached === true;
        savedProgress.forgeDialDecoded = parsed.forgeDialDecoded === true;
        savedProgress.forgeWordDecoded = parsed.forgeWordDecoded === true;
        savedProgress.forgeCodeSolved = savedProgress.forgeDialDecoded && savedProgress.forgeWordDecoded;
        savedProgress.forgePostActivated = savedProgress.forgeCodeSolved && parsed.forgePostActivated === true;
        savedProgress.databaseUnlocked = parsed.databaseUnlocked === true;
        savedProgress.starIgnited = parsed.starIgnited === true;
      }
    }
  } catch {
    showStorageIssue();
  }

  const announce = (message) => {
    liveMessage.textContent = message;
  };

  const completedWorldCount = () => [
    savedProgress.genesisLanded,
    savedProgress.technosPostActivated,
    savedProgress.forgePostActivated,
    savedProgress.beaconPostActivated
  ].filter(Boolean).length;

  const cleanBiographyClone = (element) => {
    element.querySelectorAll("[id], [aria-labelledby]").forEach((node) => {
      node.removeAttribute("id");
      node.removeAttribute("aria-labelledby");
    });
    return element;
  };

  const renderBiographyRecords = () => {
    const records = [
      { key: "genesis", template: genesisPostTemplate, label: "Genesis · Personal story" },
      { key: "technos", template: technosPostTemplate, label: "Technos · Skills" },
      { key: "forge-prime", template: forgePostTemplate, label: "Forge Prime · Contact" }
    ];
    const renderedRecords = records.map(({ key, template, label }) => {
      const source = template.content.querySelector("article");
      const record = document.createElement("article");
      record.className = `bio-world-record bio-record-${key}`;

      const kicker = document.createElement("p");
      kicker.className = "bio-record-kicker";
      kicker.textContent = `RECOVERED RECORD / ${key.toUpperCase()}`;
      const heading = document.createElement("h3");
      heading.textContent = `${label} — ${source.querySelector("h3").textContent.trim()}`;
      record.append(kicker, heading);

      [...source.children]
        .filter((child) => child.tagName === "SECTION")
        .forEach((section) => {
          const copy = cleanBiographyClone(section.cloneNode(true));
          copy.classList.add("bio-record-field");
          record.append(copy);
        });
      return record;
    });
    biographyWorldRecords.replaceChildren(...renderedRecords);
  };

  const updateBiographyAccess = () => {
    if (!biographyLockScreen || !biographyDatabase || !biographyWorldRecords) return;
    const unlocked = savedProgress.databaseUnlocked || completedWorldCount() === planets.size;
    biographyLockScreen.hidden = unlocked;
    biographyDatabase.hidden = !unlocked;
    if (unlocked && biographyWorldRecords.childElementCount === 0) renderBiographyRecords();
  };

  const addFinalePrompt = (root) => {
    if (completedWorldCount() !== planets.size || savedProgress.starIgnited) return;
    const actions = root.querySelector(".game-panel-actions");
    if (!actions || actions.querySelector('[data-game-action="begin-finale"]')) return;
    const note = document.createElement("p");
    note.className = "finale-unlock-note";
    note.textContent = "All four world records are complete. Beacon is ready to finish the transmission.";
    actions.before(note);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "game-panel-primary finale-unlock-button";
    button.dataset.gameAction = "begin-finale";
    button.textContent = "Complete Beacon transmission";
    actions.append(button);
  };

  finaleDialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    announce("Use Skip sequence, Explore the illuminated system, or Replay journey to leave the finale.");
  });

  const updateProgress = () => {
    const count = savedProgress.visited.length;
    progressStatus.textContent = `${count} of 4 worlds visited.${storageMessage}`;
    resumeButton.hidden = !savedProgress.started;
    resetButton.disabled = !savedProgress.started && count === 0 && !savedProgress.databaseUnlocked;
    releaseAstronautButton.hidden = phase !== "docked";
    gameImmersiveEnterButton.hidden = document.body.classList.contains("game-immersive");
    immersiveExitButton.hidden = !document.body.classList.contains("game-immersive")
      || !["start", "ship"].includes(phase);
    if (phase === "docked" && currentPlanet) {
      const planetName = planets.get(currentPlanet).name;
      releaseAstronautButton.setAttribute(
        "aria-label",
        currentPlanet === "genesis"
          ? "Release astronaut to enter the Genesis asteroid field"
          : `Release astronaut on ${planetName}`
      );
    }

    planetStops.forEach((stop) => {
      const key = stop.dataset.planet;
      const planet = planets.get(key);
      const visited = savedProgress.visited.includes(key);
      stop.classList.toggle("is-visited", visited);
      stop.classList.toggle("is-current", phase === "astronaut" && currentPlanet === key);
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
      && !astronautReleasing
      && !genesisLandingActive && !technosPostActive && !beaconPostActive && !forgePostActive
      && !genesisPostDialog.open && !technosChallengeDialog.open && !beaconMatchDialog.open;
    touchMoveButtons.forEach((button) => {
      button.disabled = !walking;
    });
    touchInteractButton.disabled = !walking;
    touchReturnButton.disabled = astronautReleasing || !["astronaut", "docked"].includes(phase);
    solarStage.dataset.phase = phase;
    solarStage.dataset.encounter = genesisLandingActive
      ? "genesis-landing"
      : technosPostActive ? "technos-landing"
      : beaconPostActive ? "beacon-landing"
      : forgePostActive ? "forge-landing"
      : genesisRunActive || genesisRunPaused ? "genesis-field" : "none";
    solarStage.classList.toggle("is-full-light", fullLight);
    solarStage.classList.toggle("is-star-ignited", savedProgress.starIgnited);
    solarStage.classList.toggle("is-thrusting", walking);
    if (phase === "astronaut" && currentPlanet && !astronautReleasing) {
      const position = clampAstronautToPlanet(playerX, playerY);
      playerX = position.x;
      playerY = position.y;
    }
    astronaut.style.left = `${playerX}%`;
    astronaut.style.top = `${playerY}%`;
    if (phase === "ship" || phase === "start") {
      ship.style.left = "50%";
      ship.style.top = "50%";
    }
    updateBiographyAccess();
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
    positionGamePanelAwayFromAstronaut();
    if (focusSelector) focusPanelAction(focusSelector);
  };

  const hidePanel = () => {
    const shouldRestoreFocus = gamePanel.contains(document.activeElement);
    gamePanel.hidden = true;
    gamePanel.classList.remove("is-left", "is-bottom");
    if (shouldRestoreFocus) solarStage.focus();
  };

  const startPanelMarkup = () => {
    const endingReady = completedWorldCount() === planets.size && !savedProgress.starIgnited;
    const endingComplete = savedProgress.starIgnited;
    const heading = endingComplete ? "The star is awake."
      : endingReady ? "Beacon has one last signal."
      : "A quiet system.";
    const description = endingComplete
      ? "The solar system is illuminated. Continue exploring or begin the journey again."
      : endingReady
        ? "All four worlds are complete. Finish the Beacon transmission to ignite the star."
        : "The star is dark. Wake the ship when you are ready to explore.";
    const action = endingComplete
      ? '<button class="game-panel-primary" type="button" data-game-action="continue-illuminated">Explore the illuminated system</button><button class="game-panel-secondary" type="button" data-game-action="replay-journey">Replay journey</button>'
      : endingReady
        ? '<button class="game-panel-primary" type="button" data-game-action="begin-finale">Complete Beacon transmission</button>'
        : `<button class="game-panel-primary" type="button" data-game-action="start">Wake the ship</button>
      ${savedProgress.started ? '<button class="game-panel-secondary" type="button" data-game-action="resume">Resume journey</button>' : ""}`;
    return `
    <p class="game-panel-kicker">MISSION CONTROL</p>
    <h3 id="game-panel-title">${heading}</h3>
    <p>${description}</p>
    <div class="game-panel-actions">
      ${action}
      <button class="game-panel-secondary" type="button" data-game-action="skip">Skip to full light</button>
    </div>`;
  };

  const showStartPanel = () => {
    showPanel(startPanelMarkup());
  };

  const showDockPanel = (focus) => {
    const planet = planets.get(currentPlanet);
    const arrivalPrompt = currentPlanet === "genesis"
      ? "Release the astronaut to enter the asteroid field and reach the Genesis post. Use the highlighted button here or the separate stage control."
      : `Release the astronaut to explore ${planet.name}. Use the highlighted button here or the separate stage control.`;
    showPanel(`
      <p class="game-panel-kicker">DOCKING COMPLETE</p>
      <h3 id="game-panel-title">${planet.name}</h3>
      <p>${arrivalPrompt}</p>
      <div class="game-panel-actions">
        <button class="game-panel-primary" type="button" data-game-action="release">Release astronaut</button>
        <button class="game-panel-secondary" type="button" data-game-action="return-ship">Return to ship</button>
      </div>`);
    if (focus) focusPanelAction('[data-game-action="release"]');
  };

  const showPlanetPanel = (focus) => {
    const planet = planets.get(currentPlanet);
    if (currentPlanet === "technos") {
      showTechnosArchivePanel(focus);
      return;
    }
    if (currentPlanet === "beacon") {
      showBeaconArchivePanel(focus);
      return;
    }
    if (currentPlanet === "forge-prime") {
      showForgeSignalPanel(focus);
      return;
    }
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

  const showTechnosArchivePanel = (focus) => {
    const completeCount = savedProgress.technosConstellations.length;
    const allConstellationsComplete = completeCount === technosConstellations.length;
    const actionLabel = savedProgress.technosPostActivated
      ? "Open skill archive"
      : allConstellationsComplete ? "Activate skill archive" : "Restore the constellations";
    const actionName = savedProgress.technosPostActivated
      ? "open-technos-post"
      : "start-technos-challenge";
    const description = savedProgress.technosPostActivated
      ? "The three skill constellations are restored. Reopen the Technos archive."
      : allConstellationsComplete
        ? "All three constellations are ready. Activate the skill archive."
        : `The Technos skill archive is locked. Restore all three constellations to activate it. ${completeCount} of 3 restored.`;
    showPanel(`
      <p class="game-panel-kicker">TECHNOS / PLANET INTERACTION</p>
      <h3 id="game-panel-title">The sealed skill archive</h3>
      <p>${description}</p>
      <div class="game-panel-actions">
        <button class="game-panel-primary" type="button" data-game-action="${actionName}">${actionLabel}</button>
        <button class="game-panel-secondary" type="button" data-game-action="return-ship">Return to ship</button>
      </div>`, focus ? `[data-game-action="${actionName}"]` : undefined);
  };

  const showBeaconArchivePanel = (focus) => {
    const completeCount = savedProgress.beaconMatchedProjects.length;
    const allProjectsMatched = completeCount === 3;
    const actionLabel = savedProgress.beaconPostActivated
      ? "Open project archive"
      : allProjectsMatched ? "Activate project archive" : "Match project cards";
    const actionName = savedProgress.beaconPostActivated
      ? "open-beacon-post"
      : "start-beacon-match";
    const description = savedProgress.beaconPostActivated
      ? "All three project pairs are restored. Reopen the Beacon archive."
      : allProjectsMatched
        ? "All three project pairs are matched. Activate the Beacon archive."
        : `Match the space-themed cards to reveal three project previews. ${completeCount} of 3 pairs matched.`;
    showPanel(`
      <p class="game-panel-kicker">BEACON / PLANET INTERACTION</p>
      <h3 id="game-panel-title">The Beacon archive</h3>
      <p>${description}</p>
      <div class="game-panel-actions">
        <button class="game-panel-primary" type="button" data-game-action="${actionName}">${actionLabel}</button>
        <button class="game-panel-secondary" type="button" data-game-action="return-ship">Return to ship</button>
      </div>`, focus ? `[data-game-action="${actionName}"]` : undefined);
  };

  const showForgeSignalPanel = (focus) => {
    const decodedCount = [savedProgress.forgeDialDecoded, savedProgress.forgeWordDecoded].filter(Boolean).length;
    const actionName = savedProgress.forgeCodeSolved
      ? "open-forge-post"
      : savedProgress.forgeApproached ? "open-forge-code" : "start-forge-signal";
    const actionLabel = savedProgress.forgeCodeSolved
      ? "Open contact post"
      : savedProgress.forgeApproached ? "Resume decoding" : "Approach signal post";
    const description = savedProgress.forgeCodeSolved
      ? "The contact signal is decoded. Reopen the Forge Prime contact post."
      : savedProgress.forgeApproached
        ? `The astronaut has reached the relay. Decode both the radio and word cipher to unlock the contact post. ${decodedCount} of 2 transmissions decoded.`
        : "A copper relay waits on the planet. Approach it, then solve both the radio and word cipher to unlock the contact post.";
    showPanel(`
      <p class="game-panel-kicker">FORGE PRIME / CONTACT RELAY</p>
      <h3 id="game-panel-title">A signal in the copper dust</h3>
      <p>${description}</p>
      <div class="game-panel-actions">
        <button class="game-panel-primary" type="button" data-game-action="${actionName}">${actionLabel}</button>
        <button class="game-panel-secondary" type="button" data-game-action="return-ship">Return to ship</button>
      </div>`, focus ? `[data-game-action="${actionName}"]` : undefined);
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

  const stopPlanetPostActivation = () => {
    if (genesisLandingTimer) window.clearTimeout(genesisLandingTimer);
    if (genesisEntryTimer) window.clearTimeout(genesisEntryTimer);
    genesisLandingTimer = 0;
    genesisEntryTimer = 0;
    genesisLandingActive = false;
    technosPostActive = false;
    beaconPostActive = false;
    forgePostActive = false;
    [genesisLandingScene, technosPostScene, beaconPostScene, forgePostScene].forEach((scene) => {
      scene.hidden = true;
      scene.classList.remove("is-landed", "is-entering", "is-loading", "is-hologram", "is-expanding");
    });
    genesisPostDialog.classList.remove(...postThemeClasses);
    genesisLandingCaption.textContent = "LANDING ON GENESIS";
    technosPostCaption.textContent = "LANDING ON TECHNOS";
    beaconPostCaption.textContent = "LANDING ON BEACON";
    forgePostCaption.textContent = "LANDING ON FORGE PRIME";
    astronaut.classList.remove("is-landing", "is-entering-post");
    currentPostPlanet = null;
    currentPostScene = null;
    genesisPostDialog.classList.remove("is-hologram", "is-projecting", "is-expanding", "is-screen-ready");
    genesisPostDialog.classList.remove("is-forge-code");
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
    genesisRunHull.textContent = `Hull ${genesisHull} / ${genesisHullMax}`;
  };

  const showPlanetPost = (template, planetName, focus, hologram = false, planetKey = currentPlanet) => {
    hidePanel();
    genesisPostDialogContent.innerHTML = template.innerHTML;
    genesisPostDialog.scrollTop = 0;
    addFinalePrompt(genesisPostDialogContent);
    genesisPostDialog.classList.remove(...postThemeClasses);
    if (postThemeClasses.includes(`post-theme-${planetKey}`)) {
      genesisPostDialog.classList.add(`post-theme-${planetKey}`);
    }
    genesisPostDialog.querySelector("#planet-post-location").textContent = `${planetName.toUpperCase()} FIELD POST`;
    genesisPostDialog.querySelector("#planet-post-footnote").textContent = `${planetName.toUpperCase()} · FIELD NOTES 01`;
    const closeButton = genesisPostDialog.querySelector("#genesis-post-close");
    closeButton.setAttribute("aria-label", `Close ${planetName} post`);
    closeButton.disabled = false;
    if (!genesisPostDialog.open) {
      genesisPostDialog.classList.remove("is-hologram", "is-projecting", "is-expanding", "is-screen-ready");
      if (hologram) genesisPostDialog.classList.add("is-hologram");
      else if (reducedMotion) genesisPostDialog.classList.add("is-screen-ready");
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

  const showGenesisPost = (focus) => showPlanetPost(genesisPostTemplate, "Genesis", focus, false, "genesis");
  const showTechnosPost = (focus) => showPlanetPost(technosPostTemplate, "Technos", focus, false, "technos");
  const showBeaconPost = (focus) => showPlanetPost(beaconPostTemplate, "Beacon", focus, false, "beacon");
  const showGenesisPausePanel = () => {
    showPanel(`
      <p class="game-panel-kicker">GENESIS / FLIGHT PAUSED</p>
      <h3 id="game-panel-title">Take a breather.</h3>
      <p>${Math.max(0, Math.ceil((genesisRunDuration - genesisRunElapsed) / 1000))} seconds remain in the asteroid field. Hull: ${genesisHull} of ${genesisHullMax}.</p>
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

  const schedulePostActivation = (callback, delay) => {
    if (genesisLandingTimer) window.clearTimeout(genesisLandingTimer);
    genesisLandingTimer = window.setTimeout(() => {
      genesisLandingTimer = 0;
      if (genesisLandingActive || technosPostActive || beaconPostActive || forgePostActive) callback();
    }, delay);
  };

  const finishPostActivation = () => {
    const planet = currentPostPlanet;
    const postIsOpen = genesisPostDialog.open;
    genesisLandingActive = false;
    technosPostActive = false;
    beaconPostActive = false;
    forgePostActive = false;
    if (currentPostScene) {
      currentPostScene.hidden = true;
      currentPostScene.classList.remove("is-landed", "is-entering", "is-loading", "is-hologram", "is-expanding");
    }
    astronaut.classList.remove("is-landing", "is-entering-post");
    genesisPostDialog.classList.add("is-screen-ready");
    genesisPostDialog.classList.remove("is-hologram", "is-projecting", "is-expanding");
    const closeButton = genesisPostDialog.querySelector("#genesis-post-close");
    if (closeButton) closeButton.disabled = false;
    if (planet === "genesis") savedProgress.genesisLanded = true;
    if (planet === "technos") savedProgress.technosPostActivated = true;
    if (planet === "beacon") savedProgress.beaconPostActivated = true;
    if (planet === "forge-prime") savedProgress.forgePostActivated = true;
    if (postIsOpen) addFinalePrompt(genesisPostDialogContent);
    currentPostPlanet = null;
    currentPostScene = null;
    saveProgress();
    updateProgress();
    if (postIsOpen) {
      window.requestAnimationFrame(() => genesisPostDialog.querySelector("#genesis-post-close").focus());
    }
    const planetName = planets.get(planet).name;
    announce(postIsOpen
      ? `The ${planetName} post has expanded to full screen.`
      : `${planetName} post activation is complete. Press E or Interact to read it.`);
  };

  const setFinalePhase = (phaseName) => {
    finaleScreen.dataset.finalePhase = phaseName;
    finaleScreen.querySelectorAll("[data-finale-scene]").forEach((scene) => {
      scene.setAttribute("aria-hidden", `${scene.dataset.finaleScene !== phaseName}`);
    });
    finaleSkipButton.hidden = phaseName === "ending";
    if (phaseName === "transmission") {
      announce("Beacon has received all four world records. The final transmission is beginning.");
    } else if (phaseName === "system") {
      savedProgress.starIgnited = true;
      solarStage.classList.add("is-star-ignited", "is-ignition-sweeping");
      saveProgress();
      announce("The star is igniting. Golden light is sweeping across the solar system.");
    } else if (phaseName === "astronaut") {
      solarStage.classList.remove("is-ignition-sweeping");
      announce("The sunrise reaches the astronaut. The illuminated system remains explorable.");
    } else {
      savedProgress.starIgnited = true;
      solarStage.classList.remove("is-ignition-sweeping");
      phase = "ship";
      currentPlanet = null;
      fullLight = false;
      saveProgress();
      updateProgress();
      const goal = document.querySelector("#future-goal-content");
      finaleFutureGoal.textContent = goal ? goal.textContent.trim() : "[Describe a goal I hope to work toward]";
      announce("Beacon transmission complete. The star is awake and all four worlds remain explorable.");
    }
  };

  const finishFinaleSequence = () => {
    if (finaleTimer) window.clearTimeout(finaleTimer);
    finaleTimer = 0;
    setFinalePhase("ending");
    const explore = finaleDialog.querySelector('[data-game-action="continue-illuminated"]');
    if (explore) window.requestAnimationFrame(() => explore.focus());
  };

  const advanceFinale = (runId) => {
    if (runId !== finaleRunId || !finaleDialog.open) return;
    const phaseName = finaleScreen.dataset.finalePhase;
    if (phaseName === "transmission") setFinalePhase("system");
    else if (phaseName === "system") setFinalePhase("astronaut");
    else {
      finishFinaleSequence();
      return;
    }
    finaleTimer = window.setTimeout(
      () => advanceFinale(runId),
      reducedMotion ? 100 : phaseName === "system" ? 3200 : 2400
    );
  };

  const startSolarFinale = () => {
    if (completedWorldCount() !== planets.size || savedProgress.starIgnited) return;
    if (genesisPostDialog.open) genesisPostDialog.close();
    phase = "ship";
    currentPlanet = null;
    fullLight = false;
    saveProgress();
    updateProgress();
    finaleRunId += 1;
    if (finaleTimer) window.clearTimeout(finaleTimer);
    finaleTimer = 0;
    solarStage.classList.remove("is-ignition-sweeping");
    setFinalePhase("transmission");
    if (!finaleDialog.open) finaleDialog.showModal();
    const runId = finaleRunId;
    finaleTimer = window.setTimeout(
      () => advanceFinale(runId),
      reducedMotion ? 100 : 2500
    );
  };

  const skipFinaleSequence = () => {
    if (!finaleDialog.open) return;
    finaleRunId += 1;
    finishFinaleSequence();
  };

  const continueIlluminatedSystem = () => {
    if (finaleDialog.open) finaleDialog.close();
    if (finaleTimer) window.clearTimeout(finaleTimer);
    finaleTimer = 0;
    phase = "ship";
    currentPlanet = null;
    fullLight = false;
    updateProgress();
    saveProgress();
    hidePanel();
    solarStage.focus();
    announce("The illuminated system is ready to explore. Select any planet to fly there.");
  };

  const startPostActivation = (planet) => {
    hidePanel();
    const scene = planet === "genesis" ? genesisLandingScene
      : planet === "technos" ? technosPostScene
      : planet === "beacon" ? beaconPostScene : forgePostScene;
    const caption = planet === "genesis" ? genesisLandingCaption
      : planet === "technos" ? technosPostCaption
      : planet === "beacon" ? beaconPostCaption : forgePostCaption;
    const planetName = planets.get(planet).name;
    const postTemplate = planet === "genesis" ? genesisPostTemplate
      : planet === "technos" ? technosPostTemplate
      : planet === "beacon" ? beaconPostTemplate : forgeCodeTemplate;
    genesisLandingActive = planet === "genesis";
    technosPostActive = planet === "technos";
    beaconPostActive = planet === "beacon";
    forgePostActive = planet === "forge-prime";
    currentPostPlanet = planet;
    currentPostScene = scene;
    scene.hidden = false;
    scene.classList.remove("is-landed", "is-entering", "is-loading", "is-hologram", "is-expanding");
    caption.textContent = planet === "genesis" ? "LANDING ON GENESIS"
      : planet === "technos" ? "CONSTELLATIONS ACCEPTED"
      : planet === "beacon" ? "PROJECT PAIRS ACCEPTED" : "CODE PENDING";
    astronaut.classList.remove("is-moving", "is-entering-post");
    playerX = 50;
    playerY = 80;
    updateProgress();
    window.requestAnimationFrame(() => {
      if (!genesisLandingActive && !technosPostActive && !beaconPostActive && !forgePostActive) return;
      scene.classList.add("is-landed");
      astronaut.classList.add("is-landing");
      astronaut.style.left = `${playerX}%`;
      astronaut.style.top = `${playerY}%`;
    });
    genesisEntryTimer = window.setTimeout(() => {
      genesisEntryTimer = 0;
      if (!genesisLandingActive && !technosPostActive && !beaconPostActive && !forgePostActive) return;
      scene.classList.add("is-entering");
      astronaut.classList.add("is-entering-post");
      playerY = 66;
      astronaut.style.top = `${playerY}%`;
      caption.textContent = `ACTIVATING ${planetName.toUpperCase()} POST`;
      announce(`The astronaut is activating the ${planetName} post.`);
      schedulePostActivation(() => {
        scene.classList.add("is-loading");
        caption.textContent = `LOADING ${planetName.toUpperCase()} POST`;
        announce(`Loading information from the ${planetName} planet post.`);
        schedulePostActivation(() => {
          scene.classList.add("is-hologram");
          caption.textContent = `${planetName.toUpperCase()} POST HOLOGRAM`;
          showPlanetPost(postTemplate, planetName, false, true, planet);
          if (planet === "forge-prime") {
            genesisPostDialog.classList.add("is-forge-code");
            savedProgress.forgeApproached = true;
            saveProgress();
            renderForgePuzzle();
            window.requestAnimationFrame(() => {
              const dial = genesisPostDialogContent.querySelector("#forge-radio-dial");
              if (dial) dial.focus();
            });
            announce("Forge Prime relay reached. Choose a radio or word decoder to crack the contact code.");
            return;
          }
          announce(`The ${planetName} post hologram is active.`);
          schedulePostActivation(() => {
            genesisPostDialog.classList.add("is-expanding");
            scene.classList.add("is-expanding");
            caption.textContent = "EXPANDING FIELD NOTES";
            announce(`The ${planetName} post hologram is expanding to full screen.`);
            schedulePostActivation(finishPostActivation, genesisPostExpandDuration);
          }, genesisPostHologramDuration);
        }, genesisPostLoadingDuration);
      }, genesisPostApproachDuration);
    }, genesisLandingEntryDelay);
    announce(planet === "genesis"
      ? "Asteroid run complete. The astronaut is landing on Genesis."
      : planet === "technos"
        ? "All skill constellations complete. The Technos post is activating."
        : planet === "beacon"
          ? "All project pairs matched. The Beacon post is activating."
          : "The astronaut is approaching the Forge Prime signal post.");
  };

  const forgeDialTarget = 16;
  const forgeDialMax = 23;
  const forgeFrequency = (value) => `${(87.5 + value * 0.5).toFixed(1)} MHz`;

  const updateForgeDial = () => {
    const dial = genesisPostDialogContent.querySelector("#forge-radio-dial");
    const output = genesisPostDialogContent.querySelector("#forge-frequency");
    const needle = genesisPostDialogContent.querySelector("#forge-radio-needle");
    const meter = genesisPostDialogContent.querySelector(".forge-signal-meter");
    const strengthBar = genesisPostDialogContent.querySelector("#forge-signal-strength");
    const lockButton = genesisPostDialogContent.querySelector('[data-game-action="forge-lock-signal"]');
    const status = genesisPostDialogContent.querySelector("#forge-dial-status");
    if (!dial || !output || !needle || !meter || !strengthBar || !lockButton || !status) return;

    const strength = Math.max(10, 100 - Math.abs(forgeDialTarget - forgeDialValue) * 7);
    const frequency = forgeFrequency(forgeDialValue);
    dial.setAttribute("aria-valuenow", `${forgeDialValue}`);
    dial.setAttribute("aria-valuetext", frequency.replace(" MHz", " megahertz"));
    needle.style.setProperty("--forge-dial-angle", `${-135 + forgeDialValue / forgeDialMax * 270}deg`);
    output.textContent = frequency;
    meter.setAttribute("aria-valuenow", `${strength}`);
    strengthBar.style.width = `${strength}%`;
    lockButton.disabled = savedProgress.forgeDialDecoded || forgeDialValue !== forgeDialTarget;
    status.textContent = savedProgress.forgeDialDecoded
      ? "Radio transmission decoded. The word cipher is still required."
      : forgeDialValue === forgeDialTarget
      ? "Carrier lock confirmed. Select Lock signal to decode."
      : `Signal strength ${strength}%. Keep tuning toward 95.5 MHz.`;
  };

  const renderForgeWordGuesses = () => {
    const rows = genesisPostDialogContent.querySelector("#forge-word-rows");
    const retryButton = genesisPostDialogContent.querySelector('[data-game-action="retry-forge-word"]');
    const input = genesisPostDialogContent.querySelector("#forge-word-input");
    const submitButton = genesisPostDialogContent.querySelector('#forge-word-form button[type="submit"]');
    if (!rows || !retryButton || !input || !submitButton) return;

    rows.replaceChildren();
    forgeWordGuesses.forEach((guess) => {
      const row = document.createElement("div");
      row.className = "forge-word-row";
      row.setAttribute("aria-label", `Attempt ${guess.word}`);
      [...guess.word].forEach((letter, index) => {
        const tile = document.createElement("span");
        tile.className = `forge-word-tile is-${guess.states[index]}`;
        tile.textContent = letter;
        tile.setAttribute("aria-label", `${letter}: ${guess.states[index]}`);
        row.append(tile);
      });
      rows.append(row);
    });

    const outOfAttempts = forgeWordGuesses.length >= 5;
    const solved = savedProgress.forgeWordDecoded;
    input.disabled = outOfAttempts || solved;
    submitButton.disabled = outOfAttempts || solved;
    retryButton.hidden = !outOfAttempts || solved;
  };

  const renderForgePuzzle = () => {
    const dialMode = genesisPostDialogContent.querySelector("#forge-dial-mode");
    const wordMode = genesisPostDialogContent.querySelector("#forge-word-mode");
    if (!dialMode || !wordMode) return;
    dialMode.hidden = forgePuzzleMode !== "dial";
    wordMode.hidden = forgePuzzleMode !== "word";
    const progress = genesisPostDialogContent.querySelector("#forge-code-progress");
    const decodedCount = [savedProgress.forgeDialDecoded, savedProgress.forgeWordDecoded].filter(Boolean).length;
    progress.textContent = `${decodedCount} / 2 transmissions decoded · Both are required`;
    const dialTab = genesisPostDialogContent.querySelector('[data-game-action="forge-mode-dial"]');
    const wordTab = genesisPostDialogContent.querySelector('[data-game-action="forge-mode-word"]');
    dialTab.textContent = savedProgress.forgeDialDecoded ? "Radio decoded" : "Tune the radio";
    wordTab.textContent = savedProgress.forgeWordDecoded ? "Word decoded" : "Decode the message";
    genesisPostDialogContent.querySelectorAll("[data-game-action^='forge-mode-']").forEach((button) => {
      const selectedMode = button.dataset.gameAction === `forge-mode-${forgePuzzleMode}`;
      button.setAttribute("aria-pressed", `${selectedMode}`);
    });
    const dialComplete = savedProgress.forgeDialDecoded;
    dialMode.querySelector("#forge-radio-dial").setAttribute("aria-disabled", `${dialComplete}`);
    dialMode.querySelectorAll('[data-game-action="forge-dial-step"]').forEach((button) => {
      button.disabled = dialComplete;
    });
    updateForgeDial();
    renderForgeWordGuesses();
  };

  const setForgePuzzleMode = (mode) => {
    if (!["dial", "word"].includes(mode) || !genesisPostDialog.open) return;
    forgePuzzleMode = mode;
    renderForgePuzzle();
    const target = mode === "dial"
      ? genesisPostDialogContent.querySelector("#forge-radio-dial")
      : genesisPostDialogContent.querySelector("#forge-word-input");
    if (target) target.focus();
  };

  const showForgePost = (focus) => {
    genesisPostDialog.classList.remove("is-forge-code");
    showPlanetPost(forgePostTemplate, "Forge Prime", focus, false, "forge-prime");
    if (savedProgress.forgeCodeSolved && !savedProgress.forgePostActivated) {
      savedProgress.forgePostActivated = true;
      saveProgress();
    }
  };

  const openForgeCode = () => {
    if (savedProgress.forgeCodeSolved) {
      showForgePost(true);
      return;
    }
    if (!savedProgress.forgeApproached) {
      startPostActivation("forge-prime");
      return;
    }
    if (genesisPostDialog.open) return;

    forgePuzzleMode = savedProgress.forgeDialDecoded ? "word" : "dial";
    forgePostActive = true;
    currentPostPlanet = "forge-prime";
    currentPostScene = forgePostScene;
    forgePostScene.hidden = false;
    forgePostScene.classList.add("is-landed", "is-entering", "is-loading", "is-hologram");
    showPlanetPost(forgeCodeTemplate, "Forge Prime", false, true, "forge-prime");
    genesisPostDialog.classList.add("is-forge-code");
    renderForgePuzzle();
    updateProgress();
    window.requestAnimationFrame(() => {
      const target = forgePuzzleMode === "dial"
        ? genesisPostDialogContent.querySelector("#forge-radio-dial")
        : genesisPostDialogContent.querySelector("#forge-word-input");
      if (target) target.focus();
    });
    announce("Forge Prime code hologram opened. Choose the radio dial or missing-letter decoder.");
  };

  const pauseForgePuzzle = () => {
    if (!genesisPostDialog.open || currentPostPlanet !== "forge-prime" || savedProgress.forgeCodeSolved) return;
    genesisPostDialog.close();
    genesisPostDialog.classList.remove("is-forge-code");
    forgePostActive = false;
    forgePostScene.hidden = true;
    forgePostScene.classList.remove("is-landed", "is-entering", "is-loading", "is-hologram", "is-expanding");
    astronaut.classList.remove("is-landing", "is-entering-post");
    currentPostPlanet = null;
    currentPostScene = null;
    showForgeSignalPanel(false);
    updateProgress();
    saveProgress();
    solarStage.focus();
    announce("Forge Prime decoder paused. Resume it from the planet panel when ready.");
  };

  const recordForgeSolution = (mode) => {
    const key = mode === "dial" ? "forgeDialDecoded" : "forgeWordDecoded";
    if (savedProgress[key] || currentPostPlanet !== "forge-prime") return;
    savedProgress[key] = true;
    saveProgress();
    if (savedProgress.forgeDialDecoded && savedProgress.forgeWordDecoded) {
      completeForgePuzzle();
      return;
    }

    const nextMode = mode === "dial" ? "word" : "dial";
    forgePuzzleMode = nextMode;
    renderForgePuzzle();
    const modeName = nextMode === "dial" ? "radio tuning" : "the word cipher";
    const message = `${mode === "dial" ? "Radio signal" : "Word cipher"} decoded. Complete ${modeName} to unlock the contact post.`;
    const status = genesisPostDialogContent.querySelector(
      nextMode === "dial" ? "#forge-dial-status" : "#forge-word-status"
    );
    if (status) status.textContent = message;
    announce(message);
    const target = nextMode === "dial"
      ? genesisPostDialogContent.querySelector("#forge-radio-dial")
      : genesisPostDialogContent.querySelector("#forge-word-input");
    if (target) target.focus();
  };

  const completeForgePuzzle = () => {
    if (savedProgress.forgeCodeSolved || currentPostPlanet !== "forge-prime"
      || !savedProgress.forgeDialDecoded || !savedProgress.forgeWordDecoded) return;
    savedProgress.forgeCodeSolved = true;
    savedProgress.forgeApproached = true;
    saveProgress();
    genesisPostDialogContent.innerHTML = forgePostTemplate.innerHTML;
    genesisPostDialog.classList.remove("is-forge-code");
    genesisPostDialog.querySelector("#planet-post-location").textContent = "FORGE PRIME FIELD POST";
    genesisPostDialog.querySelector("#planet-post-footnote").textContent = "FORGE PRIME · CONTACT RELAY 04";
    genesisPostDialog.querySelector("#genesis-post-close").setAttribute("aria-label", "Close Forge Prime contact post");
    genesisPostDialog.classList.add("is-expanding");
    forgePostScene.classList.add("is-expanding");
    forgePostCaption.textContent = "CONTACT SIGNAL DECODED";
    announce("Code accepted. The Forge Prime contact post is expanding from its hologram.");
    schedulePostActivation(finishPostActivation, genesisPostExpandDuration);
  };

  const submitForgeWord = (event) => {
    event.preventDefault();
    if (!genesisPostDialog.open || forgePuzzleMode !== "word" || savedProgress.forgeWordDecoded
      || forgeWordGuesses.length >= 5) return;
    const input = genesisPostDialogContent.querySelector("#forge-word-input");
    const status = genesisPostDialogContent.querySelector("#forge-word-status");
    if (!input || !status) return;
    const missingLetters = input.value.trim().toUpperCase();
    if (!/^[A-Z]{2}$/.test(missingLetters)) {
      status.textContent = "Enter two letters to complete the code.";
      input.focus();
      return;
    }

    const word = `O${missingLetters[0]}B${missingLetters[1]}T`;
    const states = [...word].map((letter, index) => {
      if (index === 0 || index === 2 || index === 4 || letter === "ORBIT"[index]) return "correct";
      return "ORBIT".includes(letter) ? "present" : "absent";
    });
    forgeWordGuesses.push({ word, states });
    input.value = "";
    renderForgeWordGuesses();
    if (word === "ORBIT") {
      status.textContent = "Word cipher decoded.";
      recordForgeSolution("word");
      return;
    }
    status.textContent = forgeWordGuesses.length >= 5
      ? "No attempts remain. Retry the word code or switch to the radio."
      : "Not quite. Green letters are correct; amber letters belong elsewhere in the code.";
    announce(status.textContent);
    if (forgeWordGuesses.length < 5) input.focus();
  };

  const moveForgeDial = (amount) => {
    if (!genesisPostDialog.open || forgePuzzleMode !== "dial" || savedProgress.forgeDialDecoded) return;
    forgeDialValue = Math.min(forgeDialMax, Math.max(0, forgeDialValue + amount));
    updateForgeDial();
  };

  const turnForgeDialToPointer = (event) => {
    const dial = event.target.closest("#forge-radio-dial");
    if (!dial || savedProgress.forgeDialDecoded) return;
    const bounds = dial.getBoundingClientRect();
    const angle = Math.atan2(
      event.clientY - bounds.top - bounds.height / 2,
      event.clientX - bounds.left - bounds.width / 2
    ) * 180 / Math.PI + 90;
    const signedAngle = ((angle + 180) % 360 + 360) % 360 - 180;
    forgeDialValue = Math.round(Math.min(135, Math.max(-135, signedAngle + 135)) / 270 * forgeDialMax);
    updateForgeDial();
  };

  const landOnGenesis = () => {
    stopGenesisRun();
    startPostActivation("genesis");
  };

  const technosSkillName = (index) => {
    const section = technosPostTemplate.content.querySelector(`[data-technos-skill="${index + 1}"] h4`);
    return section ? section.textContent.trim() : `Skill ${index + 1}`;
  };

  const updateTechnosSkillReveal = () => {
    const revealIndex = technosAwaitingAdvance ? technosJustCompletedIndex : -1;
    if (revealIndex < 0) {
      technosShownSkillIndex = -1;
      technosSkillReveal.hidden = true;
      return;
    }
    const shape = technosConstellations[revealIndex];
    if (revealIndex !== technosShownSkillIndex) {
      technosShownSkillIndex = revealIndex;
      technosSkillReveal.replaceChildren();
      const section = technosPostTemplate.content.querySelector(`[data-technos-skill="${revealIndex + 1}"]`);
      const heading = document.createElement("h4");
      const description = document.createElement("p");
      const label = document.createElement("span");
      label.textContent = "SKILL RESTORED";
      heading.textContent = section.querySelector("h4").textContent;
      description.textContent = section.querySelector("p").textContent;
      technosSkillReveal.append(label, heading, description);
    }

    technosSkillReveal.hidden = false;
    const fieldBounds = technosSkillReveal.parentElement.getBoundingClientRect();
    const revealBounds = technosSkillReveal.getBoundingClientRect();
    const width = revealBounds.width / fieldBounds.width * 100;
    const height = revealBounds.height / fieldBounds.height * 100;
    const minX = Math.min(...shape.nodes.map((point) => point.x)) / 10;
    const maxX = Math.max(...shape.nodes.map((point) => point.x)) / 10;
    const minY = Math.min(...shape.nodes.map((point) => point.y)) / 5.2;
    const maxY = Math.max(...shape.nodes.map((point) => point.y)) / 5.2;
    const centerX = (minX + maxX) / 2;
    const centerY = (minY + maxY) / 2;
    const candidates = [
      { left: maxX + width / 2 + 2, top: centerY },
      { left: minX - width / 2 - 2, top: centerY },
      { left: centerX, top: maxY + height / 2 + 2 },
      { left: centerX, top: minY - height / 2 - 2 }
    ].map((candidate) => {
      const left = Math.max(width / 2 + 2, Math.min(98 - width / 2, candidate.left));
      const top = Math.max(height / 2 + 2, Math.min(98 - height / 2, candidate.top));
      const overlapWidth = Math.max(0, Math.min(left + width / 2, maxX) - Math.max(left - width / 2, minX));
      const overlapHeight = Math.max(0, Math.min(top + height / 2, maxY) - Math.max(top - height / 2, minY));
      return { left, top, overlap: overlapWidth * overlapHeight };
    }).sort((first, second) => first.overlap - second.overlap);
    technosSkillReveal.style.left = `${candidates[0].left}%`;
    technosSkillReveal.style.top = `${candidates[0].top}%`;
  };

  const nextTechnosShapeIndex = () => technosConstellations.findIndex(
    (_, index) => !savedProgress.technosConstellations.includes(index)
  );

  const appendTechnosLine = (parent, start, end, className) => {
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", `${start.x}`);
    line.setAttribute("y1", `${start.y}`);
    line.setAttribute("x2", `${end.x}`);
    line.setAttribute("y2", `${end.y}`);
    line.setAttribute("class", className);
    parent.append(line);
    return line;
  };

  const renderTechnosConstellation = () => {
    const nextIndex = nextTechnosShapeIndex();
    const revealIndex = technosAwaitingAdvance ? technosJustCompletedIndex : -1;
    technosChallengeShape = revealIndex >= 0
      ? revealIndex
      : nextIndex < 0 ? technosConstellations.length - 1 : nextIndex;
    technosPreviewLine = null;
    technosConstellationSky.replaceChildren();

    const distantStars = document.createElementNS("http://www.w3.org/2000/svg", "g");
    distantStars.setAttribute("class", "technos-sky-stars");
    distantStars.setAttribute("aria-hidden", "true");
    for (let index = 0; index < 76; index += 1) {
      const star = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      star.setAttribute("cx", `${(index * 137 + 59) % 1000}`);
      star.setAttribute("cy", `${(index * 83 + 31) % 520}`);
      star.setAttribute("r", index % 11 === 0 ? "2.1" : index % 4 === 0 ? "1.4" : "0.9");
      star.setAttribute("class", index % 11 === 0 ? "is-bright" : "");
      distantStars.append(star);
    }
    technosConstellationSky.append(distantStars);

    const nebulaTrail = document.createElementNS("http://www.w3.org/2000/svg", "path");
    nebulaTrail.setAttribute("class", "technos-nebula-trail");
    nebulaTrail.setAttribute("d", "M28 428 C192 252 309 460 475 281 S744 94 972 204");
    technosConstellationSky.append(nebulaTrail);

    technosConstellations.forEach((shape, shapeIndex) => {
      if (shapeIndex !== technosChallengeShape || (nextIndex < 0 && revealIndex < 0)) return;
      const completed = savedProgress.technosConstellations.includes(shapeIndex);
      const current = shapeIndex === technosChallengeShape && nextIndex >= 0 && !technosAwaitingAdvance;
      const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
      group.setAttribute("class", `technos-constellation${completed ? " is-complete" : current ? " is-current" : " is-dimmed"}`);
      group.setAttribute("data-shape-index", `${shapeIndex}`);

      const bounds = shape.nodes.reduce((result, point) => ({
        minX: Math.min(result.minX, point.x),
        maxX: Math.max(result.maxX, point.x),
        minY: Math.min(result.minY, point.y),
        maxY: Math.max(result.maxY, point.y)
      }), { minX: 1000, maxX: 0, minY: 520, maxY: 0 });
      const centerX = (bounds.minX + bounds.maxX) / 2;
      const centerY = (bounds.minY + bounds.maxY) / 2;
      const orbit = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
      orbit.setAttribute("class", "technos-constellation-orbit");
      orbit.setAttribute("cx", `${centerX}`);
      orbit.setAttribute("cy", `${centerY}`);
      orbit.setAttribute("rx", `${(bounds.maxX - bounds.minX) / 2 + 72}`);
      orbit.setAttribute("ry", `${(bounds.maxY - bounds.minY) / 2 + 60}`);
      orbit.setAttribute("transform", `rotate(-12 ${centerX} ${centerY})`);
      group.append(orbit);

      shape.order.slice(1).forEach((endIndex, routeIndex) => {
        const start = shape.nodes[shape.order[routeIndex]];
        const end = shape.nodes[endIndex];
        appendTechnosLine(group, start, end, `technos-guide-line${completed ? " is-complete" : ""}`);
      });

      if (current) {
        technosConnectedStars.slice(1).forEach((endIndex, routeIndex) => {
          appendTechnosLine(
            group,
            shape.nodes[technosConnectedStars[routeIndex]],
            shape.nodes[endIndex],
            "technos-connected-line"
          );
        });
      }

      shape.nodes.forEach((point, starIndex) => {
        const star = document.createElementNS("http://www.w3.org/2000/svg", "g");
        const linked = completed || (current && technosConnectedStars.includes(starIndex));
        star.setAttribute("class", `technos-star${linked ? " is-lit" : ""}`);
        star.setAttribute("transform", `translate(${point.x} ${point.y})`);
        star.setAttribute("data-star-index", `${starIndex}`);
        star.setAttribute("data-shape-index", `${shapeIndex}`);
        star.setAttribute("role", "button");
        star.setAttribute("tabindex", current ? "0" : "-1");
        star.setAttribute("aria-label", `${technosSkillName(shapeIndex)}, star ${starIndex + 1}`);

        const glow = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        glow.setAttribute("class", "technos-star-glow");
        glow.setAttribute("r", "27");
        const halo = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        halo.setAttribute("class", "technos-star-halo");
        halo.setAttribute("r", "19");
        const rays = document.createElementNS("http://www.w3.org/2000/svg", "path");
        rays.setAttribute("class", "technos-star-rays");
        rays.setAttribute("d", "M0-39v9m0 60v9m-39-39h9m60 0h9m-36.5-27.5 6.4 6.4m42.4 42.4 6.4 6.4m-55.2 0 6.4-6.4m42.4-42.4 6.4-6.4");
        const center = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        center.setAttribute("class", "technos-star-center");
        center.setAttribute("r", "14");
        const glyph = document.createElementNS("http://www.w3.org/2000/svg", "path");
        glyph.setAttribute("class", "technos-star-glyph");
        glyph.setAttribute("d", "M0-10 2.8-3.1 10-2.4 4.5 2.2 6.2 9.5 0 5.5-6.2 9.5-4.5 2.2-10-2.4-2.8-3.1Z");
        const number = document.createElementNS("http://www.w3.org/2000/svg", "text");
        number.setAttribute("class", "technos-star-number");
        number.setAttribute("y", "41");
        number.textContent = `${String(starIndex + 1).padStart(2, "0")}`;
        star.append(rays, glow, halo, center, glyph, number);
        [[-29, -28], [29, -28], [-29, 28], [29, 28]].forEach(([x, y], sparkIndex) => {
          const spark = document.createElementNS("http://www.w3.org/2000/svg", "circle");
          spark.setAttribute("class", `technos-star-spark spark-${sparkIndex + 1}`);
          spark.setAttribute("cx", `${x}`);
          spark.setAttribute("cy", `${y}`);
          spark.setAttribute("r", sparkIndex % 2 === 0 ? "1.8" : "1.3");
          star.append(spark);
        });
        group.append(star);
      });
      technosConstellationSky.append(group);
    });

    if (technosConnectedStars.length > 0 && nextIndex >= 0) {
      const activeShape = technosConstellations[technosChallengeShape];
      const lastStar = activeShape.nodes[technosConnectedStars[technosConnectedStars.length - 1]];
      technosPreviewLine = appendTechnosLine(technosConstellationSky, lastStar, lastStar, "technos-preview-line");
    }

    for (let index = 0; index < technosConstellations.length; index += 1) {
      const row = technosSkillProgress.querySelector(`[data-technos-progress="${index}"]`);
      const completed = savedProgress.technosConstellations.includes(index);
      row.classList.toggle("is-complete", completed);
      row.textContent = `${technosSkillName(index)} · ${completed ? "Constellation restored" : "Awaiting connection"}`;
    }
    updateTechnosSkillReveal();
    technosAdvanceButton.hidden = !technosAwaitingAdvance;
    technosAdvanceButton.textContent = technosAwaitingAdvance && nextIndex < 0
      ? "Activate skill archive"
      : "Next constellation";
    const retryButton = technosChallengeDialog.querySelector('[data-game-action="retry-technos-shape"]');
    retryButton.hidden = technosAwaitingAdvance || nextIndex < 0;

    if (technosAwaitingAdvance) {
      technosCurrentSkill.textContent = `${technosSkillName(technosJustCompletedIndex)} RESTORED`;
      technosCurrentRoute.textContent = "The constellation is shining. Review the skill, then continue.";
      return;
    }
    if (nextIndex < 0) {
      technosCurrentSkill.textContent = "ALL CONSTELLATIONS RESTORED";
      technosCurrentRoute.textContent = "All three skill constellations are shining.";
      return;
    }
    const shape = technosConstellations[technosChallengeShape];
    technosCurrentSkill.textContent = `CONSTELLATION ${technosChallengeShape + 1} / ${technosConstellations.length} · ${technosSkillName(technosChallengeShape)}`;
    technosCurrentRoute.textContent = `${technosSkillName(technosChallengeShape)} · Connect ${shape.order.map((star) => star + 1).join(" → ")}`;
  };

  const completeTechnosConstellation = () => {
    const completedIndex = technosChallengeShape;
    const skillName = technosSkillName(completedIndex);
    if (!savedProgress.technosConstellations.includes(completedIndex)) {
      savedProgress.technosConstellations.push(completedIndex);
      saveProgress();
    }
    technosConnectedStars = [];
    technosAwaitingAdvance = true;
    technosJustCompletedIndex = completedIndex;
    renderTechnosConstellation();
    technosAdvanceButton.focus();

    if (savedProgress.technosConstellations.length === technosConstellations.length) {
      technosChallengeStatus.textContent = `${skillName} restored. Review the skill, then activate the archive.`;
      announce(`${skillName} restored. Review its skill description, then activate the archive.`);
      return;
    }

    technosChallengeStatus.textContent = `${skillName} restored. Review the skill, then continue to the next constellation.`;
    announce(`${skillName} restored. Review its skill description, then continue to the next constellation.`);
  };

  const connectTechnosStar = (starIndex) => {
    if (!technosChallengeDialog.open || technosAwaitingAdvance) return;
    const shapeIndex = nextTechnosShapeIndex();
    if (shapeIndex < 0) return;
    technosChallengeShape = shapeIndex;
    const shape = technosConstellations[shapeIndex];
    const currentStar = technosConnectedStars[technosConnectedStars.length - 1];
    const expectedStar = shape.order[technosConnectedStars.length];

    if (technosConnectedStars.length === 0) {
      if (starIndex !== shape.order[0]) {
        technosChallengeStatus.textContent = "Start at star 1 to begin this constellation.";
        return;
      }
      technosConnectedStars.push(starIndex);
      renderTechnosConstellation();
      technosChallengeStatus.textContent = `Star 1 linked. Continue to star ${shape.order[1] + 1}.`;
      return;
    }

    if (starIndex === currentStar) return;
    if (starIndex !== expectedStar) {
      technosChallengeStatus.textContent = `Not that star. Connect to star ${expectedStar + 1} next.`;
      return;
    }

    technosConnectedStars.push(starIndex);
    if (technosConnectedStars.length === shape.order.length) {
      completeTechnosConstellation();
      return;
    }
    renderTechnosConstellation();
    technosChallengeStatus.textContent = `Star ${starIndex + 1} connected. Continue to star ${shape.order[technosConnectedStars.length] + 1}.`;
  };

  const advanceTechnosConstellation = () => {
    if (!technosChallengeDialog.open || !technosAwaitingAdvance) return;
    technosAwaitingAdvance = false;
    technosConnectedStars = [];
    technosJustCompletedIndex = -1;
    if (savedProgress.technosConstellations.length === technosConstellations.length) {
      closeTechnosChallenge();
      startPostActivation("technos");
      return;
    }
    renderTechnosConstellation();
    technosChallengeStatus.textContent = "Begin at star 1 to restore the next skill.";
    const firstStar = technosConstellationSky.querySelector(".technos-constellation.is-current .technos-star");
    if (firstStar) firstStar.focus();
    announce(`Next constellation: ${technosSkillName(technosChallengeShape)}.`);
  };

  const technosSvgPoint = (event) => {
    const point = technosConstellationSky.createSVGPoint();
    point.x = event.clientX;
    point.y = event.clientY;
    return point.matrixTransform(technosConstellationSky.getScreenCTM().inverse());
  };

  const nearestTechnosStar = (event) => {
    const point = technosSvgPoint(event);
    const shape = technosConstellations[technosChallengeShape];
    let nearestIndex = -1;
    let nearestDistance = 42;
    shape.nodes.forEach((star, index) => {
      const distance = Math.hypot(point.x - star.x, point.y - star.y);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });
    return nearestIndex;
  };

  const startTechnosStarDrag = (event) => {
    if (event.button !== 0 || !event.isPrimary || !technosChallengeDialog.open || technosAwaitingAdvance) return;
    const star = event.target.closest("[data-star-index]");
    if (!star || Number(star.dataset.shapeIndex) !== nextTechnosShapeIndex()) return;
    const starIndex = Number(star.dataset.starIndex);
    if (technosConnectedStars.length === 0) connectTechnosStar(starIndex);
    if (technosConnectedStars[technosConnectedStars.length - 1] !== starIndex) return;

    technosDragPointerId = event.pointerId;
    technosDragFrom = starIndex;
    technosConstellationSky.setPointerCapture(event.pointerId);
    const point = technosConstellations[technosChallengeShape].nodes[starIndex];
    if (!technosPreviewLine) {
      technosPreviewLine = appendTechnosLine(technosConstellationSky, point, point, "technos-preview-line");
    } else {
      technosPreviewLine.setAttribute("x1", `${point.x}`);
      technosPreviewLine.setAttribute("y1", `${point.y}`);
      technosPreviewLine.setAttribute("x2", `${point.x}`);
      technosPreviewLine.setAttribute("y2", `${point.y}`);
    }
    event.preventDefault();
  };

  const moveTechnosStarDrag = (event) => {
    if (event.pointerId !== technosDragPointerId || !technosPreviewLine) return;
    const point = technosSvgPoint(event);
    technosPreviewLine.setAttribute("x2", `${point.x}`);
    technosPreviewLine.setAttribute("y2", `${point.y}`);
    event.preventDefault();
  };

  const finishTechnosStarDrag = (event) => {
    if (event.pointerId !== technosDragPointerId) return;
    const from = technosDragFrom;
    const target = event.type === "pointerup" ? nearestTechnosStar(event) : -1;
    if (technosPreviewLine) technosPreviewLine.remove();
    technosPreviewLine = null;
    technosDragPointerId = null;
    technosDragFrom = null;
    if (target >= 0 && target !== from) {
      technosIgnoreClickUntil = performance.now() + 500;
      connectTechnosStar(target);
    }
    if (event.cancelable) event.preventDefault();
  };

  const activateTechnosStar = (event) => {
    if (performance.now() < technosIgnoreClickUntil) return;
    const star = event.target.closest("[data-star-index]");
    if (!star) return;
    if (Number(star.dataset.shapeIndex) !== nextTechnosShapeIndex()) return;
    connectTechnosStar(Number(star.dataset.starIndex));
  };

  const openTechnosChallenge = () => {
    if (savedProgress.technosPostActivated) {
      showTechnosPost(true);
      return;
    }
    if (nextTechnosShapeIndex() < 0) {
      startPostActivation("technos");
      return;
    }
    renderTechnosConstellation();
    hidePanel();
    if (!technosChallengeDialog.open) technosChallengeDialog.showModal();
    const shape = technosConstellations[technosChallengeShape];
    const focusStarIndex = technosConnectedStars.length
      ? technosConnectedStars[technosConnectedStars.length - 1]
      : shape.order[0];
    technosChallengeStatus.textContent = technosConnectedStars.length
      ? `Continue at star ${shape.order[technosConnectedStars.length] + 1}.`
      : "Begin at star 1.";
    const nextStar = technosConstellationSky.querySelector(
      `.technos-constellation.is-current .technos-star[data-star-index="${focusStarIndex}"]`
    );
    if (nextStar) window.requestAnimationFrame(() => nextStar.focus());
    updateProgress();
    announce("Technos skill constellation challenge opened. Connect each numbered star path to unlock the post.");
  };

  const closeTechnosChallenge = () => {
    if (!technosChallengeDialog.open) return;
    if (technosPreviewLine) technosPreviewLine.remove();
    technosPreviewLine = null;
    technosDragPointerId = null;
    technosDragFrom = null;
    technosAwaitingAdvance = false;
    technosJustCompletedIndex = -1;
    technosChallengeDialog.close();
    updateProgress();
    solarStage.focus();
    announce("Constellation challenge paused. Your completed skills are saved.");
  };

  const retryTechnosShape = () => {
    if (technosAwaitingAdvance) return;
    if (technosPreviewLine) technosPreviewLine.remove();
    technosPreviewLine = null;
    technosDragPointerId = null;
    technosDragFrom = null;
    technosConnectedStars = [];
    technosJustCompletedIndex = -1;
    technosChallengeStatus.textContent = "Current constellation reset. Begin at star 1.";
    renderTechnosConstellation();
    const firstStar = technosConstellationSky.querySelector(".technos-constellation.is-current .technos-star");
    if (firstStar) firstStar.focus();
  };

  const beaconProjectName = (index) => {
    const title = beaconPostTemplate.content.querySelector(
      `[data-beacon-project="${index}"] h4`
    );
    return title ? title.textContent.trim() : `Project ${index + 1}`;
  };

  const createBeaconDeck = () => {
    const symbols = [
      { label: "star", glyph: "✦", code: "PROJECT 01" },
      { label: "comet", glyph: "☄", code: "PROJECT 02" },
      { label: "ringed planet", glyph: "◉", code: "PROJECT 03" }
    ];
    const cards = symbols.flatMap((symbol, pairIndex) => [0, 1].map((copy) => ({
      index: pairIndex * 2 + copy,
      pair: pairIndex,
      ...symbol
    })));
    for (let index = cards.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [cards[index], cards[swapIndex]] = [cards[swapIndex], cards[index]];
    }
    beaconCards = cards;
  };

  const renderBeaconCards = () => {
    beaconMemoryGrid.replaceChildren();
    beaconMatchCount.textContent = `${savedProgress.beaconMatchedProjects.length} / 3 PAIRS MATCHED`;
    beaconMemoryGrid.setAttribute("aria-label", `${savedProgress.beaconMatchedProjects.length} of 3 project pairs matched`);
    beaconCards.forEach((card, position) => {
      const matched = savedProgress.beaconMatchedProjects.includes(card.pair);
      const flipped = matched || beaconFlippedCards.includes(card.index);
      const button = document.createElement("button");
      button.type = "button";
      button.className = `beacon-memory-card${flipped ? " is-flipped" : ""}${matched ? " is-matched" : ""}`;
      button.dataset.beaconCard = `${card.index}`;
      button.dataset.beaconPair = `${card.pair}`;
      button.setAttribute("aria-label", matched
        ? `${beaconProjectName(card.pair)} pair matched. Open its project preview.`
        : flipped
          ? `Space card ${position + 1}, ${card.label}.`
          : `Space card ${position + 1}, face down.`);

      const back = document.createElement("span");
      back.className = "beacon-card-back";
      back.setAttribute("aria-hidden", "true");
      back.textContent = "✧";
      const face = document.createElement("span");
      face.className = "beacon-card-face";
      face.setAttribute("aria-hidden", "true");
      const glyph = document.createElement("span");
      glyph.className = "beacon-card-glyph";
      glyph.textContent = card.glyph;
      const code = document.createElement("small");
      code.textContent = card.code;
      face.append(glyph, code);
      const inner = document.createElement("span");
      inner.className = "beacon-memory-card-inner";
      inner.append(back, face);
      button.append(inner);
      beaconMemoryGrid.append(button);
    });
  };

  const showBeaconProjectPreview = (projectIndex) => {
    const source = beaconPostTemplate.content.querySelector(
      `[data-beacon-project="${projectIndex}"]`
    );
    if (!source) return;
    const preview = source.cloneNode(true);
    preview.classList.add("beacon-project-card-preview");
    beaconProjectPreviewContent.replaceChildren(preview);
    beaconProjectPreviewContent.hidden = false;
    beaconProjectPreviewEmpty.hidden = true;
    beaconPreviewProject = projectIndex;
    beaconContinueButton.hidden = false;
    beaconContinueButton.textContent = savedProgress.beaconMatchedProjects.length === 3
      ? "Activate Beacon archive"
      : "Continue matching";
    beaconMatchStatus.textContent = `${beaconProjectName(projectIndex)} project card revealed.`;
    announce(`${beaconProjectName(projectIndex)} project summary opened.`);
    beaconContinueButton.focus({ preventScroll: true });
    beaconContinueButton.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "nearest" });
  };

  const closeBeaconMatchGame = (announcePause = true) => {
    if (!beaconMatchDialog.open) return;
    if (beaconFlipTimer) window.clearTimeout(beaconFlipTimer);
    beaconFlipTimer = 0;
    beaconMatchLocked = false;
    beaconFlippedCards = [];
    beaconPreviewProject = null;
    beaconMatchDialog.close();
    updateProgress();
    solarStage.focus({ preventScroll: true });
    if (announcePause) announce("Beacon card match paused. Your completed project pairs are saved.");
  };

  const openBeaconMemoryGame = () => {
    if (savedProgress.beaconPostActivated) {
      showBeaconPost(true);
      return;
    }
    if (savedProgress.beaconMatchedProjects.length === 3) {
      startPostActivation("beacon");
      return;
    }
    createBeaconDeck();
    beaconFlippedCards = [];
    beaconMatchLocked = false;
    beaconPreviewProject = null;
    beaconProjectPreviewContent.replaceChildren();
    beaconProjectPreviewContent.hidden = true;
    beaconProjectPreviewEmpty.hidden = false;
    beaconContinueButton.hidden = true;
    renderBeaconCards();
    hidePanel();
    if (!beaconMatchDialog.open) beaconMatchDialog.showModal();
    updateProgress();
    const firstUnmatchedCard = beaconMemoryGrid.querySelector(
      `.beacon-memory-card:not(.is-matched)`
    );
    if (firstUnmatchedCard) window.requestAnimationFrame(() => firstUnmatchedCard.focus({ preventScroll: true }));
    beaconMatchStatus.textContent = "Find three matching project pairs.";
    announce("Beacon memory match opened. Flip two space cards to reveal each project preview.");
  };

  const continueBeaconMatch = () => {
    if (!beaconMatchDialog.open || beaconContinueButton.hidden || beaconPreviewProject === null) return;
    beaconPreviewProject = null;
    beaconMatchLocked = false;
    beaconProjectPreviewContent.replaceChildren();
    beaconProjectPreviewContent.hidden = true;
    beaconProjectPreviewEmpty.hidden = false;
    beaconContinueButton.hidden = true;
    if (savedProgress.beaconMatchedProjects.length === 3) {
      closeBeaconMatchGame(false);
      startPostActivation("beacon");
      return;
    }
    beaconMatchStatus.textContent = "Choose two more cards to find the next project pair.";
    const nextCard = beaconMemoryGrid.querySelector(".beacon-memory-card:not(.is-matched)");
    if (nextCard) {
      nextCard.focus({ preventScroll: true });
      nextCard.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "nearest" });
      announce("Continue matching. Choose two more cards to reveal the next project.");
    }
  };

  const flipBeaconCard = (cardButton) => {
    if (!beaconMatchDialog.open || beaconMatchLocked || beaconPreviewProject !== null) return;
    const cardIndex = Number(cardButton.dataset.beaconCard);
    const pairIndex = Number(cardButton.dataset.beaconPair);
    if (savedProgress.beaconMatchedProjects.includes(pairIndex)) {
      if (beaconFlippedCards.length > 0) return;
      showBeaconProjectPreview(pairIndex);
      return;
    }
    if (beaconFlippedCards.includes(cardIndex)) return;
    beaconFlippedCards.push(cardIndex);
    cardButton.classList.add("is-flipped");
    const card = beaconCards.find((candidate) => candidate.index === cardIndex);
    cardButton.setAttribute("aria-label", `Space card, ${card.label}.`);
    if (beaconFlippedCards.length < 2) {
      beaconMatchStatus.textContent = "One card revealed. Choose a second card.";
      return;
    }

    const [firstIndex, secondIndex] = beaconFlippedCards;
    const firstCard = beaconCards.find((candidate) => candidate.index === firstIndex);
    const secondCard = beaconCards.find((candidate) => candidate.index === secondIndex);
    beaconMatchLocked = true;
    if (firstCard.pair === secondCard.pair) {
      const matchedProject = firstCard.pair;
      if (!savedProgress.beaconMatchedProjects.includes(matchedProject)) {
        savedProgress.beaconMatchedProjects.push(matchedProject);
        saveProgress();
      }
      beaconFlippedCards = [];
      renderBeaconCards();
      showBeaconProjectPreview(matchedProject);
      return;
    }

    beaconMatchStatus.textContent = "Those cards do not match. They will turn over; try another pair.";
    announce("No match. The cards will turn back over.");
    beaconFlipTimer = window.setTimeout(() => {
      beaconFlipTimer = 0;
      beaconFlippedCards.forEach((flippedIndex) => {
        const card = beaconMemoryGrid.querySelector(`[data-beacon-card="${flippedIndex}"]`);
        if (card) {
          card.classList.remove("is-flipped");
          const position = beaconCards.findIndex((candidate) => candidate.index === flippedIndex);
          card.setAttribute("aria-label", `Space card ${position + 1}, face down.`);
        }
      });
      beaconFlippedCards = [];
      beaconMatchLocked = false;
      beaconMatchStatus.textContent = "Choose two cards to search for a project pair.";
      const retryCard = beaconMemoryGrid.querySelector(`[data-beacon-card="${firstIndex}"]`);
      if (retryCard) retryCard.focus();
    }, reducedMotion ? 120 : 850);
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
          announce(`Asteroid hit. Hull ${genesisHull} of ${genesisHullMax}.`);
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
    genesisHull = genesisHullMax;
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
    const finaleAction = completedWorldCount() === planets.size && !savedProgress.starIgnited
      ? '<button class="game-panel-primary" type="button" data-game-action="begin-finale">Complete Beacon transmission</button>'
      : "";
    showPanel(`
      <p class="game-panel-kicker">FIRST LIGHT / OPEN SYSTEM</p>
      <h3 id="game-panel-title">All destinations revealed.</h3>
      <p>Every world is visible. This view does not add to your visited count.</p>
      <div class="game-panel-actions">
        <button class="game-panel-primary" type="button" data-game-action="read-bio">Read biography</button>
        ${finaleAction}
        ${savedProgress.started ? '<button class="game-panel-secondary" type="button" data-game-action="resume">Resume journey</button>' : '<button class="game-panel-secondary" type="button" data-game-action="start">Wake the ship</button>'}
        <button class="game-panel-secondary" type="button" data-game-action="return-journey">Return to this view</button>
      </div>`);
  };

  const scrollToBiography = () => {
    if (!biography) return;
    setGameImmersiveMode(false);
    bioReturnButton.hidden = false;
    const targetY = biography.getBoundingClientRect().top + window.scrollY;
    const query = new URLSearchParams(window.location.search);
    query.delete("start");
    query.delete("fullLight");
    query.delete("immersive");
    const search = query.toString();
    window.history.replaceState(null, "", `${window.location.pathname}${search ? `?${search}` : ""}#biography`);
    const scrollBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "auto";
    window.scrollTo(0, targetY);
    window.requestAnimationFrame(() => {
      document.documentElement.style.scrollBehavior = scrollBehavior;
    });
  };

  const skipToFullLight = (scroll) => {
    cancelAstronautRelease();
    if (genesisRunActive || genesisRunPaused) stopGenesisRun();
    if (genesisPostDialog.open && currentPostPlanet === "forge-prime") genesisPostDialog.close();
    if (genesisLandingActive || technosPostActive || beaconPostActive || forgePostActive) stopPlanetPostActivation();
    if (technosChallengeDialog.open) closeTechnosChallenge();
    if (beaconMatchDialog.open) closeBeaconMatchGame();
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
    setGameImmersiveMode(true);
    bioReturnButton.hidden = true;
    fullLight = false;
    phase = "ship";
    currentPlanet = null;
    setImmersiveGameUrl();
    savedProgress.started = true;
    updateProgress();
    saveProgress();
    hidePanel();
    announce("Ship ready. Choose any planet to fly there.");
  };

  const setGameImmersiveMode = (enabled) => {
    document.body.classList.toggle("game-immersive", enabled);
    gameImmersiveEnterButton.hidden = enabled;
    immersiveExitButton.hidden = !enabled || !["start", "ship"].includes(phase);
  };

  const setImmersiveGameUrl = () => {
    const query = new URLSearchParams(window.location.search);
    query.delete("start");
    query.delete("fullLight");
    query.set("immersive", "1");
    const search = query.toString();
    window.history.replaceState(null, "", `${window.location.pathname}${search ? `?${search}` : ""}#game`);
  };

  const exitGameImmersiveMode = () => {
    setGameImmersiveMode(false);
    phase = "start";
    currentPlanet = null;
    const query = new URLSearchParams(window.location.search);
    query.delete("start");
    query.delete("fullLight");
    query.delete("immersive");
    const search = query.toString();
    window.history.replaceState(null, "", `${window.location.pathname}${search ? `?${search}` : ""}#game`);
    updateProgress();
    showStartPanel();
    window.requestAnimationFrame(() => solarSystemSection.scrollIntoView({ block: "start" }));
    announce("Game view closed. Resume or wake the ship to return to full screen.");
  };

  const replayJourney = () => {
    if (finaleDialog.open) finaleDialog.close();
    if (finaleTimer) window.clearTimeout(finaleTimer);
    finaleTimer = 0;
    resetProgress();
    beginGame();
    announce("Replay started. Choose any planet to begin a new journey.");
  };

  const resumeGame = () => {
    setGameImmersiveMode(true);
    setImmersiveGameUrl();
    bioReturnButton.hidden = true;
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
      } else if (currentPlanet === "technos" && savedProgress.technosPostActivated) {
        showTechnosPost(true);
        announce("Resumed on Technos. The skill archive is open.");
      } else if (currentPlanet === "beacon" && savedProgress.beaconPostActivated) {
        showBeaconPost(true);
        announce("Resumed on Beacon. The project archive is open.");
      } else if (currentPlanet === "forge-prime" && savedProgress.forgeCodeSolved) {
        showForgePost(true);
        announce("Resumed on Forge Prime. The contact post is open.");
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
      announce(savedProgress.starIgnited
        ? "The illuminated journey resumed aboard the ship."
        : "Journey resumed aboard the ship.");
    }
  };

  const enterGameImmersiveMode = () => {
    setGameImmersiveMode(true);
    bioReturnButton.hidden = true;
    fullLight = false;
    setImmersiveGameUrl();
    if (savedProgress.started) {
      resumeGame();
      return;
    }
    phase = "start";
    updateProgress();
    showStartPanel();
    solarStage.focus();
    announce("Game opened in full-screen mode. Wake the ship when you are ready.");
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

  const astronautMovementBounds = () => {
    const stageBounds = solarStage.getBoundingClientRect();
    if (stageBounds.width && stageBounds.height
      && (genesisRunActive || genesisRunPaused || genesisLandingActive
        || technosPostActive || beaconPostActive || forgePostActive)) {
      const horizontalMargin = ((astronaut.offsetWidth / 2) / stageBounds.width) * 100;
      const verticalMargin = ((astronaut.offsetHeight / 2) / stageBounds.height) * 100;
      return {
        centerX: 50,
        centerY: 50,
        radiusX: Math.max(1, 50 - horizontalMargin),
        radiusY: Math.max(1, Math.min(34, 50 - verticalMargin))
      };
    }
    const stop = planetStops.find((planet) => planet.dataset.planet === currentPlanet);
    if (!stop || !stageBounds.width || !stageBounds.height) {
      return { centerX: 50, centerY: 50, radiusX: 18, radiusY: 18 };
    }
    const stopBounds = stop.getBoundingClientRect();
    const centerX = ((stopBounds.left + stopBounds.width / 2 - stageBounds.left) / stageBounds.width) * 100;
    const centerY = ((stopBounds.top + stopBounds.height / 2 - stageBounds.top) / stageBounds.height) * 100;
    const radius = Math.max(100, Math.min(180, Math.min(stageBounds.width, stageBounds.height) * 0.24));
    const radiusX = Math.max(1, Math.min(
      radius / stageBounds.width * 100,
      centerX - 5,
      95 - centerX
    ));
    const radiusY = Math.max(1, Math.min(
      radius / stageBounds.height * 100,
      centerY - 12,
      82 - centerY
    ));
    return { centerX, centerY, radiusX, radiusY };
  };

  const clampAstronautToPlanet = (x, y) => {
    const { centerX, centerY, radiusX, radiusY } = astronautMovementBounds();
    const offsetX = x - centerX;
    const offsetY = y - centerY;
    const distance = Math.hypot(offsetX / radiusX, offsetY / radiusY);
    const scale = distance > 1 ? 1 / distance : 1;
    return {
      x: centerX + offsetX * scale,
      y: centerY + offsetY * scale
    };
  };

  const positionGamePanelAwayFromAstronaut = () => {
    if (gamePanel.hidden || phase !== "astronaut") {
      gamePanel.classList.remove("is-left", "is-bottom");
      return;
    }

    const stageBounds = solarStage.getBoundingClientRect();
    const astronautBounds = astronaut.getBoundingClientRect();
    const panelBounds = gamePanel.getBoundingClientRect();
    const edge = Number.parseFloat(getComputedStyle(gamePanel).getPropertyValue("--panel-edge")) || 12;
    const corners = [
      { left: false, bottom: false },
      { left: true, bottom: false },
      { left: false, bottom: true },
      { left: true, bottom: true }
    ].map((corner) => {
      const left = corner.left ? stageBounds.left + edge : stageBounds.right - edge - panelBounds.width;
      const top = corner.bottom ? stageBounds.bottom - edge - panelBounds.height : stageBounds.top + edge;
      const overlapWidth = Math.max(0, Math.min(left + panelBounds.width, astronautBounds.right)
        - Math.max(left, astronautBounds.left));
      const overlapHeight = Math.max(0, Math.min(top + panelBounds.height, astronautBounds.bottom)
        - Math.max(top, astronautBounds.top));
      return { ...corner, overlap: overlapWidth * overlapHeight };
    }).sort((first, second) => first.overlap - second.overlap);
    gamePanel.classList.toggle("is-left", corners[0].left);
    gamePanel.classList.toggle("is-bottom", corners[0].bottom);
  };

  const releaseAstronaut = () => {
    if (phase !== "docked" || !currentPlanet) return;
    const stop = planetStops.find((planet) => planet.dataset.planet === currentPlanet);
    const postMarker = stop?.querySelector(".planet-post-marker");
    const stageBounds = solarStage.getBoundingClientRect();
    const shipBounds = ship.getBoundingClientRect();
    if (!postMarker || !stageBounds.width || !stageBounds.height) {
      announce("The planet post could not be located. Return to the ship and try docking again.");
      return;
    }

    const start = {
      x: ((shipBounds.left + shipBounds.width / 2 - stageBounds.left) / stageBounds.width) * 100,
      y: ((shipBounds.top + shipBounds.height / 2 - stageBounds.top) / stageBounds.height) * 100
    };
    playerX = start.x;
    playerY = start.y;
    astronaut.classList.remove("is-moving", "is-entering-post", "is-launching", "is-traveling");
    astronaut.classList.add("is-releasing");

    phase = "astronaut";
    astronautReleasing = true;
    hidePanel();
    updateProgress();
    const markerBounds = postMarker.getBoundingClientRect();
    const astronautWidth = astronaut.offsetWidth;
    const astronautHeight = astronaut.offsetHeight;
    const target = clampAstronautToPlanet(
      ((markerBounds.left - astronautWidth / 2 - stageBounds.left) / stageBounds.width) * 100,
      ((markerBounds.bottom - astronautHeight / 2 - stageBounds.top) / stageBounds.height) * 100
    );
    const launch = {
      x: start.x + (8 / stageBounds.width) * 100,
      y: start.y - (12 / stageBounds.height) * 100
    };

    astronaut.style.left = `${playerX}%`;
    astronaut.style.top = `${playerY}%`;
    solarStage.classList.add("is-astronaut-launching");
    astronaut.getBoundingClientRect();

    const finishRelease = () => {
      if (!astronautReleasing || phase !== "astronaut") return;
      astronautReleaseTimer = 0;
      astronautReleasing = false;
      astronaut.classList.remove("is-releasing", "is-launching", "is-traveling", "is-moving");
      solarStage.classList.remove("is-astronaut-launching");
      updateProgress();
      saveProgress();
      if (currentPlanet === "genesis") {
        if (savedProgress.genesisLanded) {
          showGenesisPost(true);
          announce("Landed beside the Genesis post. The planet record is ready to read.");
        } else {
          startGenesisRun();
        }
        return;
      }
      if (currentPlanet === "technos" && savedProgress.technosPostActivated) {
        showTechnosPost(true);
        announce("Landed beside the Technos post. The skill archive is ready to read.");
        return;
      }
      if (currentPlanet === "beacon" && savedProgress.beaconPostActivated) {
        showBeaconPost(true);
        announce("Landed beside the Beacon post. The project archive is ready to read.");
        return;
      }
      if (currentPlanet === "forge-prime" && savedProgress.forgeCodeSolved) {
        showForgePost(true);
        announce("Landed beside the Forge Prime post. The decoded contact record is ready to read.");
        return;
      }
      showPlanetPanel(true);
      announce(`The astronaut has landed beside the ${planets.get(currentPlanet).name} post. Press E or use Interact to enter.`);
    };

    window.requestAnimationFrame(() => {
      if (!astronautReleasing || phase !== "astronaut") return;
      astronaut.classList.add("is-launching", "is-moving");
      playerX = launch.x;
      playerY = launch.y;
      astronaut.style.left = `${playerX}%`;
      astronaut.style.top = `${playerY}%`;
      astronautReleaseTimer = window.setTimeout(() => {
        if (!astronautReleasing || phase !== "astronaut") return;
        solarStage.classList.remove("is-astronaut-launching");
        astronaut.classList.remove("is-launching");
        astronaut.classList.add("is-traveling");
        playerX = target.x;
        playerY = target.y;
        astronaut.style.left = `${playerX}%`;
        astronaut.style.top = `${playerY}%`;
        astronautReleaseTimer = window.setTimeout(finishRelease, astronautReleaseFlightDuration);
      }, astronautReleaseLaunchDuration);
    });
    announce(`The astronaut is exiting the ship and flying toward the ${planets.get(currentPlanet).name} post.`);
  };

  const cancelAstronautRelease = () => {
    if (astronautReleaseTimer) window.clearTimeout(astronautReleaseTimer);
    astronautReleaseTimer = 0;
    astronautReleasing = false;
    astronaut.classList.remove("is-releasing", "is-launching", "is-traveling", "is-moving");
    solarStage.classList.remove("is-astronaut-launching");
  };

  const returnToShip = () => {
    if (flightTimer) {
      window.clearTimeout(flightTimer);
      flightTimer = 0;
    }
    if (!["astronaut", "docked", "flight"].includes(phase)) return;
    cancelAstronautRelease();
    if (genesisPostDialog.open) genesisPostDialog.close();
    if (technosChallengeDialog.open) closeTechnosChallenge();
    if (beaconMatchDialog.open) closeBeaconMatchGame();
    stopPlanetPostActivation();
    stopGenesisRun();
    phase = "ship";
    currentPlanet = null;
    currentPostPlanet = null;
    currentPostScene = null;
    astronaut.classList.remove("is-moving");
    updateProgress();
    saveProgress();
    hidePanel();
    announce("Returned to the ship. Choose another destination.");
  };

  const moveAstronaut = (direction) => {
    if (phase !== "astronaut" || astronautReleasing || genesisRunPaused || genesisLandingActive || technosPostActive || beaconPostActive || forgePostActive
      || genesisPostDialog.open || technosChallengeDialog.open || beaconMatchDialog.open) return;
    const step = 2.8;
    let targetX = playerX;
    let targetY = playerY;
    if (direction === "up") targetY -= step;
    if (direction === "down") targetY += step;
    if (direction === "left") targetX -= step;
    if (direction === "right") targetX += step;
    const position = clampAstronautToPlanet(targetX, targetY);
    playerX = position.x;
    playerY = position.y;
    astronaut.style.left = `${playerX}%`;
    astronaut.style.top = `${playerY}%`;
    astronaut.classList.add("is-moving");
    positionGamePanelAwayFromAstronaut();
    if (trailTimer) window.clearTimeout(trailTimer);
    trailTimer = window.setTimeout(() => astronaut.classList.remove("is-moving"), 320);
    saveProgress();
  };

  const startAstronautDrag = (event) => {
    if (event.button !== 0 || !event.isPrimary || phase !== "astronaut" || astronautReleasing
      || genesisRunPaused || genesisLandingActive || technosPostActive || beaconPostActive || forgePostActive
      || genesisPostDialog.open || technosChallengeDialog.open || beaconMatchDialog.open) return;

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
    if (event.pointerId !== astronautDragPointerId || phase !== "astronaut" || astronautReleasing
      || genesisRunPaused || genesisLandingActive || technosPostActive || beaconPostActive || forgePostActive
      || genesisPostDialog.open || technosChallengeDialog.open || beaconMatchDialog.open) return;

    const bounds = solarStage.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const position = clampAstronautToPlanet(
      ((event.clientX - astronautDragOffsetX - bounds.left) / bounds.width) * 100,
      ((event.clientY - astronautDragOffsetY - bounds.top) / bounds.height) * 100
    );
    playerX = position.x;
    playerY = position.y;
    astronaut.style.left = `${playerX}%`;
    astronaut.style.top = `${playerY}%`;
    positionGamePanelAwayFromAstronaut();
    event.preventDefault();
  };

  const finishAstronautDrag = (event) => {
    if (event.pointerId !== astronautDragPointerId) return;
    astronautDragPointerId = null;
    astronaut.classList.remove("is-dragging");
    if (phase === "astronaut" && !genesisRunPaused && !genesisLandingActive && !technosPostActive && !beaconPostActive && !forgePostActive) {
      if (trailTimer) window.clearTimeout(trailTimer);
      trailTimer = window.setTimeout(() => astronaut.classList.remove("is-moving"), 320);
    } else {
      astronaut.classList.remove("is-moving");
    }
    saveProgress();
    if (phase === "astronaut") {
      announce("Position saved within the planet's exploration zone. Press E or use Interact to open its activity.");
    }
  };

  const openPlanetInteraction = () => {
    if (phase !== "astronaut" || astronautReleasing || !currentPlanet || genesisLandingActive || technosPostActive || beaconPostActive || forgePostActive
      || genesisPostDialog.open || technosChallengeDialog.open || beaconMatchDialog.open) return;
    if (currentPlanet === "genesis") {
      if (savedProgress.genesisLanded) showGenesisPost(true);
      else if (genesisRunActive) pauseGenesisRun();
      else if (genesisRunPaused) showGenesisPausePanel();
      else startGenesisRun();
      return;
    }
    if (currentPlanet === "technos") {
      openTechnosChallenge();
      return;
    }
    if (currentPlanet === "beacon") {
      openBeaconMemoryGame();
      return;
    }
    if (currentPlanet === "forge-prime") {
      openForgeCode();
      return;
    }
    showPlanetPanel(true);
    announce(`Planet interaction opened for ${planets.get(currentPlanet).name}.`);
  };

  const closeGenesisPost = () => {
    if (currentPostPlanet === "forge-prime" && currentPlanet === "forge-prime" && !savedProgress.forgeCodeSolved) {
      pauseForgePuzzle();
      return;
    }
    const activationInProgress = genesisLandingActive || technosPostActive || beaconPostActive || forgePostActive;
    if (genesisPostDialog.open) genesisPostDialog.close();
    const planetPostCompleted = currentPlanet === "genesis" && savedProgress.genesisLanded
      || currentPlanet === "technos" && savedProgress.technosPostActivated
      || currentPlanet === "beacon" && savedProgress.beaconPostActivated
      || currentPlanet === "forge-prime" && savedProgress.forgePostActivated;
    if (!activationInProgress && planetPostCompleted) {
      returnToShip();
      return;
    }
    updateProgress();
    solarStage.focus();
    announce(activationInProgress
      ? "Hologram closed. Planet post activation will continue."
      : "Planet post closed. Press E or Interact to read it again.");
  };

  genesisPostDialog.addEventListener("close", () => {
    if (phase === "astronaut" && currentPlanet === "genesis" && savedProgress.genesisLanded) {
      solarStage.focus();
      announce("Genesis post closed. Press E or Interact to read it again.");
    } else if (phase === "astronaut" && currentPlanet === "technos" && savedProgress.technosPostActivated) {
      solarStage.focus();
      announce("Technos post closed. Press E or Interact to read it again.");
    } else if (phase === "astronaut" && currentPlanet === "beacon" && savedProgress.beaconPostActivated) {
      solarStage.focus();
      announce("Beacon post closed. Press E or Interact to read it again.");
    } else if (phase === "astronaut" && currentPlanet === "forge-prime" && savedProgress.forgePostActivated) {
      solarStage.focus();
      announce("Forge Prime contact post closed. Press E or Interact to read it again.");
    }
  });

  const returnFromFullLight = () => {
    setGameImmersiveMode(true);
    setImmersiveGameUrl();
    bioReturnButton.hidden = true;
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
    } else if (phase === "astronaut" && currentPlanet === "technos" && savedProgress.technosPostActivated) {
      showTechnosPost(false);
    } else if (phase === "astronaut" && currentPlanet === "beacon" && savedProgress.beaconPostActivated) {
      showBeaconPost(false);
    }
    else if (phase === "astronaut" && currentPlanet === "forge-prime" && savedProgress.forgeCodeSolved) {
      showForgePost(false);
    }
    else if (phase === "astronaut" && currentPlanet) showPlanetPanel(false);
    else hidePanel();
    announce("Returned to the solar system view.");
  };

  const resetProgress = () => {
    cancelAstronautRelease();
    if (genesisPostDialog.open) genesisPostDialog.close();
    if (technosChallengeDialog.open) closeTechnosChallenge();
    if (beaconMatchDialog.open) closeBeaconMatchGame();
    stopPlanetPostActivation();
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
    savedProgress.technosConstellations = [];
    savedProgress.technosPostActivated = false;
    savedProgress.beaconMatchedProjects = [];
    savedProgress.beaconPostActivated = false;
    savedProgress.forgeApproached = false;
    savedProgress.forgeDialDecoded = false;
    savedProgress.forgeWordDecoded = false;
    savedProgress.forgeCodeSolved = false;
    savedProgress.forgePostActivated = false;
    savedProgress.databaseUnlocked = false;
    savedProgress.starIgnited = false;
    technosConnectedStars = [];
    beaconCards = [];
    beaconFlippedCards = [];
    beaconMatchLocked = false;
    beaconPreviewProject = null;
    forgeDialValue = 10;
    forgeDialPointerId = null;
    forgePuzzleMode = "dial";
    forgeWordGuesses = [];
    technosAwaitingAdvance = false;
    technosShownSkillIndex = -1;
    technosJustCompletedIndex = -1;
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

  const unlockBiographyDatabase = () => {
    if (savedProgress.databaseUnlocked || completedWorldCount() === planets.size) return;
    savedProgress.databaseUnlocked = true;
    saveProgress();
    biographyDatabase.focus();
    biographyDatabase.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    announce("Biography database unlocked without planet exploration.");
  };

  const handleAction = (action, source) => {
    if (action === "start") beginGame();
    if (action === "resume") resumeGame();
    if (action === "enter-immersive") enterGameImmersiveMode();
    if (action === "reset") resetProgress();
    if (action === "skip") skipToFullLight(true);
    if (action === "release") releaseAstronaut();
    if (action === "resume-genesis-run") resumeGenesisRun();
    if (action === "retry-genesis-run") startGenesisRun();
    if (action === "interact") openPlanetInteraction();
    if (action === "return-ship") returnToShip();
    if (action === "close-genesis-post") closeGenesisPost();
    if (action === "start-technos-challenge") openTechnosChallenge();
    if (action === "open-technos-post") showTechnosPost(true);
    if (action === "close-technos-challenge") closeTechnosChallenge();
    if (action === "retry-technos-shape") retryTechnosShape();
    if (action === "advance-technos") advanceTechnosConstellation();
    if (action === "start-beacon-match") openBeaconMemoryGame();
    if (action === "open-beacon-post") showBeaconPost(true);
    if (action === "close-beacon-match") closeBeaconMatchGame();
    if (action === "continue-beacon-match") continueBeaconMatch();
    if (action === "start-forge-signal" || action === "open-forge-code") openForgeCode();
    if (action === "open-forge-post") showForgePost(true);
    if (action === "forge-mode-dial") setForgePuzzleMode("dial");
    if (action === "forge-mode-word") setForgePuzzleMode("word");
    if (action === "forge-dial-step") moveForgeDial(Number(source.dataset.step));
    if (action === "forge-lock-signal" && forgeDialValue === forgeDialTarget) recordForgeSolution("dial");
    if (action === "retry-forge-word") {
      forgeWordGuesses = [];
      renderForgeWordGuesses();
      const status = genesisPostDialogContent.querySelector("#forge-word-status");
      if (status) status.textContent = "Clue: this five-letter word describes a path followed through space. You have five guesses; green letters are correct and amber letters belong elsewhere.";
      const input = genesisPostDialogContent.querySelector("#forge-word-input");
      if (input) input.focus();
    }
    if (action === "close-panel") hidePanel();
    if (action === "read-bio") scrollToBiography();
    if (action === "return-journey") returnFromFullLight();
    if (action === "begin-finale") startSolarFinale();
    if (action === "skip-finale") skipFinaleSequence();
    if (action === "continue-illuminated") continueIlluminatedSystem();
    if (action === "replay-journey") replayJourney();
    if (action === "exit-immersive") exitGameImmersiveMode();
  };

  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest("[data-game-action]");
    if (button) handleAction(button.dataset.gameAction, button);
  });
  biographyUnlockButton.addEventListener("click", unlockBiographyDatabase);
  planetStops.forEach((stop) => stop.addEventListener("click", () => travelTo(stop)));
  beaconMemoryGrid.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const card = event.target.closest("[data-beacon-card]");
    if (card) flipBeaconCard(card);
  });
  genesisPostDialogContent.addEventListener("submit", (event) => {
    if (event.target instanceof HTMLFormElement && event.target.id === "forge-word-form") {
      submitForgeWord(event);
    }
  });
  genesisPostDialogContent.addEventListener("pointerdown", (event) => {
    if (!(event.target instanceof Element) || !event.isPrimary || event.button !== 0) return;
    const dial = event.target.closest("#forge-radio-dial");
    if (!dial || forgePuzzleMode !== "dial" || savedProgress.forgeDialDecoded) return;
    forgeDialPointerId = event.pointerId;
    dial.setPointerCapture(event.pointerId);
    turnForgeDialToPointer(event);
    event.preventDefault();
  });
  genesisPostDialogContent.addEventListener("pointermove", (event) => {
    if (event.pointerId !== forgeDialPointerId) return;
    turnForgeDialToPointer(event);
    event.preventDefault();
  });
  ["pointerup", "pointercancel", "lostpointercapture"].forEach((eventName) => {
    genesisPostDialogContent.addEventListener(eventName, (event) => {
      if (event.pointerId === forgeDialPointerId) forgeDialPointerId = null;
    });
  });
  genesisPostDialogContent.addEventListener("keydown", (event) => {
    if (!(event.target instanceof Element) || !event.target.matches("#forge-radio-dial")) return;
    if (savedProgress.forgeDialDecoded) return;
    if (event.key === "ArrowRight" || event.key === "ArrowUp") {
      event.preventDefault();
      moveForgeDial(1);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
      event.preventDefault();
      moveForgeDial(-1);
    } else if (event.key === "Home") {
      event.preventDefault();
      forgeDialValue = 0;
      updateForgeDial();
    } else if (event.key === "End") {
      event.preventDefault();
      forgeDialValue = forgeDialMax;
      updateForgeDial();
    }
  });
  technosConstellationSky.addEventListener("pointerdown", startTechnosStarDrag);
  technosConstellationSky.addEventListener("pointermove", moveTechnosStarDrag);
  technosConstellationSky.addEventListener("pointerup", finishTechnosStarDrag);
  technosConstellationSky.addEventListener("pointercancel", finishTechnosStarDrag);
  technosConstellationSky.addEventListener("lostpointercapture", finishTechnosStarDrag);
  technosConstellationSky.addEventListener("click", activateTechnosStar);
  technosConstellationSky.addEventListener("keydown", (event) => {
    const star = event.target.closest("[data-star-index]");
    if ((event.key === "Enter" || event.key === " ") && star) {
      event.preventDefault();
      technosIgnoreClickUntil = performance.now() + 500;
      connectTechnosStar(Number(star.dataset.starIndex));
    }
  });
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
      if (beaconMatchDialog.open) {
        event.preventDefault();
        closeBeaconMatchGame();
        return;
      }
      if (technosChallengeDialog.open) {
        event.preventDefault();
        closeTechnosChallenge();
        return;
      }
      if (genesisPostDialog.open) {
        event.preventDefault();
        closeGenesisPost();
        return;
      }
      if (phase === "full-light") returnFromFullLight();
      else if (["astronaut", "docked", "flight"].includes(phase)) returnToShip();
      else if (phase === "ship" && !finaleDialog.open && document.body.classList.contains("game-immersive")) exitGameImmersiveMode();
      return;
    }
    if (genesisPostDialog.open || technosChallengeDialog.open || beaconMatchDialog.open) return;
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
  const initialQuery = new URLSearchParams(window.location.search);
  if (initialQuery.get("start") === "1" || initialQuery.get("immersive") === "1") {
    setGameImmersiveMode(true);
  }
  if (initialQuery.get("fullLight") === "1") {
    skipToFullLight(true);
  } else if (initialQuery.get("start") === "1") {
    beginGame();
  } else {
    showStartPanel();
    if (savedProgress.started) announce("Saved journey available. Choose Resume journey or start from the ship.");
  }
}