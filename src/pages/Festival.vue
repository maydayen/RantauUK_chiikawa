<script setup>
import data from "../../contents.json";
import HistoryBatik from "../HistoryBatik.vue";
import { ref, computed, onMounted, onUnmounted } from "vue";
const f = data.flagship_event;
const day = ref(0);
const evening = ref(false);
const nightReady = ref(false);
const picked = ref(null);
const emit = defineEmits(["show"]);
const zoomed = ref(false);
// Zoom into the exact point the user clicked, not the centre.
const origin = ref("50% 50%");
function zoomAt(e) {
  if (zoomed.value) {
    zoomed.value = false;
    return;
  }
  const r = e.currentTarget.getBoundingClientRect();
  origin.value =
    ((e.clientX - r.left) / r.width) * 100 + "% " +
    ((e.clientY - r.top) / r.height) * 100 + "%";
  zoomed.value = true;
}
// A mode swap reloads the painting, so start the zoom from the full view.
function setMode(v) {
  evening.value = v;
  zoomed.value = false;
  origin.value = "50% 50%";
}

// Van Gogh-style paintings for both modes; falls back to the SVG map until
// the files exist at public/images/.
const artFailed = ref(false);
const nightArtFailed = ref(false);

// Highlights stay expanded on desktop so no required text is hidden on load.
const mq = matchMedia("(min-width: 761px)");
const wide = ref(mq.matches);
const sync = (e) => (wide.value = e.matches);
onMounted(() => mq.addEventListener("change", sync));
onUnmounted(() => mq.removeEventListener("change", sync));

const dayMarkers = [
  { text: "Jalan Makan (60+ Food Stalls)", cls: "pin-jalan-makan" },
  { text: "Pentas Utama — Main Stage", cls: "pin-main-stage" },
  { text: "Kampung Kids Zone", cls: "pin-kids-zone" },
  { text: "Rantau Talks Tent", cls: "pin-talks" },
];
const nightMarkers = [
  { text: "Pasar Malam (from 18:00)", cls: "pin-pasar-malam" },
  { text: "Headline Concert (20:00)", cls: "pin-concert" },
  { text: "String Lights", cls: "pin-lights" },
  { text: "Lantern Walk (Sun 19:30)", cls: "pin-lantern" },
];

// Festival postcards in a folder: each card has a labelled tab ("pin")
// sticking out of the folder pocket; click a tab to open that postcard.
// Reserve the folder layout but let the venue photo finish first on phones.
const folder = ref(null);
const loadPhoto = ref(false);
let folderObserver;
onMounted(() => {
  if (!("IntersectionObserver" in window)) {
    loadPhoto.value = true;
    return;
  }
  folderObserver = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    loadPhoto.value = true;
    folderObserver.disconnect();
  }, { rootMargin: "400px 0px" });
  folderObserver.observe(folder.value);
});
onUnmounted(() => folderObserver?.disconnect());
const pcIndex = ref(0);
const pcFlipped = ref(false);
const previewImages = new Map();
function preparePostcard(src) {
  if (navigator.connection?.saveData || previewImages.has(src) || stamps[pcIndex.value].src === src) return;
  const image = new Image();
  previewImages.set(src, image);
  image.onerror = () => previewImages.delete(src);
  image.src = src;
}
// Tapping a highlight title scrolls up to its postcard and opens it;
// Pasar Malam instead switches the venue figure to evening mode.
function summaryJump(item) {
  if (item.title === "Pasar Malam") {
    setMode(true);
    document.querySelector(".artwork-card")?.scrollIntoView({
      behavior: mq.matches ? "smooth" : "auto",
      block: "center",
    });
    return;
  }
  const idx = stamps.findIndex((s) => item.title.startsWith(s.tab));
  if (idx >= 0) {
    pcIndex.value = idx;
    pcFlipped.value = false;
    document.querySelector(".postcards")?.scrollIntoView({
      behavior: mq.matches ? "smooth" : "auto",
      block: "center",
    });
  }
}
// Festival postcards (front painting + back description), bottom of the navy hero.
const stamps = [
  {
    src: "/images/food-stalls.jpg",
    label: "Jalan Makan · 60+ Food Stalls",
    tab: "Jalan Makan",
    alt: "Food stalls along Jalan Makan",
    back: "A street of stalls from every state: nasi kandar, laksa Sarawak, satay Kajang and cendol. Open from 11:00 both days, then glowing under the Pasar Malam lights from 18:00.",
  },
  {
    src: "/images/kampung-kids-zone.jpg",
    label: "Kampung Kids · Under 12s Zone",
    tab: "Kampung Kids",
    alt: "Children's activities in the Kampung Kids zone",
    back: "Wau-making, congkak and batik painting for under-12s. On Sunday at 12:30 the field fills with handmade wau kites for the Kampung Kids competition.",
  },
  {
    src: "/images/main-stage.jpg",
    label: "Pentas Utama · Main Stage",
    tab: "Pentas Utama",
    alt: "Main stage performances at Festival Rantau",
    back: "Dikir barat, sape music, Chinese orchestra, bharatanatyam and Malaysian bands all weekend. Saturday closes with the 20:00 headline concert.",
  },
  {
    src: "/images/rantau-talks.jpg",
    label: "Rantau Talks · Careers & Stories",
    tab: "Rantau Talks",
    alt: "Speakers at the Rantau Talks tent",
    back: "Careers, homecoming and founder stories in the talks tent. Saturday 14:00 asks what it takes to build a career between two countries.",
  },
];

