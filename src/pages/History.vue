<script setup>
import data from "../../contents.json";
import HistoryBatik from "../HistoryBatik.vue";
import { ref, onMounted, onBeforeUnmount } from "vue";

/*
 * "Our Story, Frame by Frame" — one continuous, infinitely looping film reel.
 * Native horizontal scrolling (overflow-x) for gestures; autoplay moves
 * scrollLeft via rAF with elapsed-time pacing and pauses on interaction,
 * when the tab is hidden or the reel leaves the viewport.
 *
 * Infinity: the milestones are rendered three times (24 physical frames).
 * The middle copy is the "home band"; the copies before and after it show
 * 2026 before 1998 and 1998 after 2026 so the strip has no visual ends.
 * Whenever scrolling settles (or autoplay drifts) past a band edge, we
 * snap scrollLeft silently by exactly one cycle width — pixel-identical
 * frames make the jump invisible. All Vue state (year tabs, story panel,
 * counter) uses the logical index: physical index % milestones.length.
 * Clone frames are aria-hidden and lazy-loaded; images are cached by URL
 * so clones add no network traffic.
 */

const history = data.history;
const milestones = history.milestones;
const facts = Object.fromEntries(data.about.key_facts.map((f) => [f.label, f.value]));
const N = milestones.length;

// Intrinsic dimensions of optimized 960w milestone assets in /public/images/history/
const imageDims = {
  1998: { w: 960, h: 720 },
  2001: { w: 960, h: 639 },
  2006: { w: 960, h: 638 },
  2012: { w: 960, h: 640 },
  2017: { w: 960, h: 640 },
  2020: { w: 960, h: 540 },
  2023: { w: 960, h: 640 },
  2026: { w: 960, h: 639 },
};
const hasAsset = (year) => Object.prototype.hasOwnProperty.call(imageDims, year);

// Three copies: [preceding clone] [home band] [upcoming clone]
const loopFrames = [...milestones, ...milestones, ...milestones];
const logical = (i) => i % N;

const captions = Object.fromEntries(milestones.map((m) => [m.year, m.image_prompt]));
const pad2 = (n) => String(n).padStart(2, "0");

// Static era grading per milestone: vintage → faded → contemporary.
const eraClass = (year) =>
  year <= 2006 ? "era-vintage" : year <= 2017 ? "era-faded" : "era-modern";

const playing = ref(false);
const current = ref(0);

const reelEl = ref(null);
const viewportEl = ref(null);
const frameEls = ref([]);

let rafId = 0;
let lastTs = 0;
let snapTimer = 0;
let dragPointer = null;
let dragMoved = false;
let reelVisible = true;
let userPaused = false; // manual pause survives scrolling away and back
let hasStarted = false;
let driftAcc = 0; // fractional px carried between frames (scrollLeft rounds to ints)
const SPEED = 42; // px per second, slow cinematic drift

// Geometry of one loop cycle, cached and refreshed on resize.
// homeStart = scrollLeft offset of the home band's first frame (frame N).
let cycleWidth = 0;
let homeStart = 0;

let navigating = false;

function measure() {
  const a = frameEls.value[N];
  const b = frameEls.value[2 * N];
  if (!a || !b) return;
  cycleWidth = b.offsetLeft - a.offsetLeft;
  homeStart = a.offsetLeft - (viewportEl.value?.clientWidth - a.offsetWidth) / 2;
}

/* Move scrollLeft silently into the home band (safe when no smooth scroll
   is in flight — identical frames make the instant shift invisible). */
function normalize() {
  const vp = viewportEl.value;
  if (!vp || !cycleWidth) return;
  const rel = vp.scrollLeft - homeStart;
  if (rel >= cycleWidth) {
    vp.scrollLeft = homeStart + (rel % cycleWidth);
  } else if (rel < 0) {
    const k = Math.ceil(-rel / cycleWidth);
    vp.scrollLeft = homeStart + rel + k * cycleWidth;
  }
}

