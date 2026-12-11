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