// Linocut ticket designs: per-tier heading, sub-line, info boxes, stub text,
// and carved silhouettes. Prices/tiers still come from contents.json.
const ticketMeta = [
  {
    heading: "TIER: EARLY BIRD",
    sub: "VALID: UNTIL 31 MAR 2027",
    venueBox: "VENUE: RIVERSIDE",
    entryBox: "ENTRY: 1 DAY",
    stubName: "Early Bird",
    stampArc: "EARLY BIRD · EARLY BIRD · EARLY BIRD",
    icon: "M12 5v-2M12 21v-2M5 12H3M21 12h-2M7 7 5.6 5.6M18.4 18.4 17 17M17 7l1.4-1.4M5.6 18.4 7 17M8.5 12a3.5 3.5 0 0 1 7 0",
  },
  {
    heading: "PASS: STANDARD DAY",
    sub: "ACCESS: ALL ZONES",
    venueBox: "VENUE: RIVERSIDE",
    entryBox: "ENTRY: 1 DAY",
    stubName: "Standard",
    stampArc: "STANDARD DAY · STANDARD · STANDARD",
    icon: "M12 3l2.2 5.6L20 10l-4.5 3.6L17 20l-5-3.2L7 20l1.5-6.4L4 10l5.8-1.4Z",
  },
  {
    heading: "PASS: FAMILY BUNDLE",
    sub: "ADMITS: 2 ADULTS + 3 KIDS",
    venueBox: "VENUE: RIVERSIDE",
    entryBox: "GROUP: 5 PAX",
    stubName: "Family",
    stampArc: "FAMILY PASS · FAMILY PASS · FAMILY",
    icon: "M12 20s-7-4.5-9-9c-1.4-3 .6-7 4-7 2.2 0 3.8 1.4 5 3 1.2-1.6 2.8-3 5-3 3.4 0 5.4 4 4 7-2 4.5-9 9-9 9Z",
  },
  {
    heading: "PASS: UNDER 12S",
    sub: "ZONE: KAMPUNG KIDS",
    venueBox: "ZONE: KAMPUNG KIDS",
    entryBox: "ENTRY: 1 DAY",
    stubName: "Under 12s",
    stampArc: "UNDER 12S · KIDS PASS · UNDER 12S",
    icon: "M12 4a4 4 0 0 1 4 4v2l4 3-8 5-8-5 4-3V8a4 4 0 0 1 4-4ZM12 18v4",
  },
];
const ticketMetaFor = (i) => ticketMeta[i % ticketMeta.length];
const ticketIcon = (i) => ticketMetaFor(i).icon;

const icons = {
  bowl: "M4 13h16a8 8 0 0 1-16 0Zm2-2c0-4 2-7 5-7M9 6c0-2 2-3 4-3",
  stage: "M12 3v10M8 21h8l-1.5-8h-5L8 21ZM5 6l7-3 7 3M4 13l8-4 8 4",
  kite: "M12 3 20 11 12 19 4 11ZM12 19v4M12 11l6-6M12 11 7 6",
  speech: "M4 5h16v10H9l-5 4V5Z",
  lantern: "M9 4h6M12 4v3M8 7h8l1 3a5 5 0 0 1-10 0l1-3ZM12 15v5M9 20h6",
};
const icon = (hint) => {
  const k = Object.keys(icons).find((key) => hint?.includes(key));
  return icons[k ?? "bowl"];
};

