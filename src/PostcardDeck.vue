<script setup>
import { defineAsyncComponent, h, ref, onMounted, onUnmounted } from "vue";
// Keep the space reserved if the visitor opens the letter on a slow connection.
const PostcardScene = defineAsyncComponent({
  loader: () => import("./PostcardScene.vue"),
  delay: 0,
  loadingComponent: () => h("div", { class: "placeholder", "aria-hidden": "true" }),
});
import PostcardStamp from "./PostcardStamp.vue";
import data from "../contents.json";
defineProps({ opened: Boolean });
const a = data.about;
const titles = [a.full_name_malay, a.name, "Key facts", "Regional chapters"];
// Keep the copy in contents.json and add emphasis only to matching phrases.
const highlights = /('merantau'|'Anak rantau'|six students|Aberdeen to Plymouth|biggest Malaysian festival in Europe|run by volunteers)/;
const paragraphs = [a.name_meaning, a.description].map((text) =>
  text.split(/(?<=\.)\s+/).map((sentence) => sentence.split(highlights)),
);
const page = ref(0);
const papers = ref();
const card = ref();
const entered = ref(false);
const visible = ref(false);
let observer;
let slide;
let start;
onMounted(() => {
  observer = new IntersectionObserver(
    ([entry]) => {
      visible.value = entry.isIntersecting;
      if (visible.value) entered.value = true;
    },
    { threshold: 0.12 },
  );
  observer.observe(papers.value);
});
onUnmounted(() => {
  observer.disconnect();
  slide?.cancel();
});

function beginSwipe(event) {
  start = event.touches.length === 1 ? event.touches[0] : null;
}
function cancelSwipe() {
  start = null;
}
function endSwipe(event) {
  if (!start) return;
  const dx = event.changedTouches[0].clientX - start.clientX;
  const dy = event.changedTouches[0].clientY - start.clientY;
  cancelSwipe();
  if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.6)
    turn(dx < 0 ? 1 : -1);
}

function turn(step) {
  slide?.cancel();
  if (matchMedia("(prefers-reduced-motion: no-preference)").matches) {
    slide = card.value.animate(
      [
        {
          transform: `translate(${step * 4}%, 9px) rotate(${step * 1.8}deg)`,
          opacity: 0.65,
        },
        { transform: "translate(0,0) rotate(0)", opacity: 1 },
      ],
      { duration: 340, easing: "cubic-bezier(.19,.76,.23,1)" },
    );
  }
  page.value = (page.value + step + titles.length) % titles.length;
  // On short screens the controls can sit a full screen below the artwork.
  const top = papers.value.getBoundingClientRect().top;
  const inset =
    parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) ||
    0;
  if (top < inset - 8) papers.value.scrollIntoView({ block: "start" });
}
</script>
<template>
  <div
    class="deck"
    tabindex="-1"
    role="region"
    aria-label="About Rantau UK postcards"
    aria-roledescription="carousel"
    @keydown.left.prevent="turn(-1)"
    @keydown.right.prevent="turn(1)"
  >
    <div
      ref="papers"
      class="papers"
      :class="{ entered, paused: !visible }"
      @touchstart.passive="beginSwipe"
      @touchend.passive="endSwipe"
      @touchcancel="cancelSwipe"
    >
      <div class="postcard" ref="card">
        <PostcardScene v-if="opened" :page="page" :visible="visible" class="art" />
        <div v-else class="art placeholder" aria-hidden="true"></div>
        <div class="writing">
          <div :key="page" class="postal" aria-hidden="true">
            <svg
              viewBox="0 0 160 80"
              fill="none"
              stroke="#623624"
              stroke-width="1.4"
            >
              <g transform="rotate(-12 62 40)">
                <circle cx="62" cy="40" r="35" />
                <circle cx="62" cy="40" r="30" />
                <text
                  x="62"
                  y="36"
                  text-anchor="middle"
                  font-size="9"
                  font-family="Georgia"
                  fill="#623624"
                  stroke="none"
                >
                  {{ a.name.toUpperCase() }}
                </text>
                <text
                  x="62"
                  y="53"
                  text-anchor="middle"
                  font-size="17"
                  font-family="Georgia"
                  fill="#623624"
                  stroke="none"
                >
                  {{ a.founded }}
                </text>
              </g>
              <path
                v-for="n in 4"
                :key="n"
                :d="'M89 ' + (14 + n * 10) + ' q12 -7 24 0t24 0t24 0'"
              />
            </svg>
            <span><PostcardStamp v-if="opened" :page="page" /></span>
          </div>
          <div class="messages">
            <div
              v-for="(title, i) in titles"
              :key="title"
              class="copy"
              :inert="page !== i"
              :aria-hidden="page !== i"
            >
              <h2>{{ title }}</h2>
              <template v-if="i < 2">
                <p v-for="(parts, n) in paragraphs[i]" :key="n">
                  <template v-for="(part, k) in parts" :key="k">
                    <strong v-if="k % 2">{{ part }}</strong>
                    <template v-else>{{ part }}</template>
                  </template>
                </p>
                <div v-if="i === 1" class="origin">
                  <strong>{{ a.founded }}</strong> · {{ a.based_in }}
                </div>
              </template>
              <dl v-else-if="i === 2">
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
        </div>
      </div>
    </div>
    <div class="pager">
      <button aria-label="Previous postcard" @click="turn(-1)">
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">
          <path d="M21 12H3m7-7-7 7 7 7" />
        </svg>
      </button>
      <output aria-atomic="true">
        {{ titles[page] }} — {{ page + 1 }} of {{ titles.length }}
      </output>
      <button aria-label="Next postcard" @click="turn(1)">
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">
          <path d="M3 12h18m-7-7 7 7-7 7" />
        </svg>
      </button>
    </div>
  </div>
