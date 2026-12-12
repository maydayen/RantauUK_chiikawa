<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";
import data from "../../contents.json";

const v = data.vision_mission;
const about = data.about;
const testimonials = data.optional_extras.testimonials;
const voicePhotos = [
  "/voices/aina.webp",
  "/voices/ravi.webp",
];
const visionParts = v.vision.split("feels at home");
const emit = defineEmits(["show"]);

const activeValue = ref(0);
const artTilt = ref({ x: 0, y: 0, rx: 0, ry: 0 });

// Scroll-triggered journey state for Four Commitments (4 stages: 0..3)
const journeyRef = ref(null);
const journeyProgress = ref(0);
const reducedMotion = ref(false);
const isAutoScrolling = ref(false);
let rafId = null;
let scrollUnlockTimer = null;

const stageCount = v.commitments.length;

const activeStage = computed(() =>
  Math.min(stageCount - 1, Math.max(0, Math.round(journeyProgress.value))),
);

// Active path stroke-dashoffset (0..1000) drawing progressively from the stamp image to the description card
const imageToDescDashOffset = computed(() => {
  if (reducedMotion.value) return 0;
  const p = journeyProgress.value;
  if (p <= 0.02) return 0;
  const local = p - Math.floor(p);
  if (local <= 0.02 || local >= 0.98) return 0;
  // Draw smoothly from image (left) -> description (right) as each stage arrives
  const eased = Math.min(1, local * 1.15);
  return Math.round(1000 * (1 - eased));
});

function updateScrollProgress() {
  rafId = null;
  if (reducedMotion.value || !journeyRef.value) return;
  const rect = journeyRef.value.getBoundingClientRect();
  const headerOffset = window.innerWidth <= 760 ? 68 : 82;
  const stickyHeight = window.innerHeight - headerOffset;
  const totalScrollable = rect.height - stickyHeight;
  if (totalScrollable <= 0) {
    journeyProgress.value = 0;
    return;
  }
  const scrolled = Math.min(Math.max(headerOffset - rect.top, 0), totalScrollable);
  journeyProgress.value = (scrolled / totalScrollable) * (stageCount - 1);
}

function onScroll() {
  if (rafId !== null) return;
  rafId = window.requestAnimationFrame(updateScrollProgress);
}

function goToStage(targetIdx) {
  const clamped = Math.min(stageCount - 1, Math.max(0, targetIdx));
  if (reducedMotion.value || !journeyRef.value) {
    journeyProgress.value = clamped;
    return;
  }
  if (isAutoScrolling.value) return;
  isAutoScrolling.value = true;
  clearTimeout(scrollUnlockTimer);

  const rect = journeyRef.value.getBoundingClientRect();
  const headerOffset = window.innerWidth <= 760 ? 68 : 82;
  const stickyHeight = window.innerHeight - headerOffset;
  const totalScrollable = Math.max(0, rect.height - stickyHeight);
  const sectionTop = window.scrollY + rect.top - headerOffset;
  const targetY = sectionTop + (clamped / (stageCount - 1)) * totalScrollable;

  window.scrollTo({ top: targetY, behavior: "smooth" });
  scrollUnlockTimer = setTimeout(() => {
    isAutoScrolling.value = false;
  }, 550);
}

function prevStage() {
  goToStage(activeStage.value - 1);
}

function nextStage() {
  goToStage(activeStage.value + 1);
}

// Compute smooth curved-path transform for each stamp image based on scroll progress
function stampStyle(idx) {
  const d = idx - journeyProgress.value;

  if (reducedMotion.value) {
    const isCurrent = Math.round(journeyProgress.value) === idx;
    return {
      opacity: isCurrent ? 1 : 0,
      transform: "translate3d(0, 0, 0) scale(1)",
      zIndex: isCurrent ? 4 : 1,
      pointerEvents: isCurrent ? "auto" : "none",
    };
  }

  // Stage is currently arriving from bottom-right along a quadratic Bezier curve
  if (d > 0 && d <= 1.05) {
    const u = Math.min(1, Math.max(0, 1 - d)); // 0 at bottom-right -> 1 at centre
    // Smooth ease in-out cubic
    const t = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
    // Quadratic Bezier: P0(44vw, 36vh) -> P1(24vw, -6vh) -> P2(0, 0)
    const inv = 1 - t;
    const xVw = inv * inv * 44 + 2 * inv * t * 22;
    const yVh = inv * inv * 36 + 2 * inv * t * -5;
    const scale = 0.46 + 0.54 * t;
    const rotate = 13 * (1 - t);
    const opacity = Math.min(1, Math.max(0, (u - 0.04) * 2.1));

    return {
      opacity,
      transform: `translate3d(${xVw.toFixed(2)}vw, ${yVh.toFixed(2)}vh, 0) scale(${scale.toFixed(3)}) rotate(${rotate.toFixed(2)}deg)`,
      zIndex: u > 0.5 ? 4 : 3,
      pointerEvents: u > 0.7 ? "auto" : "none",
    };
  }

  // Stage is active (d === 0) or receding gently toward upper-left
  if (d <= 0 && d >= -1.05) {
    const vProg = Math.min(1, Math.max(0, -d)); // 0 at centre -> 1 at upper-left
    const t = vProg * vProg * (3 - 2 * vProg);
    const xVw = -30 * t;
    const yVh = -20 * t;
    const scale = 1 - 0.42 * t;
    const rotate = -10 * t;
    const opacity = Math.max(0, 1 - t * 1.18);

    return {
      opacity,
      transform: `translate3d(${xVw.toFixed(2)}vw, ${yVh.toFixed(2)}vh, 0) scale(${scale.toFixed(3)}) rotate(${rotate.toFixed(2)}deg)`,
      zIndex: vProg < 0.5 ? 4 : 2,
      pointerEvents: vProg < 0.3 ? "auto" : "none",
    };
  }

  return {
    opacity: 0,
    transform: d > 0 ? "translate3d(44vw, 36vh, 0) scale(0.46)" : "translate3d(-30vw, -20vh, 0) scale(0.58)",
    zIndex: 1,
    pointerEvents: "none",
  };
}