// Firecracker bursts: clicking anywhere on the navy hero spawns a
// firecracker at the click point with a random colour and burst pattern.
const crackers = ref([]);
const burstTimers = new Set();
onUnmounted(() => burstTimers.forEach(id => clearTimeout(id)));
let crackerId = 0;
const crackerColors = [
  "#F5C400", "#B4182D", "#FF7A3D", "#59C9A5", "#7EB6FF", "#FF9BC4",
];
// Distinct radial burst shapes; sparks radiate in the chosen pattern.
const burstPatterns = [
  { name: "burst", rays: 14 },
  { name: "star", rays: 10 },
  { name: "ring", rays: 18 },
  { name: "pinwheel", rays: 12 },
  { name: "chrysanthemum", rays: 22 },
];
// Fireworks come in two sizes: the classic small burst and a bigger,
// grander showpiece with double rays, a halo ring and a slow fade.
const crackerSizes = [
  { name: "small", weight: 70 },
  { name: "grand", weight: 30 },
];
function pickSize() {
  const total = crackerSizes.reduce((s, x) => s + x.weight, 0);
  let roll = Math.random() * total;
  for (const s of crackerSizes) {
    roll -= s.weight;
    if (roll <= 0) return s.name;
  }
  return "small";
}
function popCracker(e) {
  if (e.target.closest("button, a, .tickets, .postcards, .artwork-card") ||
      matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const section = e.currentTarget;
  const r = section.getBoundingClientRect();
  const color = crackerColors[Math.floor(Math.random() * crackerColors.length)];
  const size = pickSize();
  const pattern =
    burstPatterns[Math.floor(Math.random() * burstPatterns.length)];
  const rays =
    size === "grand" ? Math.round(pattern.rays * 1.8) : pattern.rays;
  const sparks = Array.from({ length: rays }, (_, i) => ({
    angle: (360 / rays) * i + Math.random() * 12,
    distance:
      size === "grand" ? 170 + Math.random() * 190 : 100 + Math.random() * 110,
    delay: Math.random() * (size === "grand" ? 0.3 : 0.18),
    size:
      (size === "grand" ? 7 : 5) +
      Math.random() * (size === "grand" ? 9 : 6),
  }));
  const id = crackerId++;
  crackers.value.push({
    id,
    x: e.clientX - r.left,
    y: e.clientY - r.top,
    color,
    pattern: pattern.name,
    size,
    sparks,
  });
  // Grand bursts linger longer before cleanup.
  const timer = setTimeout(() => {
    burstTimers.delete(timer);
    crackers.value = crackers.value.filter((c) => c.id !== id);
  }, size === "grand" ? 3000 : 2100);
  burstTimers.add(timer);
}
</script>
<template>
  <div class="festival-page" @click="popCracker">
    <div class="cracker-layer" aria-hidden="true">
      <span
        v-for="c in crackers"
        :key="c.id"
        class="cracker"
        :class="[c.pattern, c.size]"
        :style="{ left: c.x + 'px', top: c.y + 'px', '--c': c.color }"
      >
        <i
          v-for="(s, si) in c.sparks"
          :key="si"
          :style="{
            '--a': s.angle + 'deg',
            '--d': s.distance + 'px',
            '--s': s.size + 'px',
            '--delay': s.delay + 's',
          }"
        ></i>
      </span>
    </div>
  <section id="festival" class="dark">
    <div class="wrap">
      <small><i></i>{{ f.edition }} · {{ f.dates.display }}</small>
      <h1>{{ f.name }}</h1>
      <div class="split">
        <div>
          <h2 class="lead">{{ f.tagline }}</h2>
          <p>{{ f.description }}</p>
          <div class="actions">
            <button class="btn gold" @click="emit('show', f.ctas[0].label)">
              {{ f.ctas[0].label }} →
            </button>
          </div>
        </div>
        <div>
          <figure
            class="artwork-card"
            :class="{ 'night-mode': evening && nightReady }"
            :aria-label="'Illustration of ' + f.venue"
          >
            <div
              class="artwork-wrapper"
              :class="{ zoomed }"
              @click="zoomAt"
              @keydown.enter="zoomed = !zoomed"
              tabindex="0"
              role="button"
              :aria-expanded="zoomed"
              aria-label="Venue painting, click to zoom in"
            >
              <div class="artwork-stack" :style="{ '--zoom-origin': origin }">
              <svg v-if="artFailed" class="venue-artwork" viewBox="0 0 460 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <rect width="460" height="300" fill="#0d2141" />
                <circle cx="360" cy="70" r="42" fill="#F5C400" opacity="0.9" />
                <path d="M0 220 Q115 200 230 220 T460 220 V300 H0 Z" fill="#12325f" />
                <rect x="40" y="130" width="120" height="14" fill="#B4182D" />
                <rect x="52" y="144" width="8" height="52" fill="#B4182D" />
                <rect x="140" y="144" width="8" height="52" fill="#B4182D" />
                <path d="M30 130 100 92 170 130 Z" fill="#F5C400" />
                <path d="M300 190 335 150 370 190 Z" fill="#B4182D" />
                <path d="M370 190 405 150 440 190 Z" fill="#F5C400" />
                <path d="M0 90 Q115 130 230 90 T460 90" stroke="#F5C400" stroke-width="2" fill="none" />
              </svg>
              <img
                v-if="!artFailed"
                class="venue-artwork base"
                fetchpriority="high"
                width="1344"
                height="756"
                :srcset="zoomed ? undefined : '/images/riverside-fields-festival-768.webp 768w, /images/riverside-fields-festival.jpg 1344w'"
                sizes="(max-width: 760px) 89vw, 650px"
                :style="{ transformOrigin: origin }"
                src="/images/riverside-fields-festival.jpg"
                alt="Festival Rantau 2027 at Riverside Fields, London — daytime"
                @error="artFailed = true"
                aria-hidden="true"
              />
              <img
                v-if="(evening || nightReady) && !nightArtFailed && !artFailed"
                class="venue-artwork night"
                @load="nightReady = true"
                :class="{ zoomed: zoomed && evening }"
                :style="{ transformOrigin: origin }"
                src="/images/riverside-fields-festival-pasar-malam.jpg"
                alt=""
                aria-hidden="true"
                @error="nightArtFailed = true"
              />
              <img
                v-if="artFailed"
                class="venue-artwork"
                :src="'/images/riverside-fields-festival.jpg'"
                :alt="'Festival Rantau 2027 at ' + f.venue"
                @error="artFailed = true"
              />
              </div>
              <button class="zoom-hint" @click.stop="zoomed = !zoomed">
                {{ zoomed ? "Reset zoom" : "Click painting to zoom" }}
              </button>
              <div class="night-overlay" aria-hidden="true"></div>
              <div class="zone-markers" :class="{ hidden: evening || zoomed }">
                <span v-for="m in dayMarkers" :key="m.cls" class="marker-pin" :class="m.cls">{{ m.text }}</span>
              </div>
              <div class="zone-markers" :class="{ hidden: !evening || zoomed }">
                <span v-for="m in nightMarkers" :key="m.cls" class="marker-pin" :class="m.cls">{{ m.text }}</span>
              </div>
            </div>
            <div class="artwork-footer">
              <p class="venue-meta">{{ f.venue }} · {{ f.hours }} · UK time ({{ f.dates.timezone }})</p>
              <div class="mode-toggle" role="group" aria-label="Scene toggle">
                <button :class="{ active: !evening }" :aria-pressed="!evening" @click="setMode(false)">
                  <svg class="mode-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="4.2" />
                    <path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M18.7 5.3 17 7M7 17l-1.7 1.7" />
                  </svg>
                  Day
                </button>
                <button :class="{ active: evening }" :aria-pressed="evening" @click="setMode(true)">
                  <svg class="mode-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M20.2 14.5A8.3 8.3 0 0 1 9.5 3.8a8.3 8.3 0 1 0 10.7 10.7Z" />
                    <path d="M17 4l.6 1.9L19.5 6.5l-1.9.6L17 9l-.6-1.9L14.5 6.5l1.9-.6Z" />
                  </svg>
                  Pasar Malam
                </button>
              </div>
            </div>
          </figure>
        </div>
      </div>
      <div class="stats">
        <div v-for="fact in f.last_year" :key="fact.label">
          <b>{{ fact.value }}</b>{{ fact.label }}
        </div>
      </div>
      <div class="folder-row">
      <div ref="folder" class="postcards" aria-label="Festival postcards in a folder">
        <!-- Folder tabs ("pins") stick out of the pocket; click one to open that postcard -->
        <div class="folder-tabs" role="tablist" aria-label="Choose a postcard">
          <button
            v-for="(s, i) in stamps"
            :key="s.src"
            class="folder-tab"
            :class="{ open: i === pcIndex }"
            role="tab"
            :aria-selected="i === pcIndex"
            @pointerenter="preparePostcard(s.src)"
            @focus="preparePostcard(s.src)"
            @click="pcIndex = i; pcFlipped = false"
          >
            <span class="tab-pin" aria-hidden="true"></span>
            {{ s.tab }}
          </button>
        </div>
        <div class="folder-pocket">
          <article
            class="postcard"
            :class="{ flipped: pcFlipped }"
          >
            <div :key="pcIndex" class="postcard-inner">
              <div class="postcard-face postcard-front" :aria-hidden="pcFlipped">
                <img
                  v-if="loadPhoto || pcIndex !== 0"
                  decoding="async"
                  width="1344"
                  height="756"
                  :fetchpriority="pcIndex === 0 ? 'low' : 'auto'"
                  :srcset="pcIndex === 0 ? '/images/food-stalls-768.webp 768w, /images/food-stalls.jpg 1344w' : undefined"
                  sizes="(max-width: 760px) 80vw, 680px"
                  :src="stamps[pcIndex].src"
                  :alt="stamps[pcIndex].alt"
                />
                <span class="postcard-tag">{{ stamps[pcIndex].label }}</span>
                <span class="postcard-hint front-hint">Read details →</span>
              </div>
              <div class="postcard-face postcard-back" :aria-hidden="!pcFlipped">
                <h3>{{ stamps[pcIndex].label }}</h3>
                <p class="postcard-message">{{ stamps[pcIndex].back }}</p>
                <p class="postcard-meta">Riverside Fields, London · Festival Rantau 2027</p>
                <span class="postcard-hint">← Back to photo</span>
              </div>
            </div>
            <button
              type="button"
              class="flip-control"
              :aria-label="(pcFlipped ? 'Back to photo: ' : 'Read details: ') + stamps[pcIndex].tab"
              @click="pcFlipped = !pcFlipped"
            ></button>
          </article>
        </div>
      </div>
      <section class="wrap programme beside-folder">
        <div>
          <small><i></i>Programme · UK time</small>
          <h2>Plan your day</h2>
          <div class="days">
            <button
              v-for="(d, i) in f.programme"
              :key="d.day"
              :aria-pressed="day === i"
              @click="day = i"
            >
              {{ d.day }}
            </button>
          </div>
          <div class="line" v-for="item in f.programme[day].items" :key="item.time">
            <b>{{ item.time }}</b>{{ item.title }}
          </div>
        </div>
      </section>
      </div>
    </div>
  </section>
  <section class="festival-backdrop">
    <div class="wrap decor-divider" aria-hidden="true"></div>
    <div class="wrap tickets" id="tickets">
      <HistoryBatik />
    <h3>Festival tickets</h3>
    <div class="ticket-sheet">
      <button
        v-for="(t, i) in f.tickets"
        :key="t.type"
        class="lino-ticket"
        @click="emit('show', 'Festival tickets', null, t.type + ' · ' + t.price)"
        :aria-label="t.type + ' ' + t.price + ' — open demo'"
      >
        <span class="t-body">
          <span class="t-lines">
            <b>{{ ticketMetaFor(i).heading }}</b>
            <i>{{ ticketMetaFor(i).sub }}</i>
          </span>
          <span class="t-bottom">
            <svg class="t-art" viewBox="-62 -62 124 124" aria-hidden="true">
              <defs>
                <path
                  id="arc-top"
                  d="M-44 0 A44 44 0 0 1 44 0"
                  fill="none"
                />
                <path
                  id="arc-bottom"
                  d="M-40 0 A40 40 0 0 0 40 0"
                  fill="none"
                />
                <filter id="ink-grain">
                  <feTurbulence
                    type="fractalNoise"
                    baseFrequency="0.9"
                    numOctaves="2"
                    result="n"
                  />
                  <feColorMatrix
                    in="n"
                    type="matrix"
                    values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0.6 0.6 0.6 0 0"
                    result="alpha"
                  />
                  <feComposite operator="in" in="SourceGraphic" in2="alpha" />
                </filter>
              </defs>
              <!-- double ring border -->
              <g filter="url(#ink-grain)">
                <circle r="52" fill="none" stroke="#14161f" stroke-width="2.5" opacity="0.82" />
                <circle r="47" fill="none" stroke="#14161f" stroke-width="1.4" opacity="0.7" />
                <circle r="34" fill="none" stroke="#14161f" stroke-width="1.2" opacity="0.55" />
                <!-- curved ring text -->
                <text class="stamp-text">
                  <textPath href="#arc-top" startOffset="50%" text-anchor="middle">RANTAU UK</textPath>
                </text>
                <text class="stamp-text">
                  <textPath href="#arc-bottom" startOffset="50%" text-anchor="middle">{{ ticketMetaFor(i).stampArc }}</textPath>
                </text>
                <circle cx="-39" cy="0" r="2.2" fill="#14161f" opacity="0.8" />
                <circle cx="39" cy="0" r="2.2" fill="#14161f" opacity="0.8" />
                <!-- Bunga raya mark: black petals, paper-colored pistil -->
                <g class="bunga-stamp" transform="scale(0.42)">
                  <g fill="currentColor">
                    <path d="M0 0C-37-21-17-52 0-45C20-52 35-20 0 0Z" transform="rotate(0)" />
                    <path d="M0 0C-37-21-17-52 0-45C20-52 35-20 0 0Z" transform="rotate(72)" />
                    <path d="M0 0C-37-21-17-52 0-45C20-52 35-20 0 0Z" transform="rotate(144)" />
                    <path d="M0 0C-37-21-17-52 0-45C20-52 35-20 0 0Z" transform="rotate(216)" />
                    <path d="M0 0C-37-21-17-52 0-45C20-52 35-20 0 0Z" transform="rotate(288)" />
                  </g>
                  <circle r="13" fill="#f0ebdd" />
                  <path d="M0 0L21-22" stroke="#e0a800" stroke-width="6" />
                  <circle cx="21" cy="-22" r="5" fill="#e0a800" />
                </g>
                <!-- wavy cancellation lines -->
                <g class="cancel-lines" stroke="#B4182D" stroke-width="2" fill="none" opacity="0.6">
                  <path d="M-62-14 q8 3 16 0 t16 0 t16 0 t16 0 t16 0 t16 0" />
                  <path d="M-62 0 q8-3 16 0 t16 0 t16 0 t16 0 t16 0 t16 0" />
                  <path d="M-62 14 q8 3 16 0 t16 0 t16 0 t16 0 t16 0 t16 0" />
                </g>
              </g>
            </svg>
            <span class="t-boxes">
              <span>{{ ticketMetaFor(i).venueBox }}</span>
              <span>{{ ticketMetaFor(i).entryBox }}</span>
            </span>
          </span>
        </span>
        <span class="t-header">
          <svg class="t-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <path :d="ticketIcon(i)" />
          </svg>
          FESTIVAL RANTAU 2027
        </span>
        <span class="t-stub">
          <b class="t-stub-name">{{ ticketMetaFor(i).stubName }}</b>
          <b class="t-stub-price">{{ t.price }}</b>
          <span class="t-barcode" aria-hidden="true"></span>
        </span>
      </button>
    </div>
    <div class="actions ticket-ctas">
      <button
        class="btn gold"
        v-for="cta in f.ctas.slice(1)"
        :key="cta.href"
        @click="emit('show', cta.label)"
      >
        {{ cta.label }} →
      </button>
    </div>
  </div>
  <div class="wrap decor-divider" aria-hidden="true"></div>
  </section>
  </div>