function frameLeft(i) {
  const vp = viewportEl.value;
  const frame = frameEls.value[i];
  if (!vp || !frame) return 0;
  return frame.offsetLeft - (vp.clientWidth - frame.offsetWidth) / 2;
}

function setCurrent(i) {
  const wrapped = ((i % N) + N) % N;
  if (wrapped === current.value) return;
  current.value = wrapped;
}

/* ---- autoplay: one rAF loop, elapsed-time paced, zero Vue state per frame ---- */
function tick(ts) {
  if (!playing.value) return;
  const vp = viewportEl.value;
  if (!vp) return stopPlayback();
  const dt = Math.min(0.05, (ts - lastTs) / 1000 || 0);
  lastTs = ts;
  driftAcc += SPEED * dt;
  const whole = Math.floor(driftAcc);
  if (whole >= 1) {
    driftAcc -= whole;
    vp.scrollLeft += whole;
    // Drifted into either clone band: wrap invisibly by whole cycles.
    if (cycleWidth) {
      const rel = vp.scrollLeft - homeStart;
      if (rel >= cycleWidth) vp.scrollLeft = homeStart + (rel % cycleWidth);
      else if (rel < 0) {
        const k = Math.ceil(-rel / cycleWidth);
        vp.scrollLeft += k * cycleWidth;
      }
    }
  }
  syncCurrentFromScroll();
  rafId = requestAnimationFrame(tick);
}

function startPlayback() {
  if (playing.value) return;
  // Clear any pending glide bookkeeping: the drift takes over scrolling.
  glideTarget = -1;
  driftAcc = 0;
  playing.value = true;
  lastTs = performance.now();
  rafId = requestAnimationFrame(tick);
}

function stopPlayback(byUser = false) {
  playing.value = false;
  if (byUser) userPaused = true;
  if (rafId) cancelAnimationFrame(rafId);
  rafId = 0;
  scheduleSnap();
}

function togglePlay() {
  if (playing.value) stopPlayback(true);
  else {
    userPaused = false;
    startPlayback();
  }
}

/* ---- manual scrolling: passive listener + rAF-throttled index sync ---- */
let scrollRaf = 0;
function onScroll() {
  if (playing.value || scrollRaf) return;
  scrollRaf = requestAnimationFrame(() => {
    scrollRaf = 0;
    // Ignore intermediate frames during a year-button jump.
    if (!navigating) syncCurrentFromScroll();
    scheduleSnap();
  });
}

function syncCurrentFromScroll() {
  const vp = viewportEl.value;
  if (!vp) return;
  const center = vp.scrollLeft + vp.clientWidth / 2;
  let best = 0;
  let bestDist = Infinity;
  for (let i = 0; i < loopFrames.length; i++) {
    const frame = frameEls.value[i];
    if (!frame) continue;
    const d = Math.abs(frame.offsetLeft + frame.offsetWidth / 2 - center);
    if (d < bestDist) {
      bestDist = d;
      best = i;
    }
  }
  setCurrent(best);
}

function scheduleSnap() {
  clearTimeout(snapTimer);
  snapTimer = setTimeout(snapToCurrent, 140);
}

let glideTarget = -1; // scrollLeft a pending smooth glide is heading for

function snapToCurrent() {
  const vp = viewportEl.value;
  if (!vp || playing.value || dragPointer !== null) return;
  // A smooth glide is still in flight: wait for it to settle instead of
  // fighting it with a competing scroll or an mid-flight normalize jump.
  if (glideTarget >= 0) {
    if (Math.abs(vp.scrollLeft - glideTarget) > 4) {
      scheduleSnap();
      return;
    }
    glideTarget = -1;
  }
  navigating = false;
  // Settled outside the home band (boundary step): wrap silently —
  // identical frames make this instant index reset invisible.
  measure();
  normalize();
  const left = frameLeft(N + current.value);
  if (Math.abs(vp.scrollLeft - left) > 4) {
    vp.scrollTo({ left, behavior: "smooth" });
  }
}

