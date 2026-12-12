<script setup>
import { ref, watch, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
const designs = {
  home: [
    "Departure",
    "M3 29L37 4L28 37L19 26L3 29M19 26L37 4L14 21L3 29M19 26L16 35L24 30",
  ],
  about: [
    "Community",
    "M3 19L13 8L23 19M6 17V33H20V17M18 15L26 7L37 18M25 33H34V16M11 33V24H15V33",
  ],
  history: [
    "Heritage",
    "M3 7Q14 5 20 11Q26 5 37 7V32Q26 30 20 36Q14 30 3 32ZM20 11V36M8 14L15 16M8 20L15 22M25 16L32 14M25 22L32 20",
  ],
  mission: [
    "Purpose",
    "M20 2L24 16L38 20L24 24L20 38L16 24L2 20L16 16ZM7 8L13 13M27 27L33 33M7 32L13 26M27 13L33 7",
  ],
  committee: [
    "People",
    "M14 10a6 6 0 1 0 12 0a6 6 0 1 0-12 0M9 35Q20 7 31 35ZM10 21Q0 19 6 12M30 21Q40 19 34 12M3 32L8 26M37 32L32 26",
  ],
  festival: [
    "Celebration",
    "M10 7H30V11Q44 20 30 29V33H10V29Q-4 20 10 11ZM10 11H30M10 29H30M20 2V7M20 33V39M15 11Q7 20 15 29M25 11Q33 20 25 29",
  ],
  join: ["Belonging", "M20 35C-16 12 14-4 20 14C26-4 56 12 20 35Z"],
};
const route = useRoute(),
  routes = useRouter().options.routes;
const book = ref(),
  confirming = ref(false),
  fresh = ref(""),
  key = "rantau-stamps";
const visited = ref([]);
try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (Array.isArray(saved))
    visited.value = routes
      .map((r) => r.name)
      .filter((id) => saved.includes(id));
} catch {}
const count = computed(() => visited.value.length);
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(visited.value));
  } catch {}
}
function collect(id) {
  if (!designs[id] || visited.value.includes(id)) return;
  visited.value.push(id);
  fresh.value = id;
  save();
}
watch(() => route.name, collect, { immediate: true });
function reset() {
  visited.value = [];
  fresh.value = "";
  confirming.value = false;
  save();
}
function close() {
  book.value.close();
  confirming.value = false;
  fresh.value = "";
}
function visit(id) {
  close();
  if (id === route.name) collect(id);
}
</script>
<template>
  <button
    class="journal"
    aria-haspopup="dialog"
    title="Journey Passport"
    @click="book.showModal()"
  >
    <svg
      width="21"
      height="24"
      viewBox="0 0 24 28"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      aria-hidden="true"
    >
      <rect x="3" y="2" width="19" height="24" rx="3" />
      <path d="M7 2V26M10 20H19" />
      <circle cx="14.5" cy="12" r="4" />
      <path d="M11 12H18M14 8Q11 12 14 16Q17 12 14 8" />
    </svg>
    <span>Journey Passport </span><b :key="count">{{ count }}/7</b
    ><span class="sr-only"> stamps collected</span>
  </button>
  <dialog
    ref="book"
    aria-labelledby="passport-title"
    @cancel="close"
    @click.self="close"
  >
    <div class="paper">
      <svg
        class="vine"
        viewBox="0 0 140 90"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
      >
        <path
          d="M-4 86Q31 47 4 6Q92 50 137-3M14 55Q35 47 43 24Q20 26 14 55M57 22Q93 48 112 10Q80 6 57 22"
        />
        <g transform="translate(23 17)">
          <path
            v-for="n in 5"
            :key="n"
            :transform="'rotate(' + 72 * n + ')'"
            d="M0 0C-23-20-12-33 0-29C16-35 21-18 0 0ZM0 0L2-19"
          />
        </g>
      </svg>
      <button aria-label="Close passport" class="exit" @click="close">×</button>
      <small>Rantau UK · Travel journal</small>
      <h2 id="passport-title">Journey Passport</h2>
      <p aria-live="polite" :class="{ complete: count === 7 }">
        {{ count }}/7 stamps collected.
        {{
          count === 7
            ? "Your journey is complete!"
            : "Visit a page to collect its stamp."
        }}
      </p>
      <div class="album">
        <RouterLink
          v-for="({ name, path, meta }, i) in routes"
          :key="name"
          :to="path"
          :class="{ ink: visited.includes(name), press: fresh === name }"
          :aria-label="
            designs[name][0] +
            ' ' +
            meta.title +
            ' stamp, ' +
            (visited.includes(name) ? 'collected' : 'uncollected')
          "
          @click="visit(name)"
        >
          <svg
            viewBox="0 0 110 100"
            aria-hidden="true"
            :style="{ rotate: (i % 2 ? 6 : -6) + 'deg' }"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <circle cx="55" cy="49" r="46" stroke-dasharray="13 1 2 1" />
            <circle cx="55" cy="49" r="41" stroke-width="1" />
            <path
              :d="designs[name][1]"
              transform="translate(35 24)"
              stroke-linejoin="round"
            />
            <text
              x="55"
              y="74"
              text-anchor="middle"
              font-family="Georgia"
              font-size="11"
              font-weight="bold"
              fill="currentColor"
              stroke="none"
            >
              {{ designs[name][0] }}
            </text>
          </svg>
          {{ meta.title }}</RouterLink
        >
      </div>
      <div class="reset" v-if="confirming">
        Clear all stamps? <button @click="reset">Clear</button
        ><button @click="confirming = false">Cancel</button>
      </div>
      <button v-else :disabled="!count" @click="confirming = true">
        Reset collection
      </button>
    </div>
  </dialog>