onMounted(() => {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  reducedMotion.value = mq.matches;
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener("scroll", onScroll);
  window.removeEventListener("resize", onScroll);
  if (rafId !== null) window.cancelAnimationFrame(rafId);
  clearTimeout(scrollUnlockTimer);
});

function onBatikMove(e) {
  const rect = e.currentTarget.getBoundingClientRect();
  const nx = (e.clientX - rect.left) / rect.width - 0.5;
  const ny = (e.clientY - rect.top) / rect.height - 0.5;
  artTilt.value = {
    x: nx * 12,
    y: ny * 10,
    rx: -ny * 5,
    ry: nx * 6,
  };
}

function onBatikLeave() {
  artTilt.value = { x: 0, y: 0, rx: 0, ry: 0 };
}

const commitmentMeta = [
  {
    num: "01",
    tag: "42 associations · 7 UK chapters",
    stamp: "/stamps/connect.webp",
    accent: "#5d2879",
    soft: "#f4ebf9",
    extra:
      "From Aberdeen to Plymouth, campus societies and regional groups share news, events and resources as one nationwide family.",
  },
  {
    num: "02",
    tag: "Welfare helpline & Arrival Buddies",
    stamp: "/stamps/support.webp",
    accent: "#255d9e",
    soft: "#e9f1fb",
    extra:
      "Our volunteer helpline rota, hardship fund and Arrival Buddy scheme make sure every student and family has someone to call.",
  },
  {
    num: "03",
    tag: "Festival Rantau & cultural nights",
    stamp: "/stamps/celebrate.webp",
    accent: "#5c331c",
    soft: "#f5ede6",
    extra:
      "From Festival Rantau at Riverside Fields to local Hari Raya, Deepavali, CNY and Kaamatan gatherings across Britain.",
  },
  {
    num: "04",
    tag: "Rantau Talks & career mentoring",
    stamp: "/stamps/give-back.webp",
    accent: "#a63620",
    soft: "#fbece8",
    extra:
      "Connecting graduates, founders and seasoned professionals to mentor newcomers and give back to communities in the UK and Malaysia.",
  },
];

const activeMeta = computed(() => commitmentMeta[activeStage.value]);

const valueDetails = [
  {
    num: "01",
    subtitle: "Unity in diversity",
    cardBg: "#f2f6fa",
    cardAccent: "#184e77",
    cardPattern: "url('/values/bg-blue.webp')",
    metaLeftLabel: "COMMUNITY",
    metaLeftValue: "All 13 states",
    metaRightLabel: "EDITION",
    metaRightValue: "Since 1998",
    practice:
      "Every chapter welcomes students, families and professionals from all 13 states — and anyone with a connection to Malaysia.",
  },
  {
    num: "02",
    subtitle: "Collective spirit",
    cardBg: "#f2f7f3",
    cardAccent: "#0f6b5b",
    cardPattern: "url('/values/bg-green.webp')",
    metaLeftLabel: "VOLUNTEERS",
    metaLeftValue: "100% unpaid",
    metaRightLabel: "CHAPTERS",
    metaRightValue: "7 UK regions",
    practice:
      "100% volunteer-run since 1998: from our unpaid elected committee to the 120 volunteers who bring Festival Rantau to life.",
  },
  {
    num: "03",
    subtitle: "Mutual respect",
    cardBg: "#fcf4f2",
    cardAccent: "#a62639",
    cardPattern: "url('/values/bg-red.webp')",
    metaLeftLabel: "BRIDGE",
    metaLeftValue: "Malaysia · UK",
    metaRightLabel: "NETWORK",
    metaRightValue: "42 groups",
    practice:
      "Honouring our Malaysian roots while building warm, lasting friendships across the British towns and cities we call home.",
  },
];
</script>

