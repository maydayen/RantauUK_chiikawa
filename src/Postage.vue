<script setup>
import data from "../contents.json";
import StampMotif from "./StampMotif.vue";
import { ref, useId } from "vue";
const uid = useId();
defineProps({ page: Number });
const labels = [
  "two perched rhinoceros hornbills",
  "hibiscus",
  "London clock tower",
  "Petronas Twin Towers",
  "seven flowers",
];
const hovered = ref(false);
const pressed = ref(false);
</script>
<template>
  <figure :class="{ active: pressed || hovered }">
    <svg :key="page" viewBox="0 0 430 500" aria-hidden="true">
      <defs>
        <radialGradient :id="uid + '-bloom'" cx=".5" cy="1" r="1">
          <stop stop-color="#851635" />
          <stop offset="1" stop-color="#ff6137" />
        </radialGradient>
        <mask :id="uid + '-teeth'">
          <rect width="430" height="500" fill="white" />
          <g v-for="j in [0, 1]" :key="j">
            <circle
              v-for="n in 25"
              :key="n"
              :cx="j * 430"
              :cy="n * 20 - 10"
              r="6"
            />
            <circle
              v-for="n in 22"
              :key="'h' + n"
              :cx="n * 19.54 - 10"
              :cy="j * 500"
              r="6"
            />
          </g>
        </mask>
        <linearGradient :id="uid + '-bill'">
          <stop stop-color="#f58b19" />
          <stop offset=".7" stop-color="#fff6ce" />
        </linearGradient>
        <linearGradient :id="uid + '-horn'" x2="1" y2=".2">
          <stop stop-color="#b73718" />
          <stop offset=".6" stop-color="#fa7412" />
          <stop offset="1" stop-color="#ffc62b" />
        </linearGradient>
        <clipPath :id="uid + '-frame'">
          <rect width="390" height="460" />
        </clipPath>
        <g :id="uid + '-leaflet'">
          <path fill="currentColor" d="M0 0Q-73-79 9-177Q73-53 0 0" />
          <path stroke="#153f38" fill="none" stroke-width="2" d="M0 0L9-170" />
          <path
            v-for="i in 7"
            :key="i"
            :d="'M' + i + ' ' + -i * 17 + 'l-29-34m29 34l30-26'"
            fill="none"
            stroke="#09483a"
            stroke-width="2"
          />
        </g>
        <g :id="uid + '-pair'">
          <path
            fill="#fff1c6"
            d="M-27-4L-43 138Q-24 160-2 142Q19 163 31 140L18-4Z"
          />
          <path fill="#201930" d="M-35 55Q-3 68 23 57L28 100Q-5 111-39 96Z" />
          <path
            stroke="#c5986e"
            stroke-width="6"
            fill="none"
            d="M12-21L15 0q10-3 13 10M25-19L30 0q10 0 10 11"
          />
          <path
            fill="#241937"
            d="M-53-8Q-90-79-39-138Q-10-175 25-141L41-105C72-33 10 45-53-8"
          />
          <path
            fill="#473163"
            d="M-45-12Q-95-94-34-132Q28-120 4-49Q-4-22-45-12"
          />
          <path
            d="M-53 -108q14 22 28 4q5 25 28 3"
            stroke="#251a37"
            fill="none"
            stroke-width="4"
          />
          <path
            d="M-53 -94q14 22 28 4q5 25 28 3"
            stroke="#251a37"
            fill="none"
            stroke-width="4"
          />
          <path
            d="M-53 -80q14 22 28 4q5 25 28 3"
            stroke="#251a37"
            fill="none"
            stroke-width="4"
          />
          <path
            d="M-53 -66q14 22 28 4q5 25 28 3"
            stroke="#251a37"
            fill="none"
            stroke-width="4"
          />
          <path
            d="M-53 -52q14 22 28 4q5 25 28 3"
            stroke="#251a37"
            fill="none"
            stroke-width="4"
          />
        </g>
      </defs>
      <rect
        width="430"
        height="500"
        fill="#fffdf0"
        :mask="`url(#${uid}-teeth)`"
      />
      <g transform="translate(20 20)" :clip-path="`url(#${uid}-frame)`">
        <rect
          width="390"
          height="460"
          :fill="['#006656', '#125048', '#193d58', '#762d42', '#15534c'][page]"
        />
        <g v-for="n in 7" :key="n">
          <!-- outer group carries the static position; inner use only sways, so transforms never fight -->
          <g
            class="leaf"
            :transform="
              'translate(0 ' + n * 82 + ') rotate(' + (40 + n * 6) + ')'
            "
          >
            <use
              :href="'#' + uid + '-leaflet'"
              :color="['#103e38', '#54a66c', '#0b5246'][n % 3]"
            />
          </g>
          <g
            class="leaf"
            :transform="
              'translate(390 ' +
              (n - 1) * 80 +
              ') rotate(' +
              (-45 - n * 5) +
              ')'
            "
          >
            <use
              :href="'#' + uid + '-leaflet'"
              :color="['#268064', '#073e36', '#8bc864'][n % 3]"
            />
          </g>
        </g>
        <g v-if="page === 0">
          <path
            d="M-5 237Q154 241 403 356"
            fill="none"
            stroke="#684357"
            stroke-width="23"
          />
          <!-- berry branch feeding the scattered fruit, so the dots grow from the foliage -->
          <path
            d="M362 60Q340 78 322 92M360 62Q352 96 340 118M364 58Q378 86 392 100"
            fill="none"
            stroke="#153f38"
            stroke-width="4"
          />
          <g
            v-for="(pose, index) in [
              'translate(117 259) scale(.84)',
              'translate(293 312) rotate(-13) scale(-.67 .67)',
            ]"
            :key="pose"
            :transform="pose"
            :class="{ younger: index === 1 }"
          >
            <use :href="'#' + uid + '-pair'" />
            <g class="head">
              <path
                fill="#241937"
                d="M-39-132C-59-244 47-229 39-175Q27-150 30-130Q-7-114-39-132"
              />
              <circle cx="9" cy="-177" r="19" fill="#d55320" />
              <g class="eye">
                <circle cx="9" cy="-177" r="10" fill="#211832" />
                <circle cx="12" cy="-181" r="3" fill="#fff4ca" />
              </g>
              <path
                d="M29-199Q111-222 149-147Q94-179 33-161Z"
                :fill="`url(#${uid}-bill)`"
              />
              <path
                d="M36-176q60-24 108 25"
                stroke="#542119"
                fill="none"
                stroke-width="3"
              />
              <path
                d="M-10-206C-5-248 71-231 52-289C101-266 80-191 9-191Q-6-191-10-206"
                :fill="`url(#${uid}-horn)`"
              />
            </g>
          </g>
          <!-- berries cluster at the branch tips instead of floating loose -->
          <circle
            v-for="i in 12"
            :key="'berry' + i"
            :cx="((i * 43) % 47) + 302"
            :cy="((i * 17) % 41) + 66"
            r="5"
            fill="#ff642d"
          />
          <circle cx="322" cy="92" r="6" fill="#ff642d" />
          <circle cx="340" cy="118" r="6" fill="#ff642d" />
          <circle cx="392" cy="100" r="6" fill="#ff642d" />
        </g>
        <StampMotif
          :uid="uid"
          v-else
          :page="page"
          :class="{ active: pressed || hovered }"
        />
        <text x="22" y="435" fill="#fff3d9" font-size="23" letter-spacing="5">
          {{ data.about.name.toUpperCase() }}
        </text>
        <text x="300" y="435" fill="#fff3d9" font-size="26">
          {{ data.about.founded }}
        </text>
      </g>
    </svg>
    <svg
      :key="'ink' + page"
      class="cancel"
      viewBox="0 0 130 130"
      stroke="currentColor"
      fill="none"
      stroke-width="2.6"
      aria-hidden="true"
    >
      <circle cx="65" cy="65" r="60" stroke-width="3.4" />
      <circle cx="65" cy="65" r="52" stroke-width="2.2" />
      <circle
        cx="65"
        cy="65"
        r="56"
        stroke-width="1.6"
        stroke-dasharray="2.5 4.5"
      />
      <g
        fill="currentColor"
        stroke="none"
        text-anchor="middle"
        font-family="Georgia"
      >
        <text x="65" y="58" font-size="17" letter-spacing="1.8" textLength="86" lengthAdjust="spacingAndGlyphs">
          RANTAU UK
        </text>
        <text x="65" y="94" font-size="30" font-weight="bold">
          {{ data.about.founded }}
        </text>
      </g>
    </svg>
    <button
      type="button"
      :aria-label="
        'Highlight ' +
        labels[page] +
        ' stamp, ' +
        data.about.name +
        ' ' +
        data.about.founded
      "
      :aria-pressed="pressed"
      @pointerenter="hovered = $event.pointerType === 'mouse'"
      @pointerleave="hovered = false"
      @click="pressed = !pressed"
    ></button>
  </figure>
