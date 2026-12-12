<script setup>
import { ref } from "vue";
import data from "../../contents.json";
import BatikEdges from "../BatikEdges.vue";
import Postage from "../Postage.vue";

const a = data.about;
const [opening, closing] = a.tagline.split(", ");
const current = ref(0);
const titles = [
  a.full_name,
  a.full_name_malay,
  a.name,
  "Key facts",
  "Regional chapters",
];
const direction = ref(0);
function change(step) {
  direction.value = step;
  current.value = (current.value + step + titles.length) % titles.length;
}
let start;
function cancelSwipe() {
  start = null;
}
function begin(e) {
  start = e.touches.length === 1 ? e.touches[0] : null;
}
function finish(e) {
  if (!start) return;
  const dx = e.changedTouches[0].clientX - start.clientX;
  const dy = e.changedTouches[0].clientY - start.clientY;
  start = null;
  if (Math.abs(dx) > 55 && Math.abs(dx) > 2 * Math.abs(dy))
    change(dx < 0 ? 1 : -1);
}
</script>
<template>
  <div id="about" class="desk">
    <BatikEdges />
    <div
      class="stack"
      role="region"
      aria-label="About Rantau UK postcards"
      @keydown.left.prevent="change(-1)"
      @keydown.right.prevent="change(1)"
    >
      <div class="envelope" aria-hidden="true"></div>
      <div
        class="card"
        :class="{ forward: direction === 1, backward: direction === -1 }"
        @touchstart.passive="begin"
        @touchend.passive="finish"
        @touchcancel="cancelSwipe"
      >
        <div class="message" aria-live="polite" aria-atomic="true">
          <div
            v-for="(title, index) in titles"
            :key="title"
            class="slide"
            :inert="index !== current"
            :aria-hidden="index !== current"
          >
            <small v-if="index === 0">{{ a.full_name }}</small>
            <h1 v-if="index === 0">
              {{ opening }},<br /><em>{{ closing }}</em>
            </h1>
            <h1 v-else class="sub">{{ title }}</h1>
            <template v-if="index === 0">
              <p>{{ a.summary }}</p>
              <div class="links">
                <RouterLink class="btn red" to="/festival/"
                  >{{ a.hero_cta_primary.label }}
                  <span aria-hidden="true">→</span></RouterLink
                >
                <RouterLink class="link" to="/join/">{{
                  a.hero_cta_secondary.label
                }}</RouterLink>
              </div>
            </template>
            <p v-else-if="index === 1">{{ a.name_meaning }}</p>
            <template v-else-if="index === 2"
              ><p>{{ a.description }}</p>
              <strong>{{ a.founded }} · {{ a.based_in }}</strong></template
            >
            <dl v-else-if="index === 3">
              <div v-for="fact in a.key_facts" :key="fact.label">
                <dt>{{ fact.label }}</dt>
                <dd>{{ fact.value }}</dd>
              </div>
            </dl>
            <ul v-else>
              <li v-for="chapter in a.chapters" :key="chapter">
                {{ chapter }}
              </li>
            </ul>
          </div>
        </div>
        <Postage :page="current" class="print" />
        <div class="pager">
          <button aria-label="Previous postcard" @click="change(-1)">←</button>
          <output>0{{ current + 1 }} <span>/ 05</span></output>
          <button aria-label="Next postcard" @click="change(1)">→</button>
        </div>
      </div>
    </div>
  </div>