<template>
  <div class="mission-page">
    <!-- 1. HERO: VISION & MISSION (MALAYSIAN BATIK TAPESTRY DESIGN) -->
    <section id="mission" class="mission-hero">
      <div class="mission-hero-grid">
        <div class="hero-copy">
          <small><i></i>Vision &amp; Mission · Since {{ about.founded }}</small>
          <h1 class="vision-heading">
            <template v-if="visionParts.length === 2">
              {{ visionParts[0] }}<em>feels at home</em>{{ visionParts[1] }}
            </template>
            <template v-else>{{ v.vision }}</template>
          </h1>

          <p class="hero-tagline">
            {{ about.tagline }} — {{ about.full_name_malay }}
          </p>

          <!-- Batik heritage palette accent bar -->
          <div class="batik-swatches" aria-hidden="true">
            <span class="swatch s-indigo"></span>
            <span class="swatch s-teal"></span>
            <span class="swatch s-hibiscus"></span>
            <span class="swatch s-gold"></span>
            <span class="swatch-label">Handcrafted in spirit · Woven across 7 UK chapters</span>
          </div>

          <div class="actions">
            <button
              class="btn red"
              type="button"
              @click="emit('show', 'Become a member')"
            >
              Join Rantau UK — it's free <span>→</span>
            </button>
            <a class="link" href="/history/">Read our 28-year story</a>
          </div>
        </div>

        <!-- Right column: interactive batik artwork + mission quote below it -->
        <div class="hero-batik-col">
          <div
            class="hero-batik-interactive"
            @mousemove="onBatikMove"
            @mouseleave="onBatikLeave"
          >
            <div
              class="hero-batik-inner"
              :style="{
                transform: `perspective(900px) translate3d(${artTilt.x}px, ${artTilt.y}px, 0) rotateX(${artTilt.rx}deg) rotateY(${artTilt.ry}deg)`,
              }"
            >
              <img
                src="/batik-hero.webp"
                srcset="/batik-hero-sm.webp 420w, /batik-hero.webp 540w"
                sizes="(max-width: 860px) 420px, 540px"
                width="540"
                height="587"
                fetchpriority="high"
                decoding="async"
                alt="Illustration of a Malaysian woman presenting colourful hand-painted batik cloths"
                class="hero-batik-art"
              />
            </div>
          </div>

          <p class="mission-lead">“{{ v.mission }}”</p>
        </div>
      </div>

      <!-- Subtle batik trim ribbon along the bottom of the hero -->
      <div class="hero-batik-ribbon" aria-hidden="true"></div>
    </section>

    <!-- 2. FOUR COMMITMENTS: INTERACTIVE SCROLL-TRIGGERED JOURNEY -->
    <section
      ref="journeyRef"
      class="commitments-journey"
      :class="{ 'is-reduced': reducedMotion }"
      aria-label="Four commitments journey"
    >
      <div
        class="journey-sticky"
        :style="{
          '--stage-accent': activeMeta.accent,
          '--stage-soft': activeMeta.soft,
        }"
      >
        <!-- Animated Twisted Satin Ribbon Path: Stamp Image -> Description Card -->
        <svg
          class="journey-svg"
          viewBox="0 0 1200 720"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
          <!-- Soft shadow beneath the ribbon -->
          <path
            class="journey-link-path"
            d="M 340 398 C 425 432, 532 426, 536 368 C 539 328, 494 326, 494 366 C 494 405, 568 412, 695 388"
            fill="none"
            stroke="#0B1033"
            stroke-opacity="0.11"
            stroke-width="12"
            stroke-linecap="round"
            transform="translate(0, 4)"
            pathLength="1000"
            stroke-dasharray="1000"
            :stroke-dashoffset="imageToDescDashOffset"
          />

          <!-- Twisted ribbon curve synced to the active stamp's color -->
          <path
            class="journey-link-path"
            d="M 340 398 C 425 432, 532 426, 536 368 C 539 328, 494 326, 494 366 C 494 405, 568 412, 695 388"
            fill="none"
            :stroke="activeMeta.accent"
            stroke-opacity="0.96"
            stroke-width="10"
            stroke-linecap="round"
            pathLength="1000"
            stroke-dasharray="1000"
            :stroke-dashoffset="imageToDescDashOffset"
          />

          <!-- Subtle satin highlight sheen along the ribbon -->
          <path
            class="journey-link-path"
            d="M 340 398 C 425 432, 532 426, 536 368 C 539 328, 494 326, 494 366 C 494 405, 568 412, 695 388"
            fill="none"
            stroke="#ffffff"
            stroke-opacity="0.28"
            stroke-width="2.5"
            stroke-linecap="round"
            transform="translate(-0.8, -1.4)"
            pathLength="1000"
            stroke-dasharray="1000"
            :stroke-dashoffset="imageToDescDashOffset"
          />
        </svg>

        <div class="wrap journey-inner">
          <!-- Header row -->
          <div class="journey-header">
            <div>
              <small><i></i>What guides us</small>
              <h2 class="journey-heading">Four commitments to every anak rantau</h2>
            </div>
            <div class="journey-counter" aria-live="polite">
              <span class="counter-current">{{ commitmentMeta[activeStage]?.num }}</span>
              <span class="counter-sep">/</span>
              <span class="counter-total">0{{ stageCount }}</span>
            </div>
          </div>

          <!-- Centerpiece Stage: Travelling Stamps + Story Copy -->
          <div class="journey-stage">
            <div class="stage-visual">
              <div
                v-for="(item, idx) in v.commitments"
                :key="item.title"
                class="journey-stamp-wrap"
                :class="{ 'is-initial': idx === 0 }"
                :style="stampStyle(idx)"
              >
                <img
                  :src="commitmentMeta[idx]?.stamp"
                  width="260"
                  height="356"
                  loading="lazy"
                  decoding="async"
                  :alt="`${item.title} — Malaysia Truly Asia commemorative stamp`"
                  class="journey-stamp-img"
                />
              </div>
            </div>

            <div class="stage-copy-row">
              <div class="stage-copy" aria-live="polite">
                <span class="stage-badge">
                  {{ activeMeta.num }}
                </span>
                <h3 class="stage-title">{{ v.commitments[activeStage].title }}</h3>
                <p class="stage-body">{{ v.commitments[activeStage].body }}</p>
                <p class="stage-extra">{{ activeMeta.extra }}</p>
                <div class="stage-tag">
                  {{ activeMeta.tag }}
                </div>
              </div>

              <div class="stage-arrows">
                <button
                  type="button"
                  class="journey-arrow"
                  :disabled="activeStage === stageCount - 1"
                  aria-label="Next commitment"
                  @click="nextStage"
                >
                  →
                </button>
                <button
                  type="button"
                  class="journey-arrow journey-arrow-prev"
                  :disabled="activeStage === 0"
                  aria-label="Previous commitment"
                  @click="prevStage"
                >
                  ←
                </button>
              </div>
            </div>
          </div>

          <!-- Footer Scroll Indicator -->
          <div class="journey-controls">
            <div
              class="scroll-cue"
              :class="{ 'is-hidden': activeStage === stageCount - 1 }"
              aria-hidden="true"
            >
              <span>Scroll to explore</span>
              <span class="scroll-arrow">↓</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. OUR VALUES: INTERACTIVE PILLARS -->
    <section class="values-section">
      <div class="wrap">
        <div class="section-head">
          <div>
            <small><i></i>Our values</small>
            <h2 class="section-title">Three words we live by</h2>
          </div>
          <p class="section-intro">
            Borrowed from home, practised across Britain — guiding every
            chapter, volunteer rota and gathering we run.
          </p>
        </div>

        <div class="values-grid">
          <div
            v-for="(val, i) in v.values"
            :key="val.name"
            class="value-card"
            :style="{
              '--card-bg': valueDetails[i]?.cardBg,
              '--card-accent': valueDetails[i]?.cardAccent,
              '--card-pattern': valueDetails[i]?.cardPattern,
            }"
          >
            <!-- Very thin traditional batik trim at top -->
            <span class="card-batik-trim" aria-hidden="true"></span>

            <span class="value-card-inner">
              <span class="value-edition">
                RANTAU UK · VALUE NO. {{ valueDetails[i]?.num }}
              </span>

              <span class="value-media">
                <span class="value-media-num">{{ valueDetails[i]?.num }}</span>
                <span class="value-media-word">{{ val.name }}</span>
              </span>

              <span class="value-kicker">{{ valueDetails[i]?.subtitle }}</span>
              <span class="value-rule" aria-hidden="true"></span>
              <span class="value-meaning">{{ val.meaning }}</span>

              <span class="value-practice-box">
                <span class="practice-label">In practice</span>
                <span class="practice-body">{{ valueDetails[i]?.practice }}</span>
              </span>

              <span class="value-meta-footer">
                <span class="value-meta-col">
                  <span class="meta-label">{{ valueDetails[i]?.metaLeftLabel }}</span>
                  <span class="meta-val">{{ valueDetails[i]?.metaLeftValue }}</span>
                </span>
                <span class="value-meta-col">
                  <span class="meta-label">{{ valueDetails[i]?.metaRightLabel }}</span>
                  <span class="meta-val">{{ valueDetails[i]?.metaRightValue }}</span>
                </span>
              </span>
            </span>

            <!-- Very thin traditional batik trim at bottom -->
            <span class="card-batik-trim" aria-hidden="true"></span>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. MISSION IN ACTION (VOICES) -->
    <section class="voices-section">
      <div class="wrap">
        <small><i></i>In their own words</small>
        <h2 class="section-title">What home away from home feels like</h2>

        <div class="voices-list">
          <article
            v-for="(t, i) in testimonials"
            :key="t.name"
            class="voice-story"
          >
            <!-- Left: Pinned Polaroid photo frame with person's description -->
            <div class="polaroid-wrap">
              <!-- Realistic pushpin centered at the top edge -->
              <svg
                class="polaroid-pin"
                viewBox="0 0 44 44"
                fill="none"
                aria-hidden="true"
              >
                <!-- Cast shadow on the frame -->
                <ellipse cx="26" cy="30" rx="11" ry="6" fill="rgba(16, 46, 71, 0.24)" />
                <!-- Pin needle -->
                <path d="M22 25 L24 33" stroke="#5b6670" stroke-width="2.2" stroke-linecap="round" />
                <!-- Pin base rim -->
                <circle cx="21" cy="21" r="11" fill="#8f1826" />
                <!-- Pin dome head -->
                <circle cx="20" cy="19" r="9.5" fill="#c73624" />
                <!-- Glossy specular highlight -->
                <ellipse cx="16.5" cy="15.5" rx="3.4" ry="2.1" transform="rotate(-25 16.5 15.5)" fill="rgba(255, 255, 255, 0.55)" />
              </svg>

              <figure class="polaroid-frame" :class="{ 'tilt-alt': i % 2 === 1 }">
                <div class="polaroid-photo">
                  <img
                    v-if="voicePhotos[i]"
                    :src="voicePhotos[i]"
                    width="360"
                    height="360"
                    loading="lazy"
                    decoding="async"
                    :alt="`${t.name} — ${t.context}`"
                    class="polaroid-img"
                  />
                  <div v-else class="polaroid-monogram" aria-hidden="true">
                    {{ t.name.charAt(0) }}
                  </div>
                </div>
                <figcaption class="polaroid-caption">
                  <strong>{{ t.name }}</strong>
                  <span>{{ t.context }}</span>
                </figcaption>
              </figure>
            </div>

            <!-- Right: Quote -->
            <div class="voice-quote-col">
              <span class="quote-mark" aria-hidden="true">“</span>
              <blockquote class="voice-quote">{{ t.quote }}</blockquote>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- 5. CLOSING CTA BANNER: VINTAGE TWO-PART INVITATION TICKET -->
    <section class="mission-cta-wrap">
      <div class="wrap">
        <div class="ticket-banner">
          <!-- LEFT MAIN TICKET (KL SKYLINE & HIBISCUS BACKGROUND) -->
          <div class="ticket-main">
            <div class="ticket-rope-frame">
              <div class="ticket-main-inner">
                <!-- Left-top brand flower -->
                <div class="ticket-top-row">
                  <div class="ticket-brand">
                    <img
                      src="/mark.svg"
                      width="38"
                      height="38"
                      loading="lazy"
                      decoding="async"
                      alt=""
                      class="ticket-flower"
                    />
                    <span class="ticket-brand-name">Rantau UK</span>
                  </div>
                </div>

                <!-- Airy sky-aligned editorial copy -->
                <div class="ticket-body-block">
                  <h2 class="ticket-headline">
                    Help us keep a little Malaysia in every UK city
                  </h2>
                  <p class="ticket-subcopy">
                    Whether you have an hour to welcome a new student, a weekend
                    to volunteer at Festival Rantau, or simply want to find your
                    local chapter, there is a place for you here.
                  </p>
                </div>

                <!-- Subtle bottom stat chips -->
                <div class="ticket-meta-strip">
                  <span>Since 1998</span>
                  <span>·</span>
                  <span>7 UK Chapters</span>
                  <span>·</span>
                  <span>42 Associations</span>
                  <span>·</span>
                  <span>100% Volunteer-run</span>
                </div>
              </div>
            </div>
          </div>

          <!-- RIGHT LIGHTER BLUE PERFORATED STUB -->
          <div class="ticket-stub">
            <div class="stub-ribbon">Join Rantau UK</div>

            <div class="stub-ornament">
              <span class="stub-motto">Gotong-royong<br />in action</span>
            </div>

            <span class="stub-rsvp">GET INVOLVED</span>

            <div class="stub-actions">
              <button
                class="btn gold stub-btn"
                type="button"
                @click="emit('show', 'Volunteer')"
              >
                Volunteer with us <span>→</span>
              </button>
              <a class="btn cta-outline stub-btn" href="/committee/">
                Meet the committee
              </a>
            </div>

            <span class="stub-footnote">ALL MALAYSIANS WELCOME · UK</span>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Hero section with Malaysian Batik aesthetic */
