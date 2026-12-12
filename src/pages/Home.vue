<script setup>
import { ref, nextTick, onMounted, onUnmounted } from "vue";
import PostcardDeck from "../PostcardDeck.vue";
import Letter from "../Letter.vue";
import data from "../../contents.json";
import BatikEdges from "../BatikEdges.vue";
import Postage from "../Postage.vue";

const a = data.about;
const [opening, closing] = a.tagline.split(", ");
const opened = ref(false);
const paper = ref();
function reveal() {
  opened.value = true;
  window.removeEventListener("scroll", checkScroll);
}
function checkScroll() {
  if (window.scrollY > 0) reveal();
}
async function readLetter() {
  reveal();
  await nextTick();
  const deck = paper.value.querySelector("[aria-roledescription=carousel]");
  deck.focus({ preventScroll: true });
  deck.scrollIntoView({ block: "start" });
}
// Let Vue Router restore the destination scroll position before checking it.
let initialFrame;
onMounted(() => {
  initialFrame = requestAnimationFrame(() => {
    window.addEventListener("scroll", checkScroll, { passive: true });
    checkScroll();
  });
});
onUnmounted(() => {
  cancelAnimationFrame(initialFrame);
  window.removeEventListener("scroll", checkScroll);
});
</script>
<template>
  <div id="about" class="desk">
    <div class="backdrop"><BatikEdges /></div>
    <div class="intro">
      <div class="stack">
        <div class="envelope" aria-hidden="true">
          <div class="flap"></div>
        </div>
        <div class="card">
          <div class="seal" aria-hidden="true">
            <svg viewBox="-53 -53 106 106">
              <defs>
                <radialGradient id="sealShade" cx=".35" cy=".3" r="1">
                  <stop stop-color="#ffffff38" />
                  <stop offset=".55" stop-color="#ffffff00" />
                  <stop offset="1" stop-color="#00000055" />
                </radialGradient>
              </defs>
              <circle r="46" fill="#a02318" />
              <circle r="46" fill="url(#sealShade)" />
              <g
                v-for="n in 5"
                :key="n"
                :transform="'rotate(' + n * 72 + ')'"
                fill="#e9dcc0"
              >
                <path d="M0 0C-24-14-11-34 0-29C13-34 23-13 0 0" />
              </g>
              <circle r="9" fill="#e9dcc0" />
            </svg>
          </div>
          <div class="message">
            <small>{{ a.full_name }}</small>
            <h1>
              {{ opening }},<br /><em>{{ closing }}</em>
            </h1>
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
          </div>
          <Postage :page="0" class="print" />
          <Letter :opened="opened" @read="readLetter" />
        </div>
      </div>
    </div>
    <div
      id="letters"
      ref="paper"
      :class="{ opened }"
      :inert="!opened"
    >
      <PostcardDeck :opened="opened" />
    </div>
  </div>