</template>
<style scoped>
.desk {
  position: relative;
  isolation: isolate;
  display: grid;
  place-items: center;
  min-height: 100svh;
  margin-top: -120px;
  padding: clamp(198px, 25vh, 260px) 0 9vh;
  background: radial-gradient(ellipse, #fbebcc 15%, #ebdeb5 62%, #9fcca9);
  color: #153d35;
}
.desk:after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: url(/paper.svg);
  opacity: 0.85;
}
.stack {
  position: relative;
  width: min(79%, 1140px);
}
.envelope {
  position: absolute;
  inset: -18% 1% -6%;
  z-index: -3;
  filter: drop-shadow(0 9px 10px #49291535);
}
.envelope:before,
.envelope:after {
  content: "";
  position: absolute;
  inset: 0;
  clip-path: polygon(0 25%, 49% 0, 51% 0, 100% 25%, 100% 100%, 0 100%);
  background: url(/paper.svg), #ba864f;
}
.envelope:after {
  inset: 9px 10px 0;
  background: linear-gradient(150deg, #f4cf92, #d3a365 48%, #b8814a);
}
.stack:before,
.stack:after {
  content: "";
  position: absolute;
  inset: 0;
  background: url(/paper.svg), #f2e1ba;
  border-radius: 5px;
  box-shadow: 0 4px 10px #44230a36;
  transform: rotate(2.6deg);
  z-index: -2;
}
.stack:after {
  background-color: #ffefd1;
  transform: rotate(-2deg);
  z-index: -1;
}
.card {
  display: grid;
  grid-template-columns: 56% 44%;
  grid-template-rows: 1fr auto;
  align-items: center;
  position: relative;
  padding: clamp(36px, 4.4vw, 68px) 5.6% 22px;
  min-height: clamp(485px, 41vw, 610px);
  border-radius: 5px;
  background: url(/paper.svg), #fffaea;
  box-shadow: 0 5px 20px #4b291533;
  outline: 1px solid #ad82564a;
  outline-offset: -12px;
}
.message {
  padding-right: 6%;
  display: grid;
  align-items: center;
}
.slide {
  grid-area: 1/1;
}
.slide[inert] {
  visibility: hidden;
}
small {
  font-size: clamp(10px, 1vw, 13px);
  letter-spacing: 0.16em;
  color: #126357;
}
h1 {
  font: normal clamp(40px, 5.28vw, 76px)/1.01 Georgia;
  letter-spacing: -0.05em;
  margin: 21px 0;
}
em {
  color: #ae3724;
}
h1.sub {
  font-size: clamp(32px, 3.6vw, 50px);
  margin-top: 0;
}
p {
  font-size: clamp(16px, 1.25vw, 19px);
  line-height: 1.62;
}
.links,
.pager {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
  margin-top: 24px;
}
.links a {
  font-size: 14px;
}
.links .btn {
  background: #ae3724;
  padding: 13px 16px;
}
.pager {
  grid-column: 1/-1;
  justify-content: center;
  margin-top: 20px;
  gap: 21px;
}
.pager button {
  width: 44px;
  height: 44px;
  border-radius: 100%;
  border: 1px solid #164c4270;
  font-size: 23px;
  line-height: 1;
}
.pager button:hover,
.pager button:focus-visible {
  background: #144d40;
  color: white;
}
output {
  font: bold 16px Georgia;
  letter-spacing: 2px;
}
output span {
  color: #78674b;
}
dl div,
li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 0;
  border-bottom: 1px solid #92694a44;
}
dd {
  font: 26px Georgia;
  color: #ac3326;
}
@media (max-width: 800px) {
  .desk {
    padding: 172px 0 80px;
  }
  .stack {
    width: 87%;
  }
  .envelope {
    top: -8%;
  }
  .card {
    grid-template-columns: 100%;
    padding: 34px 7% 20px;
  }
  .message {
    padding: 0;
  }
  .print {
    width: clamp(130px, 36vw, 205px);
    margin: 15px auto 9px;
  }
  h1 {
    font-size: clamp(34px, 9vw, 57px);
  }
  .links {
    margin-top: 16px;
  }
  .links a {
    font-size: 14px;
  }
  .pager {
    margin-top: 15px;
  }
}
@media (max-width: 510px) {
  .desk {
    margin-top: -105px;
    padding-top: 152px;
  }
  .card {
    outline-offset: -7px;
  }
  small {
    letter-spacing: 0.08em;
  }
  p {
    font-size: 15px;
  }
  .links {
    gap: 12px;
  }
  .links .btn {
    padding: 11px 14px;
  }
  .links a {
    font-size: 13px;
  }
}
@media (prefers-reduced-motion: no-preference) {
  .forward {
    --offset: 16px;
  }
  .backward {
    --offset: -16px;
  }
  :is(.forward, .backward) .slide:not([inert]) {
    animation: reveal 0.26s ease-out;
  }
  :is(.forward, .backward) .print :deep(svg:first-child) {
    animation: place 0.32s ease-out;
  }
  .pager button {
    transition:
      transform 0.18s,
      background-color 0.18s,
      color 0.18s;
  }
  .pager button:active {
    transform: scale(0.92);
  }
  @keyframes reveal {
    from {
      opacity: 0.25;
      transform: translateX(var(--offset));
    }
  }
  @keyframes place {
    from {
      opacity: 0.4;
      transform: translateY(-8px) rotate(-4deg) scale(1.04);
    }
  }
}
</style>