/* ---- navigation ---- */
let initialPlayTimer = 0;
let glideTimer = 0;
let glideGen = 0; // invalidates pending autoplay-resume timers across rapid clicks

function goTo(i, dir = 0) {
  const vp = viewportEl.value;
  if (!vp) return;
  const wasPlaying = playing.value;
  if (wasPlaying) stopPlayback();
  // Manual navigation while paused must never restart autoplay.
  userPaused = !wasPlaying;
  const gen = ++glideGen;
  clearTimeout(glideTimer);

  const cur = current.value;
  const target = ((i % N) + N) % N;
  current.value = target;

  // Pick the physical copy to glide to. The home band copy is the default,
  // but a step across the loop boundary glides ONE frame forward/backward
  // into the boundary clone — never a long rewind across the whole strip.
  let phys = N + target;
  if (dir === 1 && target < cur) phys = 2 * N + target; // Next past 2026 → trailing 1998 clone
  else if (dir === -1 && target > cur) phys = target;   // Prev past 1998 → leading 2026 clone

  navigating = true;
  // If a previous glide left us outside the home band, re-enter it
  // instantly first; assigning scrollLeft also cancels any in-flight
  // smooth scroll, so rapid clicks retarget cleanly instead of stacking.
  measure();
  normalize();
  const behavior = matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
  const left = frameLeft(phys);
  glideTarget = left;
  vp.scrollTo({ left, behavior });
  scheduleSnap();
  if (wasPlaying && reelVisible && !document.hidden) {
    // resume the drift once the smooth scroll has settled on the target
    glideTimer = setTimeout(() => {
      if (gen === glideGen && !userPaused && !playing.value && reelVisible && !document.hidden) startPlayback();
    }, 900);
  }
}
// Both buttons loop continuously: next past 2026 lands on 1998 and back.
const next = () => goTo(current.value + 1, 1);
const prev = () => goTo(current.value - 1, -1);

function onKey(e) {
  if (e.key === "ArrowRight") {
    e.preventDefault();
    next();
  } else if (e.key === "ArrowLeft") {
    e.preventDefault();
    prev();
  } else if (e.key === " " && e.target === viewportEl.value) {
    e.preventDefault();
    togglePlay();
  }
}

/* ---- mouse drag (touch swipes use native scrolling) ---- */
const dragStartX = { value: 0 };
const dragStartScroll = { value: 0 };

function onPointerDown(e) {
  navigating = false;
  if (e.pointerType === "touch" || e.button !== 0) return;
  dragPointer = e.pointerId;
  dragMoved = false;
  dragStartX.value = e.clientX;
  dragStartScroll.value = viewportEl.value?.scrollLeft ?? 0;
  viewportEl.value?.setPointerCapture(e.pointerId);
}
function onPointerMove(e) {
  if (dragPointer !== e.pointerId) return;
  const vp = viewportEl.value;
  if (!vp) return;
  const dx = e.clientX - dragStartX.value;
  if (Math.abs(dx) > 4 && !dragMoved) {
    dragMoved = true;
    stopPlayback(true);
    vp.style.scrollBehavior = "auto";
  }
  if (dragMoved) vp.scrollLeft = dragStartScroll.value - dx;
}
function onPointerUp(e) {
  if (dragPointer !== e.pointerId) return;
  dragPointer = null;
  const vp = viewportEl.value;
  if (vp) {
    vp.style.scrollBehavior = "";
    if (dragMoved) syncCurrentFromScroll();
  }
  if (dragMoved) scheduleSnap();
}

/* ---- lifecycle ---- */
let visibilityHandler;
let io;
let resizeHandler;

