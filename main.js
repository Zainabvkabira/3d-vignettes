/* ============================================================
   Zainab Kabira — 3D Vignettes  ·  gallery + lightbox
   Placeholder copy — edit titles/desc/tags freely below.
   ============================================================ */

const VIGNETTES = [
  {
    slug: "untitled-2025", kind: "video",
    title: "g-land",
    tags: "INTERACTIVE · GSKINNER",
    desc: "An interactive island reimagining the gskinner workspace as an explorable digital world."
  },
  {
    slug: "membership-card", kind: "video",
    title: "Membership Card",
    tags: "3D UI · FLUTTERFLOW",
    desc: "Built for a FlutterFlow vignette at the FlutterFlow developer conference, 2024."
  },
  {
    slug: "burger", kind: "video",
    title: "Burger Model",
    tags: "3D · FLUTTER ANIMATE",
    desc: "A playful, deconstructed burger crafted for a circular carousel vignette in the Flutter Animate showcase."
  },
  {
    slug: "vision-pro-ring", kind: "video",
    title: "Vision Pro — Ring",
    tags: "PRODUCT · UI CONCEPT",
    desc: "A spatial UI concept — a ring interface rendered for an Apple Vision Pro-style interaction. Product motion meets 3D."
  },
  {
    slug: "dungeon", kind: "video",
    title: "The Dungeon",
    tags: "REAL-TIME · GAME EXPERIMENT",
    desc: "A real-time game experiment: lantern light, damp stone and shadow. Exploring atmosphere inside an interactive scene."
  },
  {
    slug: "digital-innovators", kind: "video",
    title: "Digital Innovators",
    tags: "BRAND · MOTION",
    desc: "A brand motion piece — type, form and light working together. A short study made to feel confident and kinetic."
  },
  {
    slug: "desk-frame", kind: "video",
    title: "3D-Printed Desk Frame",
    tags: "PRODUCT VIZ",
    desc: "A product visualisation of a 3D-printed desk frame, turning slowly under studio lighting to show off form and finish."
  },
  {
    slug: "gradient-blending", kind: "video",
    title: "Gradient Blending",
    tags: "SHADER · MATERIAL STUDY",
    desc: "A material exploration — colour bleeding across a surface as light rolls over it. A study in soft transitions and depth."
  },
  {
    slug: "light-streaks", kind: "video",
    title: "Light Streaks",
    tags: "MOTION · LIGHTING",
    desc: "Trails of light drawn through space. An experiment in long-exposure motion and volumetric glow, built to loop."
  },
  {
    slug: "modern-dystopia", kind: "video",
    title: "Modern Dystopia",
    tags: "ENVIRONMENT · CINEMATIC",
    desc: "A cinematic environment piece — mood, atmosphere and scale. Testing how far a single camera move can carry a story."
  },
  {
    slug: "donut", kind: "image",
    title: "Donut Study",
    tags: "STILL · MATERIAL + LIGHT",
    desc: "The classic donut — reimagined as a material and lighting study. A still frame focused on glaze, crumb and soft shadow."
  }
];

const N = VIGNETTES.length;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let active = 0;

/* ---------- build cards ---------- */
const track = document.getElementById("track");
const cards = VIGNETTES.map((v, i) => {
  const card = document.createElement("div");
  card.className = "card";
  card.dataset.i = i;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `${v.title} — open full screen`);
  card.setAttribute("tabindex", "-1");

  const mediaHTML = v.kind === "video"
    ? `<video muted loop playsinline preload="none" poster="media/${v.slug}.jpg">
         <source data-src="media/${v.slug}.mp4" type="video/mp4" />
       </video>`
    : `<img src="media/${v.slug}.jpg" alt="${v.title}" loading="lazy" />`;

  card.innerHTML = `
    <div class="card__media">${mediaHTML}</div>
    <div class="card__vhs"></div>
    <span class="card__badge">${String(i + 1).padStart(2, "0")} / ${String(N).padStart(2, "0")}</span>
    <span class="card__expand" aria-hidden="true">⤢<i>Open</i></span>`;
  track.appendChild(card);
  return card;
});