</template>
<style scoped>
button {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  background: transparent;
  border: none;
  cursor: pointer;
}
figure {
  display: block;
  padding: 0;
  border: 0;
  background: none;
  line-height: 0;
  position: relative;
  width: 88%;
  max-width: 340px;
  justify-self: center;
  transform: rotate(7deg);
  margin: 0;
}
figure > svg:first-child {
  filter: drop-shadow(2px 8px 7px #472e1633);
}
.cancel {
  position: absolute;
  width: 56%;
  max-width: 200px;
  bottom: -21%;
  right: -13%;
  color: #843a2b;
  transform: rotate(-14deg);
  opacity: 0.85;
}
.active .cancel {
  opacity: 1;
  color: #58170d;
}
.cancel {
  pointer-events: none;
}
@media (prefers-reduced-motion: no-preference) {
  .head {
    transform-origin: 0 -139px;
    transition: transform 0.55s cubic-bezier(0.34, 1.3, 0.4, 1);
  }
  .active .head {
    transform: rotate(-6deg) translateY(-3px);
  }
  .active .younger .head {
    transform: rotate(9deg) translateY(-4px);
    transition-delay: 0.09s;
  }
  /* the body leans gently with the tilt, away from the other bird —
     scoped to the hornbill pair wrapper only, never the leaflet uses */
  .active :is(use, g)[href*="-pair"] {
    transform: rotate(1.2deg);
    transition: transform 0.55s ease;
  }
  .active .younger :is(use, g)[href*="-pair"] {
    transform: rotate(-1deg);
  }
  .eye {
    transform-origin: 9px -177px;
  }
  /* an idle blink every few seconds, offset per bird so it never looks queued */
  .eye {
    animation: blink 5.4s 2.1s infinite;
  }
  .active .eye {
    animation: blink 0.23s 0.12s 2, blink 5.4s 2.6s infinite;
  }
  .active .younger .eye {
    animation: blink 0.23s 0.36s 2, blink 5.4s 4.3s infinite;
  }
  @keyframes blink {
    0%,
    3.2%,
    4.4%,
    100% {
      transform: scaleY(1);
    }
    3.8% {
      transform: scaleY(0.09);
    }
  }
  /* gentle foliage sway on the inner use, 2-3 degrees, around the leaf stem;
     the outer .leaf group keeps position, so leaves never jump or vanish */
  .leaf use {
    transform-origin: 0 0;
    animation: sway 4.2s ease-in-out infinite;
  }
  .leaf:nth-child(odd) use {
    animation-delay: 1.4s;
  }
  @keyframes sway {
    0%,
    100% {
      transform: rotate(0deg);
    }
    50% {
      transform: rotate(2.6deg);
    }
  }
  .cancel {
    transform-origin: 50% 50%;
    animation: press 0.3s 0.19s backwards;
  }
  @keyframes press {
    65% {
      transform: rotate(-14deg) scale(0.97);
      opacity: 1;
      stroke-width: 3.6px;
    }
    from {
      transform: rotate(-18deg) scale(1.24);
      opacity: 0.1;
    }
  }
}
</style>