.mission-hero {
  position: relative;
  overflow: hidden;
  padding: clamp(36px, 4.5vw, 64px) 0 clamp(48px, 5.5vw, 76px);
  background: var(--paper);
}

.mission-hero::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image: url("/commitments-pattern.webp");
  background-repeat: repeat;
  background-size: 460px auto;
  opacity: 0.075;
  pointer-events: none;
  z-index: 0;
}

.hero-batik-col {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  width: 100%;
  margin-top: clamp(-36px, -4.5vw, -64px);
}

.hero-batik-interactive {
  width: 100%;
  max-width: 720px;
  position: relative;
  z-index: 2;
}

.hero-batik-inner {
  position: relative;
  width: 100%;
  aspect-ratio: 540 / 587;
  transition: transform 0.25s ease-out;
  will-change: transform;
}

.hero-batik-art {
  display: block;
  width: 100%;
  height: auto;
  user-select: none;
  pointer-events: none;
  -webkit-mask-image: linear-gradient(
    to bottom,
    transparent 0%,
    rgba(0, 0, 0, 0.25) 6%,
    rgba(0, 0, 0, 0.85) 14%,
    black 22%,
    black 100%
  );
  mask-image: linear-gradient(
    to bottom,
    transparent 0%,
    rgba(0, 0, 0, 0.25) 6%,
    rgba(0, 0, 0, 0.85) 14%,
    black 22%,
    black 100%
  );
}