</template>
<style scoped>
.journal {
  display: flex;
  align-items: center;
  gap: 8px;
  border-radius: 30px;
  padding: 10px 14px;
  position: fixed;
  right: 18px;
  bottom: 18px;
  z-index: 12;
  background: var(--ink);
  color: var(--paper);
  box-shadow: 0 3px 16px #101a3340;
  border: 1px solid var(--paper);
  font-size: 14px;
}
.journal b {
  color: var(--ink);
  background: var(--paper);
  border-radius: 20px;
  padding: 1px 7px;
}
.journal:hover {
  transform: translateY(-3px);
}
dialog {
  width: min(94vw, 690px);
  max-height: 90dvh;
  padding: 0;
  border: 5px solid #205456;
  background: var(--paper);
}
.paper {
  padding: clamp(18px, 4vw, 36px);
  background:
    linear-gradient(
      90deg,
      transparent 47%,
      #96784e18 49.9%,
      #fff2 50%,
      transparent 53%
    ),
    url(/paper.svg), var(--paper);
  text-align: center;
}
.vine {
  position: absolute;
  top: 0;
  left: 0;
  width: 18%;
  color: var(--red);
  opacity: 0.55;
  pointer-events: none;
}
.exit {
  position: absolute;
  right: 8px;
  top: 4px;
  font-size: 26px;
}
small {
  justify-content: center;
}
h2 {
  margin-bottom: 4px;
}
p {
  margin: 6px 0;
}
.album {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px 6px;
  margin: 20px 0;
}
.album a {
  font-size: 14px;
  font-weight: bold;
  display: grid;
  justify-items: center;
}
.album svg {
  width: min(100%, 110px);
  opacity: 0.62;
  stroke-dasharray: 3 2;
}
.ink svg {
  opacity: 1;
  stroke-dasharray: none;
  color: var(--red);
}
.ink:nth-child(even) svg {
  color: #136055;
}
[data-theme="dark"] .ink:nth-child(even) svg {
  color: #8adcca;
}
.paper button {
  min-height: 44px;
  min-width: 44px;
  text-decoration: underline;
  margin: 0 6px;
}
.exit {
  text-decoration: none !important;
}
.album a:hover {
  text-decoration: underline;
}
@media (max-width: 620px) {
  .journal span {
    position: absolute;
    clip-path: inset(50%);
    width: 1px;
    height: 1px;
    overflow: hidden;
  }
  .journal {
    bottom: 10px;
    right: 12px;
    padding: 8px;
    min-height: 44px;
  }
  .album {
    grid-template-columns: repeat(2, 1fr);
  }
  .album svg {
    width: 86px;
  }
  .paper {
    padding-top: 42px;
  }
}
@media (prefers-reduced-motion: no-preference) {
  .press svg,
  .complete,
  .journal b {
    animation: ink 0.48s backwards;
  }
  .album svg {
    transition: transform 0.22s;
  }
  .album a:hover svg {
    transform: scale(1.06);
  }
  @keyframes ink {
    0% {
      opacity: 0;
      transform: scale(1.35);
    }
    65% {
      transform: scale(0.93);
      opacity: 0.75;
    }
  }
}
</style>