/* ---------- coverflow layout ---------- */
function layout() {
  const isMobile = window.innerWidth < 620;
  const spread   = isMobile ? 60 : 56;   // % translateX per step
  const depth    = isMobile ? 260 : 300; // px translateZ per step
  const rot      = isMobile ? 32 : 38;   // deg rotateY per step
  const visible  = isMobile ? 1 : 2;     // neighbours shown each side

  cards.forEach((card, i) => {
    let off = i - active;
    // wrap to shortest path so the ring feels continuous
    if (off >  N / 2) off -= N;
    if (off < -N / 2) off += N;
    const abs = Math.abs(off);
    const dir = Math.sign(off);

    if (abs > visible) {
      card.style.opacity = "0";
      card.style.pointerEvents = "none";
      card.style.transform =
        `translate3d(${dir * (spread * (visible + 1))}%,0,${-depth * (visible + 1)}px) rotateY(${-dir * rot}deg) scale(.5)`;
      return;
    }
    const scale = 1 - abs * (isMobile ? 0.16 : 0.14);
    const opacity = abs === 0 ? 1 : (abs === 1 ? 0.55 : 0.22);
    card.style.opacity = String(opacity);
    card.style.pointerEvents = "auto";
    card.style.zIndex = String(100 - abs);
    card.style.transform =
      `translate3d(${off * spread}%,0,${-abs * depth}px) rotateY(${-off * rot}deg) scale(${scale})`;
    card.classList.toggle("is-active", off === 0);
    card.setAttribute("tabindex", off === 0 ? "0" : "-1");
  });
  updateActiveMedia();
  updateCaption();
  updateDots();
}

/* ---------- only the centred clip plays ---------- */
function updateActiveMedia() {
  cards.forEach((card, i) => {
    const video = card.querySelector("video");
    if (!video) return;
    if (i === active) {
      const src = video.querySelector("source");
      if (src && !src.src) { src.src = src.dataset.src; video.load(); }
      if (!reduceMotion) video.play().catch(() => {});
    } else {
      video.pause();
    }
  });
}

/* ---------- caption ---------- */
const cap = document.getElementById("caption");
const capIndex = document.getElementById("capIndex");
const capTags  = document.getElementById("capTags");
const capTitle = document.getElementById("capTitle");
const capDesc  = document.getElementById("capDesc");
function updateCaption() {
  const v = VIGNETTES[active];
  cap.classList.add("swap");
  setTimeout(() => {
    capIndex.textContent = `${String(active + 1).padStart(2, "0")} / ${String(N).padStart(2, "0")}`;
    capTags.textContent  = v.tags;
    capTitle.textContent = v.title;
    capDesc.textContent  = v.desc;
    cap.classList.remove("swap");
  }, 180);
}

/* ---------- dots ---------- */
const dotsWrap = document.getElementById("dots");
const dots = VIGNETTES.map((v, i) => {
  const b = document.createElement("button");
  b.setAttribute("role", "tab");
  b.setAttribute("aria-label", v.title);
  b.addEventListener("click", () => go(i));
  dotsWrap.appendChild(b);
  return b;
});
function updateDots() { dots.forEach((d, i) => d.classList.toggle("on", i === active)); }

/* ---------- navigation ---------- */
function go(i) { active = ((i % N) + N) % N; layout(); }
function next() { go(active + 1); }
function prev() { go(active - 1); }

document.getElementById("nextBtn").addEventListener("click", next);
document.getElementById("prevBtn").addEventListener("click", prev);
document.getElementById("capOpen").addEventListener("click", () => openLightbox(active));

// card click → open, unless it was a drag
cards.forEach((card, i) => {
  card.addEventListener("click", () => {
    if (dragMoved) return;
    if (i === active) openLightbox(i); else go(i);
  });
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(i); }
  });
});

/* keyboard */
window.addEventListener("keydown", (e) => {
  if (lightbox.classList.contains("open")) return;
  if (e.key === "ArrowRight") next();
  if (e.key === "ArrowLeft") prev();
});

/* drag / swipe — axis-locked. A horizontal swipe rotates the gallery and the
   page never scrolls (the stage has touch-action:none). A vertical touch swipe
   is forwarded to the page so you can still scroll out of the section. No
   pointer capture, so a plain tap still opens the lightbox. */