</template>
<style scoped>
.deck {
  position: relative;
  color: #183b38;
  font: 16px/1.65 Arial, sans-serif;
  min-width: 0;
}
.deck:focus-visible {
  outline: 3px solid #123149;
  outline-offset: 6px;
  border-radius: 6px;
}
/* Reserve the illustration's exact content box while the letter is sealed. */
.placeholder {
  box-sizing: border-box;
  justify-self: center;
}
.placeholder::before {
  content: "";
  display: block;
  aspect-ratio: 400 / 410;
}
.papers {
  position: relative;
  isolation: isolate;
}
.papers:before,
.papers:after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 5px;
  background: url(/paper.svg), #f6e2bc;
  box-shadow: 0 5px 12px #58371c30;
  transform: rotate(-1.7deg);
  z-index: -1;
}
.papers:after {
  transform: rotate(1.4deg);
  background-color: #fff1ce;
}
.postcard {
  display: grid;
  grid-template-columns: 42% 58%;
  align-items: center;
  border: clamp(7px, 1vw, 12px) solid transparent;
  background:
    url(/paper.svg) padding-box,
    linear-gradient(110deg, #fff4d9, #fffbed) padding-box,
    repeating-linear-gradient(
        120deg,
        #ae3f2d 0 14px,
        #fff2d6 14px 34px,
        #244e65 34px 48px,
        #fff2d6 48px 68px
      )
      border-box;
  box-shadow: 0 10px 30px #53371b33;
  border-radius: 4px;
  padding: clamp(22px, 3vw, 44px) 0;
}
.art {
  width: 78%;
  max-width: 350px;
  transform: rotate(-2deg);
  padding: 9px;
  background: #fffdf1;
  box-shadow:
    0 5px 14px #45271330,
    0 0 0 1px #643f2522;
}
.writing {
  align-self: stretch;
  position: relative;
  display: flex;
  flex-direction: column;
  border-left: 1px solid #96643c70;
  padding: 0 7%;
}
.postal {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  margin-bottom: 16px;
}
.postal > svg {
  width: clamp(110px, 11vw, 148px);
  margin-right: -24px;
  z-index: 1;
  opacity: 0.84;
  transform: rotate(-5deg);
}
.postal span {
  display: grid;
  place-items: center;
  width: clamp(56px, 6vw, 76px);
  aspect-ratio: 0.84;
  transform: rotate(5deg);
  background: #ffe5a6;
  border: 5px dotted #fff9e9;
  outline: 1px solid #a67b41;
  outline-offset: -6px;
}
.postal span svg {
  width: 100%;
  height: auto;
}
.messages {
  display: grid;
  flex: 1;
  align-items: center;
}
.copy {
  grid-area: 1/1;
  min-width: 0;
}
.copy[inert] {
  visibility: hidden;
}
h2 {
  font: bold clamp(30px, 2.5vw, 32px)/1.07 Georgia;
  letter-spacing: -0.04em;
  color: #95341f;
  margin-bottom: 20px;
  text-wrap: balance;
}
p {
  font: inherit;
  margin: 0;
  text-wrap: pretty;
  background: repeating-linear-gradient(
    transparent 0 calc(1.65em - 1px),
    #8f644511 calc(1.65em - 1px) 1.65em
  );
}
p + p {
  margin-top: 12px;
}
strong {
  color: #24445c;
}
.origin {
  font-size: 14px;
  margin-top: 14px;
}
dl div,
li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  padding: 7px 0;
  border-bottom: 1px solid #92694a44;
}
dd {
  margin: 0;
  font: bold 25px Georgia;
  color: #a33222;
}
.pager {
  position: absolute;
  inset: 0 -68px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  pointer-events: none;
}
.pager button {
  display: grid;
  place-items: center;
  pointer-events: auto;
  box-sizing: border-box;
  width: 48px;
  height: 48px;
  padding: 0;
  background: #123f39;
  border-radius: 50%;
  color: white;
  border: 3px solid #fff9e9;
  box-shadow: 0 3px 12px #54341840;
  cursor: pointer;
}
.pager svg {
  display: block;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.pager button:is(:hover, :focus-visible) {
  background: #a33222;
}
.pager button:focus-visible {
  outline: 3px solid var(--ink);
  outline-offset: 2px;
}
.pager output {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
@media (max-width: 800px) {
  .pager {
    inset-inline: max(-50px, -6%);
  }
  .pager button {
    width: 44px;
    height: 44px;
    border-width: 2px;
  }
}
ul, dl {
  margin: 0;
  padding: 0;
}
@media (min-width: 761px) {
  .deck, .papers {
    scroll-margin-top: 59px;
  }
  .postcard {
    padding-block: clamp(18px, 3svh, 34px);
  }
  .art {
    max-width: 310px;
  }
  .postal {
    margin-bottom: 10px;
    margin-right: -3%;
    margin-top: -5px;
  }
  .postal span {
    width: clamp(46px, 6svh, 58px);
  }
  h2 {
    margin: 0 0 14px;
  }
  li, dl div {
    padding-block: 5px;
  }
}
@media (max-width: 760px) {
  .deck, .papers {
    scroll-margin-top: 36px;
  }
  .deck {
    font-size: 16px;
  }
  .postcard {
    display: block;
    position: relative;
    padding: 18px max(24px, 5%);
  }
  .art {
    width: 46%;
    max-width: 180px;
    padding: 5px;
    margin: 0 auto 0 2%;
    justify-self: start;
  }
  .writing {
    position: static;
    border: 0;
    padding: 0;
    margin-top: 20px;
  }
  .postal {
    position: absolute;
    top: 18px;
    right: 5%;
    flex-direction: column-reverse;
    align-items: flex-end;
  }
  .postal span {
    width: clamp(38px, 10.5vw, 53px);
  }
  .postal > svg {
    width: clamp(82px, 24vw, 120px);
    margin: -5px 0 0;
    transform: rotate(-12deg);
  }
  h2 {
    font-size: clamp(25px, 5.5vw, 28px);
    margin: 0 0 12px;
  }

  dd {
    font-size: 20px;
  }
  dl div, li {
    padding-block: 5px;
  }

}
.papers {
  touch-action: pan-y pinch-zoom;
}
@media (prefers-reduced-motion: no-preference) {
  .entered:before,
  .entered:after {
    animation: spread 0.52s ease-out backwards;
  }
  .entered:after {
    animation-delay: 0.07s;
  }
  .entered .postcard {
    animation: emerge 0.55s cubic-bezier(0.22, 0.8, 0.23, 1) backwards;
  }
  .entered .postal > svg {
    animation: ink 0.28s 0.32s backwards;
    transform-origin: 40% 50%;
  }
  .entered .postal span {
    animation: stamp 0.26s 0.13s backwards;
  }
  .pager button {
    transition:
      transform 0.16s ease-out,
      background-color 0.18s;
  }
  .pager button:active {
    transform: scale(0.92);
  }
  .paused .postal > svg,
  .paused .postal span,
  .paused .postcard {
    animation-play-state: paused;
  }
  @keyframes spread {
    from {
      transform: translateY(22px) rotate(0);
    }
  }
  @keyframes emerge {
    from {
      transform: translateY(44px) rotate(-1deg);
      opacity: 0.5;
    }
  }
  @keyframes stamp {
    from {
      transform: translateY(-7px) rotate(12deg) scale(1.08);
      opacity: 0.3;
    }
  }
  @keyframes ink {
    from {
      opacity: 0;
      transform: rotate(-10deg) scale(1.22);
    }
    60% {
      opacity: 1;
      transform: rotate(-5deg) scale(0.96);
    }
  }
}
</style>