@media (prefers-reduced-motion: reduce) {
  .hero-batik-inner {
    transform: none !important;
    transition: none;
  }
}

.hero-batik-ribbon {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 8px;
  z-index: 3;
  background: repeating-linear-gradient(
    90deg,
    #102e47 0 28px,
    #0d6973 28px 56px,
    #d9455f 56px 76px,
    #ffc753 76px 96px
  );
  opacity: 0.9;
}

.mission-hero-grid {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: clamp(24px, 3.5vw, 48px);
  align-items: center;
  padding-left: max(5.5%, calc((100% - 1250px) / 2));
  padding-right: 0;
}

.vision-heading {
  font: bold clamp(34px, 4vw, 56px) / 1.08 Georgia, serif;
  letter-spacing: -0.035em;
  margin: 18px 0 20px;
  color: var(--ink);
}

.mission-lead {
  font: italic 600 clamp(14.5px, 1.15vw, 17px) / 1.45 Georgia, serif;
  letter-spacing: -0.01em;
  margin: 14px max(5.5%, 24px) 0 0;
  color: #102e47dd;
  max-width: 44ch;
  text-align: right;
}

.hero-tagline {
  font-size: clamp(15px, 1.15vw, 17.5px);
  color: #102e47cc;
  margin: 0;
  max-width: 48ch;
}

.batik-swatches {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 18px;
  flex-wrap: wrap;
}

.swatch {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 2px solid #fff9ed;
  box-shadow: 0 1px 4px rgba(16, 46, 71, 0.2);
}

.s-indigo {
  background: #102e47;
}

.s-teal {
  background: #0d6973;
}

.s-hibiscus {
  background: #d9455f;
}

.s-gold {
  background: #e09f34;
}

.swatch-label {
  font-size: 12.5px;
  font-weight: 700;
  color: #086960;
  letter-spacing: 0.3px;
  margin-left: 4px;
}

/* Shared section headers */
.section-head {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 32px;
  align-items: end;
  margin-bottom: 42px;
}

.section-title {
  font: bold clamp(30px, 3.2vw, 46px) / 1.1 Georgia, serif;
  letter-spacing: -0.03em;
  margin: 12px 0 0;
}

.section-intro {
  margin: 0;
  font-size: 17px;
  color: #102e47cc;
  max-width: 46ch;
}

/* Commitments: Scroll-Triggered Mission Journey */
.commitments-journey {
  position: relative;
  height: 360vh;
  padding: 0 !important;
  background: var(--paper);
}

.commitments-journey.is-reduced {
  height: auto;
}

.journey-sticky {
  position: sticky;
  top: 82px;
  height: calc(100vh - 82px);
  min-height: 580px;
  overflow: hidden;
  background: var(--paper);
  display: flex;
  align-items: stretch;
}

.commitments-journey.is-reduced .journey-sticky {
  position: relative;
  top: 0;
  height: auto;
  padding: 64px 0;
}

.journey-sticky::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image: url("/commitments-pattern.webp");
  background-repeat: repeat;
  background-size: 460px auto;
  opacity: 0.075;
  pointer-events: none;
  z-index: 0;
}

.journey-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}

.journey-link-path {
  transition: stroke 0.35s ease, stroke-dashoffset 0.12s linear;
}

.journey-inner {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: clamp(22px, 3vh, 38px) 0 clamp(18px, 2.5vh, 30px);
  height: 100%;
  box-sizing: border-box;
}

.journey-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
}

.journey-heading {
  font: bold clamp(26px, 2.8vw, 40px) / 1.1 Georgia, serif;
  letter-spacing: -0.03em;
  margin: 8px 0 0;
  color: #0b1033;
}

.journey-counter {
  font: bold clamp(22px, 2.2vw, 32px) / 1 Georgia, serif;
  color: #0b1033;
  white-space: nowrap;
}