</template>

<style scoped>
/* Both faces share a grid cell. */
.folder-row {
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
}
.folder-tabs {
  /* Leave the same shoulder above both rounded pocket corners. */
  padding-inline: clamp(10px, 2%, 16px);
  align-items: stretch;
}
.folder-tab {
  flex: 1;
  justify-content: center;
  min-height: 44px;
  padding-inline: 6px;
  line-height: 1.25;
}
.folder-tab.open {
  background: #ffc753;
  color: #102e47;
}
.folder-tab.open .tab-pin {
  background: #a33222;
}
.folder-pocket {
  border-radius: 10px;
  padding: 10px;
}
.postcard {
  position: relative;
  background: transparent;
  border: 0;
  padding: 0;
  box-shadow: none;
}
.postcard-inner {
  display: grid;
  aspect-ratio: auto;
  transition-duration: 320ms;
}
.postcard-face {
  grid-area: 1 / 1;
  position: relative;
  min-width: 0;
  box-shadow: 0 2px 6px #102e4726;
}
.postcard-front img {
  position: absolute;
  inset: 0;
  object-fit: cover;
}
.postcard-front {
  min-height: 100%;
  aspect-ratio: 16 / 9;
  width: 100%;
}
.postcard-back {
  background: #fffaed;
  color: #102e47;
  padding: clamp(16px, 2vw, 24px);
  gap: 12px;
  overflow: visible;
  overflow-wrap: anywhere;
}
.postcard-back h3 {
  margin: 0;
  color: #92351f;
  font-size: 1.35rem;
  text-wrap: balance;
}
.postcard-back .postcard-message {
  margin: 0;
  font: 1rem/1.55 Arial, sans-serif;
}
.postcard-back .postcard-meta {
  font-size: 0.8125rem !important;
  color: #525760;
}
.postcard-hint {
  font: bold 0.8125rem/1.4 Arial, sans-serif;
  background: #102e47;
}
.postcard-back .postcard-hint {
  background: transparent;
  color: #87331e;
  width: 100%;
  padding-inline: 0;
}
.flip-control {
  position: absolute;
  inset: 0;
  width: 100%;
  border-radius: 8px;
  cursor: pointer;
  background: transparent;
  border: 0;
}
.flip-control:focus-visible, .folder-tab:focus-visible {
  outline: 3px solid #116965;
  outline-offset: -4px;
}
@media (max-width: 960px) {
  .folder-row {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
  }
  .folder-row .postcards, .folder-row .beside-folder {
    width: 100%;
    max-width: 640px;
    margin-inline: auto;
    padding: 0;
  }
}
@media (min-width: 961px) and (max-width: 1140px) {
  .folder-tabs {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    padding: 0;
    gap: 5px;
    margin-bottom: 5px;
  }
  .folder-tab, .folder-tab.open {
    top: auto;
    margin: 0;
    border-radius: 8px;
    padding: 8px 4px;
    font-size: clamp(0.875rem, 3.8vw, 1rem);
    letter-spacing: 0;
  }
  .folder-pocket {
    border-radius: 10px;
    padding: 7px;
  }
  .postcard-front {
    display: flex;
    flex-direction: column;
    aspect-ratio: auto;
    background: #fffaed;
  }
  .postcard-front img {
    position: static;
    height: auto;
    aspect-ratio: 16 / 9;
  }
  .postcard-tag, .front-hint {
    position: static;
    background: transparent;
    border-radius: 0;
    padding: 0 16px 14px;
    color: #87331e;
  }
  .postcard-tag {
    margin-block: auto;
    padding-block: 14px 6px;
    color: #102e47;
    font-size: 1.15rem;
    letter-spacing: 0;
  }
}
@media (max-width: 960px) {
  .folder-row .postcards {
    max-width: 720px;
  }
  .folder-tabs {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: clamp(3px, 1vw, 8px);
  }
  .folder-tab, .folder-tab.open {
    margin: 0;
    padding: 7px 2px;
    background: linear-gradient(#fffdf6, #dbd2bf);
    letter-spacing: 0;
    text-wrap: balance;
    font-size: clamp(0.8125rem, 2vw, 0.9375rem);
  }
  .folder-tab.open {
    background: #f6ebdf;
    box-shadow: inset 0 3px #dfa12c;
  }
  .folder-pocket {
    padding: clamp(8px, 3vw, 26px);
    border-radius: 8px;
  }
  .postcard {
    padding: clamp(9px, 3vw, 26px);
    background: white;
    border: 1px solid #102e4726;
    border-radius: clamp(12px, 3vw, 22px);
  }
  .postcard-face {
    box-shadow: 0 5px 16px #37291938;
  }
  .postcard-front {
    min-height: 0;
    align-self: start;
    border: clamp(4px, 1vw, 8px) solid #f7efdc;
    aspect-ratio: 16 / 9;
  }
  .postcard-front img {
    object-fit: contain;
    background: #f7efdc;
  }
  .postcard-tag, .front-hint {
    max-width: calc(100% - 16px);
    padding: 4px 8px;
    background: #091a30e6;
    font-size: clamp(0.75rem, 1.9vw, 0.875rem);
    letter-spacing: 0;
  }
  .postcard-tag {
    bottom: 8px;
    left: 8px;
  }
  .front-hint {
    top: 8px;
    right: 8px;
  }
  /* The photograph keeps its landscape ratio. Only the open back needs
     to contribute its full text height to the grid. */
  .postcard:not(.flipped) .postcard-back {
    position: absolute;
    overflow: hidden;
  }
  .postcard-back {
    padding: clamp(12px, 4vw, 24px);
  }
}
@media (max-width: 600px) {
  .folder-tab, .folder-tab.open {
    flex-direction: column;
    gap: 4px;
    padding-block: 9px 6px;
    overflow-wrap: anywhere;
  }
  .tab-pin {
    width: 7px;
    height: 7px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .postcard-inner { transition: none; }
}

.festival-page {
  position: relative;
}

.festival-page > .cracker-layer {
  z-index: 4;
}

#festival {
  position: relative;
  overflow: clip;
  margin-top: -120px;
  padding-top: calc(120px + 64px);
  background: #0d1d31;
}

@media (max-width: 510px) {
  .festival-page {
  position: relative;
}

.festival-page > .cracker-layer {
  z-index: 4;
}

#festival {
    margin-top: -105px;
    padding-top: calc(105px + 48px);
  }
}