const stage = document.getElementById("stage");
let dragging = false, startX = 0, startY = 0, lastY = 0, axis = null, dragMoved = false;
stage.addEventListener("pointerdown", (e) => {
  if (e.target.closest(".stage__arrow")) return; // let arrow buttons click
  dragging = true; startX = e.clientX; startY = e.clientY; lastY = e.clientY;
  axis = null; dragMoved = false;
});
stage.addEventListener("pointermove", (e) => {
  if (!dragging) return;
  const dx = e.clientX - startX;
  const dyTotal = e.clientY - startY;
  if (!axis) {                                   // lock the axis on first real movement
    if (Math.abs(dx) < 8 && Math.abs(dyTotal) < 8) return;
    axis = Math.abs(dx) >= Math.abs(dyTotal) ? "x" : "y";
  }
  if (axis === "x") {                            // horizontal → rotate, page stays put
    if (Math.abs(dx) > 50) { dragMoved = true; dx < 0 ? next() : prev(); startX = e.clientX; }
  } else if (e.pointerType !== "mouse") {        // vertical touch → scroll the page
    window.scrollBy({ top: lastY - e.clientY, behavior: "instant" }); // instant, no smooth lag
    lastY = e.clientY;
    dragMoved = true;
  }
});
function endDrag() { dragging = false; axis = null; setTimeout(() => (dragMoved = false), 50); }
stage.addEventListener("pointerup", endDrag);
stage.addEventListener("pointercancel", endDrag);
stage.addEventListener("pointerleave", endDrag);

/* wheel over the stage → rotate. The gallery is an endless loop: it never stops
   at the first or last piece, it wraps around in both directions. While the
   pointer is over the stage the page never scrolls vertically — move the cursor
   off the gallery to continue down the page. */
let wheelLock = false;
function stepFromWheel(dir) {
  if (wheelLock) return;
  wheelLock = true;
  dir > 0 ? next() : prev();
  setTimeout(() => (wheelLock = false), 420);
}
stage.addEventListener("wheel", (e) => {
  const dx = e.deltaX, dy = e.deltaY;
  const dir = (Math.abs(dx) > Math.abs(dy)) ? Math.sign(dx) : Math.sign(dy);
  if (dir === 0) return;
  e.preventDefault();        // trap vertical page scroll while rotating
  stepFromWheel(dir);
}, { passive: false });

/* ---------- lightbox ---------- */
const lightbox = document.getElementById("lightbox");
const lbStage  = document.getElementById("lbStage");
const lbIndex  = document.getElementById("lbIndex");
const lbTitle  = document.getElementById("lbTitle");
const lbDesc   = document.getElementById("lbDesc");
const lbTags   = document.getElementById("lbTags");
let lbCurrent = 0;

function renderLightbox(i) {
  const v = VIGNETTES[i];
  lbCurrent = i;
  lbStage.innerHTML = v.kind === "video"
    ? `<video src="media/${v.slug}.mp4" poster="media/${v.slug}.jpg" controls autoplay loop playsinline></video>`
    : `<img src="media/${v.slug}.jpg" alt="${v.title}" />`;
  lbIndex.textContent = `${String(i + 1).padStart(2, "0")} / ${String(N).padStart(2, "0")}`;
  lbTitle.textContent = v.title;
  lbDesc.textContent  = v.desc;
  lbTags.textContent  = v.tags;
}
function openLightbox(i) {
  go(i);
  renderLightbox(i);
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.getElementById("lbClose").focus();
}
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  lbStage.innerHTML = "";
  document.body.style.overflow = "";
  updateActiveMedia();
}
function lbGo(step) {
  const i = ((lbCurrent + step) % N + N) % N;
  go(i); renderLightbox(i);
}
document.getElementById("lbClose").addEventListener("click", closeLightbox);
document.getElementById("lbNext").addEventListener("click", () => lbGo(1));
document.getElementById("lbPrev").addEventListener("click", () => lbGo(-1));
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
window.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") lbGo(1);
  if (e.key === "ArrowLeft") lbGo(-1);
});

/* ---------- hero reveal + init ---------- */
document.querySelectorAll(".reveal").forEach((el) => {
  const d = parseInt(el.dataset.d || "0", 10);
  el.style.animationDelay = `${d * 0.09 + 0.1}s`;
  requestAnimationFrame(() => el.classList.add("in"));
});

window.addEventListener("resize", () => { clearTimeout(window._rz); window._rz = setTimeout(layout, 120); });
layout();