</template>
<style scoped>
#letters:not(.opened) {
  visibility: hidden;
}
.desk {
  /* Keep the sticky batik inside the postcard section without trapping scroll. */
  overflow: clip;
  position: relative;
  isolation: isolate;

  margin-top: -128px;
}
.backdrop {
  position: sticky;
  top: 0;
  height: 100svh;
  margin-bottom: -100svh;
  z-index: -4;
  pointer-events: none;
}
.intro {
  box-sizing: border-box;
  display: grid;
  place-items: start center;
  min-height: 100svh;
  padding: calc(132px + clamp(68px, 11svh, 108px)) 0 6svh;
}
#letters {
  width: min(79%, 950px);
  margin: auto;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  padding: 36px 0 10vh;
}
.backdrop {
  background: radial-gradient(ellipse, #fbebcc 15%, #ebdeb5 62%, #9fcca9);
  color: #153d35;
}
.backdrop:after {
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
  --rise: clamp(68px, 11svh, 108px);
  inset: 0 1% -5%;
  z-index: -3;
  background: url(/paper.svg), linear-gradient(160deg, #dcad71, #c89051);
  box-shadow:
    0 1px 0 #ffe7b866,
    inset 0 14px 22px -14px #7c4a1d66,
    inset 0 -20px 30px -18px #5e34105c,
    0 9px 16px #49291535,
    0 26px 44px -18px #3d22103d;
  border-radius: 5px;
}
/* side pocket creases + a shadow line where the flap tip meets the body */
.envelope::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background:
    linear-gradient(24deg, #7c4a1d26 3%, #0000 18%),
    linear-gradient(-24deg, #7c4a1d26 3%, #0000 18%),
    linear-gradient(180deg, #6b3d16 3%, #a9713b40 9%, #0000 22%);
}
.envelope::after {
  content: "";
  position: absolute;
  inset: auto 0 0;
  height: 9px;
  background: repeating-linear-gradient(
    -55deg,
    #aa3b28 0 16px,
    #fff0c8 16px 25px,
    #214954 25px 41px,
    #fff0c8 41px 50px
  );
  opacity: 0.85;
}
.flap {
  position: absolute;
  bottom: 95%;
  width: 100%;
  height: calc(var(--rise) + 5%);
  transform-origin: center bottom;
  clip-path: polygon(0 100%, 49% 0, 51% 0, 100% 100%);
  background: url(/paper.svg), #ac723d;
  box-shadow: inset 0 6px 10px -6px #5e341066;
}
.flap::before,
.flap::after {
  content: "";
  position: absolute;
  inset: 4px 14px 0;
  clip-path: inherit;
  background: url(/paper.svg), #f3d29d;
}
.flap::before {
  box-shadow: inset 0 -3px 7px -3px #8a55223d;
}
.flap::after {
  inset: 13px 45px 0;
  clip-path: polygon(
    0 100%,
    49% 0,
    51% 0,
    100% 100%,
    93% 100%,
    51% 14%,
    49% 14%,
    7% 100%
  );
  background:
    url(/paper.svg),
    repeating-linear-gradient(
      -55deg,
      #ad4732 0 18px,
      #ffedbf 18px 28px,
      #29565e 28px 46px,
      #ffedbf 46px 56px
    );
}

.seal {
  position: absolute;
  left: 50%;
  top: 0;
  translate: -50% -58%;
  width: clamp(44px, 4.6vw, 64px);
  aspect-ratio: 1;
  filter: drop-shadow(0 3px 4px #4a240e55);
  z-index: 3;
}
.seal svg {
  width: 100%;
  height: 100%;
  display: block;
}
.envelope {
  perspective: 950px;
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
  box-sizing: border-box;
  display: grid;
  grid-template-columns: 56% 44%;
  grid-template-rows: 1fr auto;
  align-items: center;
  position: relative;
  padding: clamp(36px, 4.4vw, 68px) 5.6% 22px;
  min-height: clamp(485px, 41vw, 610px);
  border-radius: 5px;
  background:
    url(/paper.svg),
    linear-gradient(
      110deg,
      #f8eacb66,
      transparent 23%,
      transparent 76%,
      #eacda52e
    ),
    #fffaea;
  box-shadow:
    inset 0 0 18px #9e6c2512,
    0 5px 20px #4b291533;
  outline: 1px solid #ad82564a;
  outline-offset: -12px;
}
.print {
  --ink-size: clamp(88px, 8vw, 112px);
}
.print :deep(.cancel) {
  width: var(--ink-size);
  bottom: calc(5% - var(--ink-size) - 7px);
  right: 5%;
  color: #772e20;
  opacity: 1;
}
.print :deep(.cancel circle:first-child) {
  fill: #fff9e9;
}
@media (min-width: 801px) {
  .print {
    margin-bottom: 32px;
  }
}
.links a {
  display: inline-flex;
  text-decoration: none;
  align-items: center;
  min-height: 44px;
}
@media (prefers-reduced-motion: no-preference) {
  .links a,
  .links .btn span {
    transition:
      transform 0.18s ease,
      box-shadow 0.18s ease;
  }
  .links .btn:is(:hover, :focus-visible) {
    transform: translateY(-2px);
    box-shadow: 0 5px 10px #75211130;
  }
  .links .btn:is(:hover, :focus-visible) span {
    transform: translateX(3px);
  }
  .links a:active {
    transform: translateY(1px);
  }
}
.message {
  padding-right: 6%;
  display: grid;
  align-items: center;
}
small {
  font-size: clamp(10px, 1vw, 13px);
  letter-spacing: 0.16em;
  color: #126357;
}
h1 {
  font: bold clamp(36px, 4.4vw, 62px)/1.09 Georgia;
  letter-spacing: -0.05em;
  margin: 20px 0;
  text-wrap: balance;
}
em {
  color: #ae3724;
}
p {
  font-size: 16px;
  line-height: 1.62;
  text-wrap: pretty;
}
.links {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
  margin-top: 24px;
}
.links a {
  font-size: 14px;
}
.links .link:is(:hover, :focus-visible) {
  text-decoration: underline;
}
.links a:focus-visible {
  outline: 3px solid var(--ink);
  outline-offset: 4px;
}
.links .btn {
  background: #ae3724;
  padding: 13px 16px;
}
@media (max-width: 800px) {
  .intro {
    padding: 180px 0 80px;
  }
  .stack,
  #letters {
    width: 87%;
  }
  .envelope {
    --rise: 48px;
  }
  .seal {
    width: 40px;
  }
  .card {
    grid-template-columns: 100%;
    grid-template-rows: auto auto auto;
    padding: 34px 7% 20px;
  }
  .message {
    padding: 0;
  }
  .print {
    grid-row: 3;
    width: clamp(130px, 36vw, 205px);
    margin: 15px auto 90px;
    --ink-size: 80px;
  }
  h1 {
    font-size: clamp(29px, 8.6vw, 57px);
  }
  .links {
    margin-top: 6px;
  }
  .links a {
    font-size: 14px;
  }
}
@media (max-width: 510px) {
  .desk {
    margin-top: -114px;
  }
  .intro {
    padding-top: 157px;
  }
  .envelope {
    --rise: 43px;
  }
  .seal {
    width: 36px;
  }
  .card {
    padding: 26px 6% 15px;
    outline-offset: -7px;
  }
  small {
    letter-spacing: 0.08em;
  }
  p {
    font-size: 16px;
  }
  .links {
    flex-direction: column;
    align-items: center;
    gap: 4px;
  }
  .links .btn {
    box-sizing: border-box;
    justify-content: center;
    width: 100%;
    padding: 11px 8px;
  }
  .links a {
    font-size: 13px;
  }
}
@media (prefers-reduced-motion: no-preference) {
  .flap {
    animation: unseal 0.58s cubic-bezier(0.22, 0.75, 0.28, 1) both;
  }
  .seal {
    animation: seal 0.4s 0.3s cubic-bezier(0.3, 1.4, 0.5, 1) backwards;
  }
  @keyframes seal {
    from {
      transform: scale(1.6);
      opacity: 0;
    }
  }
  .stack::before,
  .stack::after {
    animation: fan 0.48s 0.1s ease-out backwards;
  }
  .card {
    animation: lift 0.5s 0.08s cubic-bezier(0.16, 0.8, 0.3, 1) backwards;
  }
  @keyframes unseal {
    from {
      transform: rotateX(-165deg);
    }
    to {
      transform: rotateX(0);
    }
  }
  @keyframes fan {
    from {
      transform: translateY(10px) rotate(0deg);
    }
  }
  @keyframes lift {
    from {
      transform: translateY(15px);
    }
  }
}
@media (max-height: 800px) and (min-width: 801px) {
  .intro {
    padding-top: 187px;
  }
  .envelope {
    --rise: 55px;
  }
  .card {
    min-height: 0;
    padding-block: 28px 16px;
  }
  .print {
    max-width: 275px;
  }
}
@media (max-width: 360px) {
  .intro {
    padding-top: 143px;
  }
  .envelope {
    --rise: 33px;
  }
  .seal {
    width: 30px;
  }
}
</style>