.counter-current {
  color: var(--stage-accent, #b4182d);
  transition: color 0.3s ease;
}

.counter-sep {
  margin: 0 4px;
  opacity: 0.35;
}

.counter-total {
  font-size: 0.65em;
  opacity: 0.55;
}

.journey-stage {
  flex: 1;
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  align-items: center;
  gap: clamp(24px, 4vw, 60px);
  min-height: 0;
}

.stage-visual {
  position: relative;
  height: clamp(280px, 48vh, 430px);
  display: grid;
  place-items: center;
}

.journey-stamp-wrap {
  position: absolute;
  width: clamp(200px, 26vw, 305px);
  aspect-ratio: 560 / 766;
  will-change: transform, opacity;
  display: grid;
  place-items: center;
}

.journey-stamp-wrap.is-initial {
  animation: stamp-entrance 0.75s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.journey-stamp-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
  filter: drop-shadow(0 20px 30px rgba(11, 16, 51, 0.22));
}

.stage-copy-row {
  display: flex;
  align-items: center;
  gap: 32px;
}

.stage-copy {
  flex: 1;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(8px);
  border: 1px solid color-mix(in srgb, var(--stage-accent, #0b1033) 20%, transparent);
  border-left: 5px solid var(--stage-accent, #f5c400);
  border-radius: 22px;
  padding: clamp(24px, 3vw, 36px);
  box-shadow: 0 18px 38px rgba(11, 16, 51, 0.08);
  max-width: 46ch;
  transition: border-color 0.3s ease;
}

.stage-arrows {
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex-shrink: 0;
  margin-left: 12px;
}

.stage-badge {
  display: inline-block;
  font: bold 13px / 1 Georgia, serif;
  letter-spacing: 1.4px;
  color: var(--stage-accent, #b4182d);
  background: var(--stage-soft, #fdeae8);
  padding: 7px 14px;
  border-radius: 999px;
  transition: color 0.3s ease, background 0.3s ease;
}

.stage-title {
  font: bold clamp(30px, 3vw, 44px) / 1.1 Georgia, serif;
  letter-spacing: -0.03em;
  color: var(--stage-accent, #0b1033);
  margin: 14px 0 12px;
  transition: color 0.3s ease;
}

.stage-body {
  font: bold clamp(16px, 1.3vw, 19px) / 1.45 Arial, sans-serif;
  color: #0b1033;
  margin: 0 0 12px;
}

.stage-extra {
  font-size: 15px;
  line-height: 1.55;
  color: #102e47cc;
  margin: 0 0 18px;
}

.stage-tag {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font: bold 13px / 1.2 Arial, sans-serif;
  color: var(--stage-accent, #086960);
  padding-top: 14px;
  border-top: 1px solid color-mix(in srgb, var(--stage-accent, #0b1033) 20%, transparent);
  width: 100%;
  transition: color 0.3s ease, border-color 0.3s ease;
}

.journey-controls {
  display: flex;
  align-items: center;
  justify-content: center;
}

.journey-arrow {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: 1.5px solid #0b1033;
  background: #0b1033;
  color: #fff9ed;
  font: bold 20px / 1 Arial, sans-serif;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: transform 0.2s ease, background 0.2s ease, opacity 0.2s ease;
}

.journey-arrow-prev {
  background: rgba(255, 255, 255, 0.85);
  color: #0b1033;
}

.journey-arrow:hover:not(:disabled) {
  background: #b4182d;
  border-color: #b4182d;
  color: #fff9ed;
  transform: translateY(-2px);
}

.journey-arrow:disabled {
  opacity: 0.25;
  cursor: not-allowed;
}

.scroll-cue {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font: bold 12.5px / 1 Arial, sans-serif;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: #0b1033bb;
  transition: opacity 0.3s ease;
}

.scroll-cue.is-hidden {
  opacity: 0;
  pointer-events: none;
}

.scroll-arrow {
  display: inline-block;
  font-size: 16px;
  color: #b4182d;
  animation: bounce-down 1.6s ease-in-out infinite;
}

@keyframes stamp-entrance {
  from {
    opacity: 0;
    transform: translate3d(0, 18px, 0) scale(0.92);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0) scale(1);
  }
}

@keyframes bounce-down {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(5px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .journey-stamp-wrap.is-initial,
  .scroll-arrow {
    animation: none;
  }
}

/* Values section */
.values-section {
  position: relative;
  overflow: hidden;
  padding: 84px 0;
  background: var(--paper);
}

.values-section::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image: url("/commitments-pattern.webp");
  background-repeat: repeat;
  background-size: 460px auto;
  opacity: 0.075;
  pointer-events: none;
  z-index: 0;
}

.values-section .wrap {
  position: relative;
  z-index: 1;
}

.values-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.value-card {
  position: relative;
  display: flex;
  flex-direction: column;
  text-align: left;
  background: var(--card-bg, #f5f7f8);
  color: var(--ink);
  border: 1.5px solid color-mix(in srgb, var(--card-accent, #102e47) 24%, transparent);
  border-radius: 22px;
  padding: 0;
  overflow: hidden;
  transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
}

.value-card::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image: var(--card-pattern);
  background-size: 240px auto;
  background-repeat: repeat;
  opacity: 0.08;
  pointer-events: none;
  z-index: 0;
}

.value-card:hover {
  transform: translateY(-4px);
  border-color: var(--card-accent, var(--ink));
  box-shadow: 0 16px 32px color-mix(in srgb, var(--card-accent, #102e47) 18%, transparent);
}

.card-batik-trim {
  position: relative;
  z-index: 1;
  display: block;
  width: 100%;
  height: 7px;
  background-image: url("/batik-trim.webp");
  background-size: 260px auto;
  background-position: center;
  flex-shrink: 0;
  opacity: 0.92;
}

.value-card-inner {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 22px 24px 20px;
}

.value-edition {
  display: block;
  font: bold 10px / 1 Arial, sans-serif;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--card-accent, #086960);
  margin-bottom: 14px;
}

.value-media {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  width: 100%;
  padding: 16px 0 12px;
  margin-bottom: 10px;
  box-sizing: border-box;
  background: transparent;
}

.value-media-num {
  display: block;
  font: bold 11px / 1 Arial, sans-serif;
  letter-spacing: 2.2px;
  color: var(--card-accent, var(--red));
  margin-bottom: 6px;
}

.value-media-word {
  display: block;
  font-family: "Norwester", "Arial Narrow", Impact, sans-serif;
  font-weight: 400;
  font-size: clamp(32px, 3vw, 44px);
  line-height: 1.05;
  letter-spacing: 0.04em;
  color: var(--card-accent, #0b1033);
  transition: transform 0.25s ease;
}

.value-card:hover .value-media-word {
  transform: scale(1.04);
}

.value-kicker {
  display: block;
  font: 700 19px / 1.25 Arial, sans-serif;
  font-style: normal;
  color: #0b1033;
  margin-bottom: 10px;
}

.value-rule {
  display: block;
  width: 44px;
  height: 2.5px;
  background: var(--card-accent, #086960);
  margin-bottom: 12px;
}

.value-meaning {
  display: block;
  font: italic 14.5px / 1.55 Georgia, serif;
  color: #102e47dd;
  margin: 0 0 16px;
}

.value-practice-box {
  display: block;
  padding: 12px 14px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.62);
  border-left: 3px solid var(--card-accent, #f5c400);
  margin-bottom: 20px;
  flex: 1;
}

.practice-label {
  display: block;
  font: bold 9.5px / 1 Arial, sans-serif;
  letter-spacing: 1.6px;
  text-transform: uppercase;
  color: var(--card-accent, var(--red));
  margin-bottom: 6px;
}

.practice-body {
  display: block;
  font: 13.5px / 1.5 Arial, sans-serif;
  color: #102e47cc;
}

.value-meta-footer {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  padding-top: 12px;
  border-top: 1px solid color-mix(in srgb, var(--card-accent, #102e47) 26%, transparent);
}

.value-meta-col {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.meta-label {
  font: bold 9px / 1 Arial, sans-serif;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: var(--card-accent, #086960);
}

.meta-val {
  font: italic 12.5px / 1.25 Georgia, serif;
  color: #0b1033;
}

/* Voices section: Pinned Polaroid Frame + Quote */
.voices-section {
  position: relative;
  overflow: hidden;
  padding: 84px 0 64px;
  background: var(--paper);
}

.voices-section::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image: url("/commitments-pattern.webp");
  background-repeat: repeat;
  background-size: 460px auto;
  opacity: 0.075;
  pointer-events: none;
  z-index: 0;
}

.voices-section .wrap {
  position: relative;
  z-index: 1;
}

.voices-list {
  display: flex;
  flex-direction: column;
  gap: 44px;
  margin-top: 44px;
}

.voice-story {
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: clamp(28px, 5vw, 64px);
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(4px);
  border: 1px solid rgba(16, 46, 71, 0.12);
  border-radius: 26px;
  padding: clamp(26px, 3.5vw, 44px);
}

.voice-story:nth-child(2n) {
  background: rgba(255, 243, 214, 0.76);
}

.polaroid-wrap {
  position: relative;
  padding-top: 14px;
  display: flex;
  justify-content: center;
}

.polaroid-pin {
  position: absolute;
  top: -4px;
  left: 50%;
  transform: translateX(-50%);
  width: 38px;
  height: 38px;
  z-index: 4;
  pointer-events: none;
}

.polaroid-frame {
  margin: 0;
  width: clamp(200px, 21vw, 245px);
  background: #fffdf8;
  border: 1px solid rgba(16, 46, 71, 0.14);
  border-radius: 6px;
  padding: 13px 13px 16px;
  box-shadow:
    0 18px 34px rgba(16, 46, 71, 0.16),
    0 3px 8px rgba(16, 46, 71, 0.08);
  transform: rotate(-2.4deg);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.polaroid-frame.tilt-alt {
  transform: rotate(2.2deg);
}

.voice-story:hover .polaroid-frame {
  transform: rotate(0deg) translateY(-3px);
  box-shadow: 0 22px 40px rgba(16, 46, 71, 0.2);
}

.polaroid-photo {
  width: 100%;
  aspect-ratio: 1 / 1;
  overflow: hidden;
  border-radius: 3px;
  background: #848881;
  display: grid;
  place-items: center;
}

.polaroid-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.polaroid-monogram {
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, #184e77 0%, #0f6b5b 100%);
  color: #ffc753;
  font: bold 74px / 1 Georgia, serif;
}

.polaroid-caption {
  padding-top: 12px;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.polaroid-caption strong {
  font: bold 16px / 1.2 Georgia, serif;
  color: #0b1033;
}

.polaroid-caption span {
  font: 12.5px / 1.35 Arial, sans-serif;
  color: #102e47bb;
}

.voice-quote-col {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.quote-mark {
  display: block;
  font: bold 64px / 0.7 Georgia, serif;
  color: var(--red);
  margin-bottom: 12px;
}

.voice-quote {
  font: bold clamp(21px, 2vw, 29px) / 1.38 Georgia, serif;
  letter-spacing: -0.02em;
  color: #0b1033;
  margin: 0;
  max-width: 38ch;
}

/* Closing CTA: Two-Part Vintage Invitation Ticket */
.mission-cta-wrap {
  position: relative;
  overflow: hidden;
  padding: 36px 0 92px;
  background: var(--paper);
}

.mission-cta-wrap::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image: url("/commitments-pattern.webp");
  background-repeat: repeat;
  background-size: 460px auto;
  opacity: 0.075;
  pointer-events: none;
  z-index: 0;
}

.mission-cta-wrap .wrap {
  position: relative;
  z-index: 1;
}

.ticket-banner {
  display: grid;
  grid-template-columns: 1fr minmax(260px, 310px);
  filter: drop-shadow(0 20px 36px rgba(16, 46, 71, 0.16));
}

.ticket-main {
  position: relative;
  background: #faf6ea;
  border-radius: 26px;
  padding: 14px;
  border-right: 2px dashed rgba(16, 46, 71, 0.25);
}

.ticket-rope-frame {
  height: 100%;
  border-radius: 18px;
  padding: 5px;
  background: repeating-linear-gradient(
    -45deg,
    #1b2e59 0 7px,
    #faf6ea 7px 14px
  );
  box-sizing: border-box;
}

.ticket-main-inner {
  height: 100%;
  min-height: 310px;
  background-color: #e9f7fa;
  background-image:
    linear-gradient(
      108deg,
      rgba(255, 255, 255, 0.86) 0%,
      rgba(244, 251, 253, 0.72) 48%,
      rgba(244, 251, 253, 0.16) 76%,
      rgba(27, 46, 89, 0.08) 100%
    ),
    url("/ticket-skyline.webp");
  background-size: cover;
  background-position: right bottom;
  background-repeat: no-repeat;
  border-radius: 14px;
  padding: clamp(22px, 2.8vw, 34px) clamp(24px, 3.2vw, 38px);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
  text-align: left;
  gap: 18px;
  box-sizing: border-box;
  overflow: hidden;
}

.ticket-top-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px 16px;
}

.ticket-brand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.ticket-flower {
  width: 38px;
  height: 38px;
  display: block;
  filter: drop-shadow(0 3px 6px rgba(16, 46, 71, 0.18));
}

.ticket-brand-name {
  font: bold 20px / 1 Georgia, serif;
  letter-spacing: -0.02em;
  color: #1b2e59;
}

.ticket-kicker-pill {
  display: inline-block;
  background: #1b2e59;
  color: #ffc753;
  font: bold 10.5px / 1 Arial, sans-serif;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  padding: 6px 12px;
  border-radius: 999px;
}

.ticket-body-block {
  max-width: 44ch;
}

.ticket-headline {
  font: bold clamp(25px, 2.5vw, 36px) / 1.12 Georgia, serif;
  color: #102e47;
  margin: 0 0 12px;
  letter-spacing: -0.025em;
  text-shadow: 0 1px 12px rgba(255, 255, 255, 0.85);
}

.ticket-subcopy {
  margin: 0;
  font-size: 14.5px;
  line-height: 1.55;
  color: #102e47ee;
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(4px);
  padding: 10px 14px;
  border-radius: 12px;
  border-left: 3px solid #c73624;
}

.ticket-meta-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 10px;
  background: rgba(27, 46, 89, 0.88);
  color: #fff9ed;
  font: bold 11px / 1.2 Arial, sans-serif;
  letter-spacing: 0.7px;
  text-transform: uppercase;
  padding: 8px 14px;
  border-radius: 999px;
}

/* Right lighter blue perforated stub */
.ticket-stub {
  background: linear-gradient(165deg, #3c67ad 0%, #2a4d8c 100%);
  color: var(--paper);
  border-radius: 26px;
  padding: 28px 24px 22px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  text-align: center;
  gap: 14px;
}

.stub-ribbon {
  background: #faf6ea;
  color: #1b2e59;
  font: italic bold 14px / 1 Georgia, serif;
  padding: 7px 20px;
  border-radius: 999px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.14);
}

.stub-ornament {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.stub-motto {
  font: italic bold 27px / 1.15 Georgia, serif;
  color: #fff9ed;
  letter-spacing: -0.015em;
}

.stub-rsvp {
  font: italic bold 15px / 1 Georgia, serif;
  letter-spacing: 0.22em;
  color: #ffc753;
}

.stub-actions {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.stub-btn {
  width: 100%;
  padding: 11px 16px;
  font-size: 14px;
}

.cta-outline {
  background: transparent;
  border: 1.5px solid #fff9ed66;
  color: var(--paper);
}

.cta-outline:hover {
  background: #fff9ed18;
}

.stub-footnote {
  font: bold 9.5px / 1.2 Arial, sans-serif;
  letter-spacing: 1.4px;
  color: rgba(255, 249, 237, 0.65);
}

/* Responsive */
@media (max-width: 860px) {
  .mission-hero-grid {
    grid-template-columns: 1fr;
    padding-left: 5.5%;
    padding-right: 5.5%;
  }

  .hero-batik-col {
    margin-top: 8px;
    align-items: center;
  }

  .hero-batik-interactive {
    width: min(100%, 420px);
  }

  .mission-lead {
    margin: 14px 0 0;
    text-align: center;
  }

  .journey-sticky {
    top: 68px;
    height: calc(100vh - 68px);
  }

  .journey-svg {
    display: none;
  }

  .journey-stage {
    grid-template-columns: 1fr;
    gap: 16px;
    align-content: center;
  }

  .stage-visual {
    height: clamp(200px, 34vh, 280px);
  }

  .journey-stamp-wrap {
    width: clamp(140px, 36vw, 200px);
  }

  .stage-copy-row {
    gap: 12px;
  }

  .stage-copy {
    padding: 18px 20px;
    max-width: none;
  }

  .stage-extra {
    display: none;
  }

  .section-head,
  .values-grid,
  .voice-story {
    grid-template-columns: 1fr;
  }

  .voice-story {
    justify-items: center;
    text-align: center;
  }

  .ticket-banner {
    grid-template-columns: 1fr;
  }

  .ticket-main {
    border-right: none;
    border-bottom: 2px dashed rgba(16, 46, 71, 0.25);
  }
}

@media (max-width: 560px) {
  .scroll-cue {
    display: none;
  }

  .stage-copy-row {
    flex-direction: column;
    align-items: stretch;
  }

  .stage-arrows {
    flex-direction: row-reverse;
    justify-content: center;
  }

  .value-spotlight {
    flex-direction: column;
    align-items: flex-start;
    padding: 24px;
    gap: 16px;
  }
}
</style>