onMounted(() => {
  const vp = viewportEl.value;
  vp.addEventListener("scroll", onScroll, { passive: true });

  // Start centred on 1998 inside the home band so Prev has frames behind it.
  measure();
  vp.scrollLeft = frameLeft(N);

  const mq = typeof matchMedia === "function" ? matchMedia("(prefers-reduced-motion: reduce)") : null;
  if (!mq?.matches) {
    // One observer: starts playback on first appearance, pauses whenever
    // the reel leaves the viewport, resumes when it returns (unless the
    // user manually paused).
    io = new IntersectionObserver(
      ([entry]) => {
        reelVisible = entry.isIntersecting;
        if (!reelVisible) stopPlayback();
        else if (!hasStarted && !document.hidden) {
          hasStarted = true;
          // Defer the first drift slightly so the initial paint settles —
          // starting mid-load keeps repainting during Lighthouse's
          // visual-progress window and drags Speed Index up.
          initialPlayTimer = setTimeout(() => {
            if (reelVisible && !userPaused && !document.hidden) startPlayback();
          }, 1200);
        } else if (hasStarted && !userPaused && !playing.value && !document.hidden) {
          startPlayback();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(reelEl.value);
    visibilityHandler = () => {
      if (document.hidden) stopPlayback();
      else if (reelVisible && hasStarted && !userPaused && !playing.value) startPlayback();
    };
    document.addEventListener("visibilitychange", visibilityHandler);
  }

  resizeHandler = () => {
    measure();
    normalize();
  };
  window.addEventListener("resize", resizeHandler);

  document.addEventListener("keydown", onKey);
});

onBeforeUnmount(() => {
  clearTimeout(initialPlayTimer);
  stopPlayback();
  clearTimeout(snapTimer);
  clearTimeout(glideTimer);
  if (scrollRaf) cancelAnimationFrame(scrollRaf);
  io?.disconnect();
  window.removeEventListener("resize", resizeHandler);
  document.removeEventListener("keydown", onKey);
  document.removeEventListener("visibilitychange", visibilityHandler);
  viewportEl.value?.removeEventListener("scroll", onScroll);
});
</script>

<template>
  <section id="history" class="cinema">
    <div class="backdrop" aria-hidden="true"><HistoryBatik /></div>
    <div class="wrap head">
      <h1>Our Story, Frame by Frame.</h1>
      <p class="intro">{{ history.intro }}</p>
    </div>

    <!-- Year navigation: timeline selector above the reel -->
    <div class="yearnav">
      <div class="years" role="tablist" aria-label="Jump to a milestone year">
        <button
          v-for="(m, i) in milestones"
          :key="m.year"
          type="button"
          role="tab"
          :aria-selected="current === i"
          :class="{ on: current === i }"
          @click="goTo(i)"
        >
          {{ m.year }}
        </button>
      </div>
    </div>

    <!-- Continuous film reel -->
    <div
      ref="reelEl"
      class="reel"
      :class="{ playing }"
      role="region"
      aria-roledescription="carousel"
      aria-label="Rantau UK history film reel"
    >
      <div
        ref="viewportEl"
        class="viewport"
        tabindex="0"
        @wheel.passive="navigating = false"
        @pointerdown="onPointerDown"
        @pointermove="onPointerMove"
        @pointerup="onPointerUp"
        @pointercancel="onPointerUp"
      >
        <div class="track">
          <article
            v-for="(m, i) in loopFrames"
            :key="(i >= N ? 'b' : i >= 0 ? 'h' : 'a') + '-' + m.year + '-' + i"
            :ref="(el) => (frameEls[i] = el)"
            :class="['filmframe', eraClass(m.year), { on: current === logical(i), clone: i < N || i >= 2 * N }]"
            :aria-hidden="i < N || i >= 2 * N ? 'true' : undefined"
            :aria-label="i >= N && i < 2 * N ? `Frame ${pad2(logical(i) + 1)}: ${m.year}` : undefined"
          >
            <div class="sprockets top" aria-hidden="true"></div>
            <div class="gate">
              <picture v-if="hasAsset(m.year)">
                <source
                  type="image/avif"
                  :srcset="`/images/history/${m.year}-580.avif 580w, /images/history/${m.year}.avif 960w`"
                  sizes="(max-width: 760px) 78vw, 420px"
                />
                <img
                  :src="`/images/history/${m.year}.webp`"
                  :srcset="`/images/history/${m.year}-580.webp 580w, /images/history/${m.year}.webp 960w`"
                  sizes="(max-width: 760px) 78vw, 420px"
                  :alt="i >= N && i < 2 * N ? `${m.year} — ${m.title}` : ''"
                  :loading="i >= N && i < N + 3 ? 'eager' : 'lazy'"
                  :fetchpriority="i === N ? 'high' : 'low'"
                  :width="imageDims[m.year].w"
                  :height="imageDims[m.year].h"
                  decoding="async"
                />
              </picture>
              <div v-else class="awaiting"><span>{{ m.year }}</span></div>
            </div>
            <p class="edge-print" aria-hidden="true">
              RANTAU CHRONICLE · FRAME {{ pad2(logical(i) + 1) }} · {{ m.year }} · KODAK SAFETY 5063
            </p>
            <div class="sprockets bottom" aria-hidden="true"></div>
          </article>
        </div>
      </div>
      <div class="grain" aria-hidden="true"></div>
    </div>

    <!-- Minimalist playback controls: directly under the reel -->
    <div class="playbar" aria-label="Playback controls">
      <button type="button" class="ctl" @click="prev" aria-label="Previous frame">
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>
      <button type="button" class="ctl play" @click="togglePlay" :aria-label="playing ? 'Pause' : 'Play'">
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path v-if="playing" d="M6 5h4v14H6zM14 5h4v14h-4z" />
          <path v-else d="M7 4l13 8-13 8z" />
        </svg>
      </button>
      <button type="button" class="ctl" @click="next" aria-label="Next frame">
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M9 5l7 7-7 7" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>
    </div>

    <!-- Selected frame story: sits tight under the controls -->
    <div class="wrap storypanel" aria-live="polite">
      <!-- All frames contribute to layout, only the active one is readable. -->
      <div
        v-for="(item, i) in milestones"
        :key="item.year"
        class="storycard"
        :class="{ active: current === i }"
        :aria-hidden="current !== i"
        :inert="current !== i"
      >
        <p class="slate">
          FRAME {{ pad2(i + 1) }} / {{ pad2(milestones.length) }} · {{ item.year }}
        </p>
        <h2>{{ item.title }}</h2>
        <p class="body">{{ item.body }}</p>
        <p class="caption">Archival illustration — {{ captions[item.year] }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cinema {
  position: relative;
  /* Extend behind the fixed dock while keeping the heading below it. */
  --dock-space: 120px;
  margin-top: calc(-1 * var(--dock-space));
  min-height: 100vh;
  min-height: 100dvh;
  padding: calc(var(--dock-space) + clamp(8px, 2vh, 30px)) 0 clamp(12px, 1.8vh, 32px);
  color: #33271b;
  isolation: isolate;
  overflow: clip;
}
.backdrop {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(60% 34% at 50% 0%, #fbf3dd, transparent 70%),
    linear-gradient(180deg, #f8f0da, #f4ecd6 55%, #efe4c9 100%);
  color: #33271b;
  margin-top: -120px;
  padding: calc(120px + 24px) 0 40px;
  /* clip both axes so the decorative layers never bleed outside the
     section and re-clip on every compositor pass */
  overflow: clip;
}
/* every content layer sits above the batik decoration */
.head,
.yearnav,
.reel,
.playbar,
.storypanel {
  position: relative;
  z-index: 1;
}
.head {
  text-align: center;
  max-width: 900px;
  padding-top: 4px;
}
.head h1 {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  font: bold clamp(28px, 3vw, 44px)/1.05 Georgia, serif;
  letter-spacing: -0.03em;
  color: #1d2a3a;
  margin: 2px 0;
  white-space: nowrap;
}
/* small batik rule accents flanking the heading */
.head h1::before,
.head h1::after {
  content: "";
  flex: 0 0 auto;
  width: clamp(28px, 4vw, 56px);
  height: 10px;
  background:
    radial-gradient(circle at 50% 50%, #b98a3c 1.5px, transparent 2px) 0 0 / 8px 8px repeat-x,
    linear-gradient(90deg, #b98a3c66, #b98a3c33);
  border-radius: 5px;
  opacity: 0.55;
}
.head h1::after {
  transform: scaleX(-1);
}
.intro {
  font: italic 700 clamp(15px, 1.3vw, 18px)/1.4 Georgia, serif;
  color: #6b5a44;
  margin: 4px 0 0;
}

/* ---- reel ---- */
.reel {
  position: relative;
  margin: 0 auto;
  background: linear-gradient(180deg, #241b12, #2e2318 55%, #241b12);
  padding: clamp(8px, 1.3vh, 14px) 0;
  box-shadow: inset 0 2px 10px #00000066, inset 0 -2px 10px #00000066, 0 14px 30px -18px #241b1288;
}
.viewport {
  --frame-width: clamp(280px, 29vw, 390px);
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: none;
  touch-action: pan-x pan-y;
  cursor: grab;
  outline-offset: -3px;
}
.viewport:active {
  cursor: grabbing;
}
.viewport::-webkit-scrollbar {
  display: none;
}
.track {
  display: flex;
  align-items: center;
  gap: 10px;
  width: max-content;
  /* Clone bands continue past both edges, so only a half-frame of padding
     is needed to centre the first/last frame inside their own band. */
  padding: 0 calc((100% - var(--frame-width)) / 2);
}

/* Film frame: dark border, sprocket strips, image inside the gate */
.filmframe {
  flex: 0 0 auto;
  width: var(--frame-width);
  background: #1a130b;
  border: 1px solid #3a2d1c;
  padding: 6px 8px;
  opacity: 0.72;
  transform: scale(0.97);
  transition: opacity 0.35s ease, transform 0.35s ease;
}
.filmframe.on {
  opacity: 1;
  transform: scale(1);
}
@media (prefers-reduced-motion: reduce) {
  .filmframe {
    transition: none;
  }
}
/* Sprocket holes: one CSS pattern for every frame (home + clones).
   Matches the original 14 rounded white holes per strip: hole + gap pitch
   is (strip width) / 14, with the first/last hole flush to the strip ends
   like the original flex space-between layout. The darker top edge inside
   each hole emulates the original inset shadow. */
.sprockets {
  height: 17px; /* 3px padding + 11px hole + 3px padding */
  --hole: #f6efe0;
  --pitch: 23.1px; /* (390px frame - 16px padding - 32px gap) / 14 ≈ 24.4px; tuned visually */
  background-image:
    linear-gradient(180deg, #00000022 0 2px, transparent 2px),
    repeating-linear-gradient(
      90deg,
      var(--hole) 0 16px,
      transparent 16px var(--pitch)
    );
  background-size: var(--pitch) 11px;
  background-repeat: repeat-x;
  background-position: 0 3px;
}
.gate {
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: #0d0a06;
}
.gate picture,
.gate img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
/* Static era grading — painted once per image, never animated */
.era-vintage img {
  filter: sepia(0.32) saturate(0.82) contrast(0.96) brightness(0.97);
}
.era-faded img {
  filter: sepia(0.14) saturate(0.88) contrast(0.94) brightness(1.02);
}
.era-modern img {
  filter: none;
}
.awaiting {
  display: grid;
  place-content: center;
  height: 100%;
  color: #6b5a44;
  font: 700 34px Georgia, serif;
}
.edge-print {
  margin: 5px 2px;
  font: 700 8px/1.5 Arial, sans-serif;
  letter-spacing: 2.4px;
  color: #d9c79a;
  text-transform: uppercase;
  white-space: nowrap;
  overflow: hidden;
}

/* Subtle static grain overlay over the whole strip — plain opacity, no
   blend mode (blend modes re-composite the whole stacking context on
   every frame transition and caused the batik background to flicker) */
.grain {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image: url("/images/history/paper-grain.avif");
  background-size: 256px 256px;
  opacity: 0.07;
}

/* ---- minimalist playback controls (bottom, secondary) ---- */
.playbar {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  margin-top: 10px;
}
.ctl {
  width: 44px;
  height: 44px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: 1px solid #33271b3d;
  border-radius: 50%;
  background: transparent;
  color: #33271b;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}
.ctl:hover:not(:disabled) {
  background: #33271b;
  border-color: #33271b;
  color: #f6efe0;
}
.ctl.play {
  width: 46px;
  height: 46px;
  background: #8f3131;
  border-color: #6f2525;
  color: #f6efe0;
}
.ctl.play:hover {
  background: #6f2525;
}
.ctl svg {
  display: block;
}
/* ---- year navigation (above the reel) ---- */
.yearnav {
  display: flex;
  justify-content: center;
  margin: 20px 0 10px;
}
.years {
  display: flex;
  margin: 0;
  gap: clamp(10px, 2vw, 26px);
  justify-content: center;
}
.years button {
  position: relative;
  min-width: 52px;
  height: 30px;
  padding: 0 8px;
  border: none;
  background: transparent;
  color: #6b5a44;
  font: 700 13px Arial, sans-serif;
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: color 0.2s ease;
}
.years button::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: 2px;
  width: 18px;
  height: 2px;
  transform: translateX(-50%) scaleX(0);
  background: #8f3131;
  transition: transform 0.22s ease;
}
.years button:hover {
  color: #1d2a3a;
}
.years button.on {
  color: #1d2a3a;
}
.years button.on::after {
  transform: translateX(-50%) scaleX(1);
}
@media (prefers-reduced-motion: reduce) {
  .years button::after {
    transition: none;
  }
}

/* ---- story panel: directly under the playbar ---- */
.storypanel {
  display: grid;
  justify-items: center;
}
.storycard {
  grid-area: 1 / 1;
  align-self: start;
  width: min(100%, 640px);
  margin-top: 6px;
  text-align: center;
  visibility: hidden;
  opacity: 0;
}
.storycard.active {
  visibility: visible;
  opacity: 1;
}
@media (prefers-reduced-motion: no-preference) {
  .storycard {
    transition: opacity 160ms ease-out, visibility 0s 160ms;
  }
  .storycard.active {
    transition-delay: 0s;
  }
}
/* batik hairline above the description block */
.storycard::before {
  content: "";
  display: block;
  width: 120px;
  height: 1px;
  margin: 0 auto 12px;
  background: linear-gradient(90deg, transparent, #b98a3c8c, transparent);
}
.slate {
  font: 700 11px/1.6 Arial, sans-serif;
  letter-spacing: 3px;
  color: #8f3131;
  text-transform: uppercase;
  margin: 0 0 10px;
}
.storycard h2 {
  font: bold clamp(24px, 2.6vw, 36px)/1.15 Georgia, serif;
  color: #1d2a3a;
  letter-spacing: -0.02em;
  margin: 0 0 12px;
}
.body {
  font: 16px/1.65 Arial, sans-serif;
  color: #33271b;
  margin: 0 auto;
  max-width: 62ch;
}
.caption {
  font: italic 12.5px/1.6 Georgia, serif;
  color: #6b5a44;
  border-top: 1px solid #33271b26;
  display: inline-block;
  margin: 10px 0 0;
  padding-top: 8px;
}
@media (max-width: 760px) {
  .viewport {
    --frame-width: min(76vw, 340px);
  }
  .head h1 {
    white-space: normal;
  }
  .yearnav {
    margin: 12px 0 8px;
  }
  .years {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 4px 12px;
  }
  .years button {
    min-width: 42px;
    font-size: 12px;
  }
  .storycard {
    margin-top: 4px;
  }
  .playbar {
    margin-top: 12px;
  }
}
</style>