#festival::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image: url("/images/festival-batik-dark.webp");
  background-repeat: repeat;
  background-size: 420px auto;
  opacity: 0.09;
  pointer-events: none;
  z-index: 0;
}

#festival > * {
  position: relative;
  z-index: 1;
}

#festival .line b {
  color: var(--gold);
}

.festival-backdrop {
  position: relative;
  overflow: clip;
  padding: 12px 0 36px;
  background: #0d1d31;
}

.festival-backdrop::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image: url("/images/festival-batik-dark.webp");
  background-repeat: repeat;
  background-size: 420px auto;
  opacity: 0.09;
  pointer-events: none;
  z-index: 0;
}

.festival-backdrop > * {
  position: relative;
  z-index: 1;
}

.tickets {
  position: relative;
  overflow: clip;
  background:
    radial-gradient(60% 34% at 50% 0%, #fbf3dd, transparent 70%),
    linear-gradient(180deg, #f8f0da, #f4ecd6 55%, #efe4c9 100%);
  border: 1px solid rgba(16, 46, 71, 0.14);
  border-radius: 26px;
  padding: clamp(28px, 4vw, 48px);
  margin-bottom: 72px;
  box-shadow: 0 18px 44px rgba(16, 46, 71, 0.18);
}

.tickets > :not(.corak) {
  position: relative;
  z-index: 1;
}

.tickets h3 {
  font-family: Georgia, serif;
  font-size: clamp(28px, 3.2vw, 38px);
  color: var(--ink);
  margin: 0 0 24px;
  text-align: center;
}

.ticket-sheet {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}

.lino-ticket {
  position: relative;
  display: grid;
  grid-template-columns: 38px 1fr 122px;
  align-items: stretch;
  width: 100%;
  padding: 0;
  background: #fdf6e6;
  border: 1.5px solid #142840;
  border-radius: 16px;
  overflow: hidden;
  text-align: left;
  color: var(--ink);
  cursor: pointer;
  box-shadow: 0 8px 20px rgba(16, 46, 71, 0.08);
  transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
}

.lino-ticket:hover {
  transform: translateY(-3px);
  box-shadow: 0 14px 28px rgba(16, 46, 71, 0.14);
  border-color: var(--red);
  color: var(--ink);
}

.lino-ticket:focus-visible {
  outline: 3px solid var(--red);
  outline-offset: 3px;
}

/* Left vertical header strip */
.t-header {
  grid-column: 1;
  grid-row: 1;
  background: var(--ink);
  color: #fff8e8;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 4px;
  font: 700 9px / 1 Arial, sans-serif;
  letter-spacing: 1.8px;
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  white-space: nowrap;
}

.lino-ticket:nth-child(2n) .t-header {
  background: #8e1e24;
}

.t-icon {
  width: 15px;
  height: 15px;
  color: var(--gold);
  flex-shrink: 0;
  transform: rotate(90deg);
}

/* Main ticket body */
.t-body {
  grid-column: 2;
  grid-row: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 14px;
  padding: 16px 18px;
  min-width: 0;
}

.t-lines {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.t-lines b {
  font: 800 15px / 1.2 Arial, sans-serif;
  letter-spacing: 0.8px;
  color: var(--ink);
  margin: 0;
}

.t-lines i {
  width: auto;
  height: auto;
  background: none;
  white-space: nowrap;
  font: 600 11px / 1.3 Arial, sans-serif;
  font-style: normal;
  letter-spacing: 1.1px;
  color: var(--red);
}

.t-bottom {
  display: flex;
  align-items: center;
  gap: 14px;
}

.t-art {
  width: 84px;
  height: 84px;
  flex-shrink: 0;
  color: #14161f;
}

.stamp-text {
  font: 700 7.2px / 1 Arial, sans-serif;
  letter-spacing: 1.2px;
  fill: #14161f;
}

.t-boxes {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  flex: 1;
}

.t-boxes span {
  display: block;
  padding: 5px 8px;
  border: 1px solid rgba(16, 46, 71, 0.28);
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.65);
  font: 700 10px / 1.2 Arial, sans-serif;
  letter-spacing: 0.8px;
  color: var(--ink);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Right tear-off stub */
.t-stub {
  grid-column: 3;
  grid-row: 1;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 16px 12px;
  background: #f5e6c4;
  border-left: 2px dashed rgba(16, 46, 71, 0.35);
  text-align: center;
}

.t-stub::before,
.t-stub::after {
  content: "";
  position: absolute;
  left: -8px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #fdf6e6;
  border: 1.5px solid rgba(16, 46, 71, 0.25);
}

.t-stub::before {
  top: -8px;
}

.t-stub::after {
  bottom: -8px;
}

.t-stub-name {
  font: 700 12px / 1.2 Georgia, serif;
  color: var(--ink);
  margin: 0;
}

.t-stub-price {
  font: 800 clamp(22px, 2.2vw, 28px) / 1 Georgia, serif;
  color: var(--red);
  margin: 2px 0 4px;
}

.t-barcode {
  display: block;
  width: 74px;
  height: 18px;
  background: repeating-linear-gradient(
    90deg,
    #102e47 0 2px,
    transparent 2px 4px,
    #102e47 4px 7px,
    transparent 7px 9px,
    #102e47 9px 10px,
    transparent 10px 13px
  );
  opacity: 0.78;
}

.ticket-ctas {
  margin-top: 28px;
}

.tickets .ticket-ctas .btn.gold {
  width: auto;
  justify-content: center;
}

@media (max-width: 960px) {
  .ticket-sheet {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .lino-ticket {
    grid-template-columns: 1fr;
  }

  .t-header {
    grid-column: 1;
    grid-row: 1;
    writing-mode: horizontal-tb;
    transform: none;
    flex-direction: row;
    padding: 9px 14px;
  }

  .t-icon {
    transform: none;
  }

  .t-body {
    grid-column: 1;
    grid-row: 2;
  }

  .t-stub {
    grid-column: 1;
    grid-row: 3;
    flex-direction: row;
    justify-content: space-between;
    border-left: none;
    border-top: 2px dashed rgba(16, 46, 71, 0.35);
    padding: 12px 18px;
  }

  .t-stub::before,
  .t-stub::after {
    top: -8px;
    bottom: auto;
  }

  .t-stub::before {
    left: -8px;
  }

  .t-stub::after {
    left: auto;
    right: -8px;
  }
}
</style>
