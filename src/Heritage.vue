<script setup>
import Kenyalang from "./Kenyalang.vue";
import { ref, computed, onMounted, onUnmounted } from "vue";
const props = defineProps({ progress: Number, look: Number });
const flight = computed(() =>
  Math.min(1, Math.max(0, (props.progress - 0.12) / 0.76)),
);
const arc = computed(() => Math.sin(flight.value * Math.PI));
const now = ref(new Date()),
  spread = ref(false);
const hands = computed(() => {
  const [h, m] = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  })
    .format(now.value)
    .split(":")
    .map(Number);
  return [h * 30 + m * 0.5, m * 6];
});
let timer, reset;
onMounted(() => {
  timer = setInterval(() => (now.value = new Date()), 10000);
});
onUnmounted(() => {
  clearInterval(timer);
  clearTimeout(reset);
});
function flutter() {
  if (spread.value) return;
  spread.value = true;
  reset = setTimeout(() => (spread.value = false), 1170);
}
</script>
<template>
  <button type="button" class="scene" @click="flutter">
    <svg viewBox="0 0 760 620" aria-hidden="true">
      <defs>
        <pattern id="dots" width="4" height="4" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r=".85" fill="#332d24" />
        </pattern>
        <pattern id="steel" width="80" height="7" patternUnits="userSpaceOnUse">
          <path fill="#303d42" d="M0 0H80V7H0Z" />
          <path stroke="#f7e6c6" stroke-width="2" d="M0 1H80" />
          <path stroke="#b9b6a2" d="M0 5H80" />
        </pattern>
        <pattern id="arch" width="13" height="38" patternUnits="userSpaceOnUse">
          <path fill="#41382d" d="M2 36V10L6 2L11 10V36Z" />
          <path stroke="#e6ce9d" d="M6 7V36M2 18H11" />
        </pattern>
        <linearGradient id="petal" x2=".15" y2="1">
          <stop stop-color="#ff9974" />
          <stop offset=".44" stop-color="#df3526" />
          <stop offset="1" stop-color="#83192a" />
        </linearGradient>
        <linearGradient id="bill" x2=".2" y2="1">
          <stop stop-color="#ad281a" />
          <stop offset=".55" stop-color="#fba02b" />
          <stop offset="1" stop-color="#fff4bc" />
        </linearGradient>
        <linearGradient id="cloth" x2="1" y2=".4">
          <stop stop-color="#063e48" />
          <stop offset=".54" stop-color="#148679" />
          <stop offset="1" stop-color="#103852" />
        </linearGradient>
        <g id="tower" stroke="#273639" stroke-width="1.4">
          <path
            d="M0 396V211L5 205V165L11 160V123L17 118V89L23 84V67L30 60V43L36 31V4L38 0L40 31L46 43V60L53 67V84L59 89V118L65 123V160L71 165V205L76 211V396Z"
            fill="url(#steel)"
          />
          <path
            fill="#fff3d9"
            opacity=".52"
            d="M37 38L28 214V391H11V213ZM40 38L54 213V391H46Z"
          />
          <path
            v-for="i in 5"
            :key="i"
            :d="'M38 55L' + i * 12 + ' 221v160'"
            fill="none"
          />
        </g>
        <g id="leaf">
          <path
            d="M0 0Q-56-92 22-165C17-114 92-90 0 0"
            fill="url(#cloth)"
            stroke="#e7b865"
            stroke-width="2"
          />
          <path
            d="M0 0Q21-85 19-148"
            stroke="#f3c781"
            stroke-width="2"
            fill="none"
          />
          <path
            v-for="n in 8"
            :key="n"
            :d="
              'M' + n * 1.7 + ' ' + -n * 14 + 'q-20-15 -19-27m20 27q23-9 26-24'
            "
            stroke="#fee3a4"
            fill="none"
            opacity=".7"
          />
        </g>
        <g id="orchid" stroke="#ffda90" stroke-width="3">
          <path
            v-for="n in 5"
            :key="n"
            :transform="'rotate(' + n * 72 + ')'"
            d="M0 0C-3-21-53-32-27-70C-17-83-9-74 0-91C28-76 48-52 20-24Z"
            fill="url(#bill)"
          />
          <path
            v-for="n in 10"
            :key="'s' + n"
            :transform="'rotate(' + n * 36 + ')'"
            d="M0 0Q16-22 6-45"
            fill="none"
          />
          <circle r="12" fill="#982b25" />
        </g>
        <clipPath id="torn">
          <path
            d="M39 383L88 409L148 405L166 420L207 415L228 428L297 420L343 435L390 432L447 447L512 430L538 437L621 399L694 379L681 446L649 513L593 524L552 560L512 557L442 586L398 576L330 589L301 566L235 570L184 542L120 531L96 486L65 474Z"
          />
        </clipPath>

        <mask id="reveal-route">
          <path
            d="M112 315Q320 -39 630 252"
            stroke="white"
            stroke-width="9"
            fill="none"
            pathLength="1"
            stroke-dasharray="1"
            :stroke-dashoffset="1 - flight"
          />
        </mask>
        <clipPath id="buildings">
          <use href="#tower" />
          <use href="#tower" x="126" y="-17" />
        </clipPath>
      </defs>
      <g class="wash">
        <g>
          <path
            fill="#539d9b"
            opacity=".58"
            d="M55 370Q12 212 151 168T332 91Q474 23 574 159T690 379L334 511Z"
          />
          <path
            fill="#f8bf62"
            opacity=".85"
            d="M237 288Q212 122 366 66Q508 45 563 172L470 345Z"
          />
          <path
            fill="#da694d"
            opacity=".62"
            d="M338 398Q644 67 675 234T626 471L255 481Z"
          />
        </g>
        <circle
          v-for="i in 52"
          :key="i"
          :cx="370 + Math.cos(i * 4) * (289 + (i % 8) * 9)"
          :cy="307 + Math.sin(i * 4) * (210 + (i % 5) * 12)"
          :r="(i % 4) + 0.7"
          :fill="['#b64227', '#c09248', '#157675'][i % 3]"
        />
        <ellipse
          cx="368"
          cy="296"
          rx="290"
          ry="195"
          fill="url(#dots)"
          opacity=".2"
        />
      </g>

      <circle class="sun" cx="480" cy="178" r="105" fill="#ffc660" />
      <g class="night" fill="#fff0ac">
        <circle
          v-for="i in 8"
          :key="'light' + i"
          :cx="75 + i * 76"
          :cy="402 + Math.sin(i * 12) * 80"
          r="3.4"
          :style="{ animationDelay: -i * 0.47 + 's' }"
        />
        <path d="M495 85a76 76 0 1 0 67 119q-113 22-67-119" />
        <circle
          v-for="i in 27"
          :key="i"
          :cx="90 + i * 22"
          :cy="65 + ((i * 47) % 200)"
          :r="(i % 3) + 1"
          :style="{ animationDelay: -i * 0.31 + 's' }"
        />
      </g>
      <path
        class="cloud"
        d="M327 146q14-31 70-25q38-57 92-5q57-5 77 30Z"
        fill="#fff6dc"
        opacity=".78"
      />
      <g class="city">
        <g :opacity="1 - flight">
          <g transform="translate(86 64) rotate(-6 90 350)">
            <use href="#tower" />
            <use href="#tower" x="126" y="-17" />
            <path
              d="M72 228H131M74 240H131M73 281L99 241L130 281"
              stroke="#243942"
              stroke-width="6"
              fill="none"
            />

            <g clip-path="url(#buildings)">
              <path
                class="shine"
                d="M-50 405L80 0"
                stroke="#fff5c5"
                stroke-width="22"
                opacity=".5"
              />
            </g>
          </g>
        </g>
        <g :opacity="flight">
          <g
            transform="translate(528 39) rotate(7 45 369)"
            stroke="#45372c"
            fill="#dfbf87"
            stroke-width="2"
          >
            <path
              d="M-4 426V176H94V426ZM-12 174L21 117V97L45 17L69 97V117L102 174Z"
            />
            <path
              d="M45 0V31M21 99H70M15 120H75M-10 170H99M-9 272H99"
              stroke-width="5"
            />
            <path
              v-for="n in 8"
              :key="n"
              :d="
                'M45 24L' +
                (19 + n * 5) +
                ' 96M' +
                (19 + n * 5) +
                ' 118L' +
                (-12 + n * 13) +
                ' 168'
              "
            />
            <path d="M1 279H90V425H1Z" fill="url(#arch)" />
            <circle cx="45" cy="223" r="43" fill="#ffefd2" stroke-width="5" />
            <circle
              cx="45"
              cy="223"
              r="34"
              stroke-width="9"
              stroke-dasharray="3 14.8"
              fill="none"
            />

            <path
              d="M45 223V201"
              :transform="'rotate(' + hands[0] + ' 45 223)'"
              stroke-width="6"
            />
            <path
              d="M45 223V192"
              :transform="'rotate(' + hands[1] + ' 45 223)'"
              stroke-width="3"
            />
          </g>
          <path
            fill="#c8a679"
            stroke="#4e3927"
            stroke-width="5"
            d="M428 430V334H469V298L481 269L495 298V332H620V297L635 262L650 297V333H697V441Z"
          />
          <path fill="url(#arch)" d="M431 342H696V431H431Z" />

          <g stroke="#1b303e" stroke-width="7" fill="#ffe895">
            <path
              d="M161 460V261M130 199H192L179 255H143ZM124 199L161 168L198 199ZM161 168V151"
            />
            <path d="M156 389Q190 404 252 380" fill="none" />
          </g>
        </g>
      </g>
      <path
        d="M112 315Q320 -39 630 252"
        stroke="#952d23"
        stroke-width="4"
        stroke-dasharray="7 7"
        mask="url(#reveal-route)"
        fill="none"
        :opacity="arc"
      />
      <path
        d="M180 418Q353 334 666 418"
        stroke="#4b3425"
        stroke-linecap="round"
        stroke-width="20"
        fill="none"
      />
      <path
        d="M180 413Q353 329 666 413"
        stroke="#ad7046"
        stroke-width="4"
        fill="none"
      />
      <g
        :transform="
          'translate(' +
          (418 - flight * 93 + arc * 96) +
          ' ' +
          (379 - arc * 132) +
          ') scale(' +
          (1.08 - arc * 0.31) +
          ')'
        "
      >
        <Kenyalang
          :look="look"
          :spread="spread"
          :flight="arc > 0.03 ? arc : 0"
        />
      </g>
      <g class="textile">
        <g clip-path="url(#torn)">
          <path fill="url(#cloth)" d="M20 365H720V600H20Z" />
          <path
            d="M21 379Q374 517 713 377M55 492C185 294 298 675 454 490S620 633 710 369"
            fill="none"
            stroke="#f9d999"
            stroke-width="6"
          />
          <path
            d="M95 470Q203 498 310 538T602 484"
            fill="none"
            stroke="#ffebad"
            stroke-width="6"
            stroke-dasharray="2 10"
          />
          <use
            href="#leaf"
            transform="translate(214 542) rotate(-60) scale(.8)"
          />
          <use
            href="#leaf"
            transform="translate(318 552) rotate(57) scale(.9)"
          />
          <use
            href="#orchid"
            transform="translate(254 488) rotate(-20) scale(.87)"
          />
          <use
            href="#orchid"
            transform="translate(440 568) rotate(25) scale(.68)"
          />
        </g>
        <g transform="translate(553 443)">
          <use href="#leaf" transform="rotate(66)" />
          <use href="#leaf" transform="rotate(128) scale(.84)" />
          <use href="#leaf" transform="rotate(-32)" />
          <g class="flower">
            <g v-for="n in 5" :key="n" :transform="'rotate(' + 72 * n + ')'">
              <path
                d="M0 0C-15-40-99-75-48-109Q-40-130-20-119Q-2-144 13-120Q39-132 43-108C90-84 19-32 0 0"
                fill="url(#petal)"
                stroke="#ff9a65"
                stroke-width="2"
              />
              <path
                v-for="j in 8"
                :key="j"
                :d="'M0 0Q' + (j * 4 - 16) + ' -54 ' + (j * 11 - 51) + ' -102'"
                fill="none"
                stroke="#ffb184"
                opacity=".45"
              />
            </g>
            <path
              d="M0 0Q-23-55-92-78"
              stroke="#ffc567"
              stroke-width="6"
              fill="none"
            />
            <circle
              v-for="j in 14"
              :key="j"
              :cx="-43 - j * 4"
              :cy="-52 - j * 2 + (j % 2 ? 6 : -6)"
              r="4"
              fill="#f7bb44"
            />
          </g>
        </g>
      </g>
      <g
        :key="flight > 0.6"
        class="stamp"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
      >
        <circle cx="345" cy="80" r="53" />
        <circle cx="345" cy="80" r="46" />
        <path
          v-for="n in 4"
          :key="n"
          :d="'M381 ' + (54 + n * 10) + 'q30-14 60 0t63 0'"
        />
        <g
          font-family="Georgia"
          text-anchor="middle"
          font-weight="bold"
          stroke="none"
          fill="currentColor"
        >
          <text x="345" y="65" font-size="12">RANTAU UK</text>

          <text x="345" y="89" font-size="17">
            {{ flight > 0.6 ? "LONDON" : "MALAYSIA" }}
          </text>
          <text x="345" y="105" font-size="10">
            {{ flight > 0.6 ? "ARRIVAL" : "DEPARTURE" }}
          </text>
        </g>
      </g>
    </svg>
    <span>{{ spread ? "Wings open" : "Tap the hornbill" }}</span>
  </button>
</template>
<style scoped>
.scene {
  position: relative;
  display: block;
  width: 100%;
  color: var(--ink);
}
.scene span {
  font: italic 16px Georgia;
  text-decoration: underline;
  text-underline-offset: 4px;
}
.scene svg {
  width: 100%;
  max-height: 65svh;
  overflow: visible;
}
.stamp {
  color: #91351d;
  transform-origin: 345px 80px;
  transform: rotate(-11deg);
}
.night {
  opacity: 0;
}
.sun,
.night {
  transition:
    opacity 0.45s,
    transform 0.5s;
}
[data-theme="dark"] .sun {
  opacity: 0;
  transform: translateY(70px);
}
[data-theme="dark"] .night {
  opacity: 1;
}
[data-theme="dark"] .stamp {
  color: #ffedb3;
}
[data-theme="dark"] .wash {
  opacity: 0.58;
}
[data-theme="dark"] .city {
  opacity: 0.98;
}
[data-theme="dark"] #arch path:first-child {
  fill: #ffdd85;
}
[data-theme="dark"] #steel path:first-child {
  fill: #ffdf9a;
}
[data-theme="dark"] .textile {
  filter: sepia(0.35) brightness(0.83);
}
@media (prefers-reduced-motion: no-preference) {
  .city {
    transform: translateX(calc(-1 * var(--shift, 0px)));
    transition: transform 0.3s;
  }
  .flower {
    animation:
      bloom 1s backwards,
      sway 6s 1s alternate infinite ease-in-out;
  }
  .shine {
    animation: reflect 8s infinite;
  }
  [data-theme="dark"] .night circle {
    animation: shine 2s ease-in-out alternate infinite;
  }
  .stamp {
    animation: press 0.42s backwards;
  }
  .cloud {
    animation: drift 16s infinite alternate ease-in-out;
  }
  .textile path {
    animation: paint 1s backwards;
  }
  .textile > g:first-child > path:nth-child(2) {
    stroke-dasharray: 1200;
    animation: draw 1.4s backwards;
  }
  @keyframes draw {
    from {
      stroke-dashoffset: 1200;
    }
  }
  @keyframes paint {
    from {
      fill-opacity: 0;
      stroke-opacity: 0;
    }
    to {
      fill-opacity: 1;
      stroke-opacity: 1;
    }
  }
  @keyframes reflect {
    from {
      transform: translateX(-110px);
    }
    46%,
    100% {
      transform: translateX(260px);
    }
  }
  @keyframes shine {
    to {
      opacity: 0.16;
      transform: translateY(9px);
    }
  }
  @keyframes drift {
    to {
      transform: translateX(-133px);
    }
  }
  @keyframes sway {
    to {
      transform: rotate(4deg);
    }
  }
  @keyframes bloom {
    from {
      transform: scale(0.2) rotate(-30deg);
      opacity: 0.1;
    }
  }
  @keyframes press {
    from {
      transform: rotate(-20deg) scale(1.4);
      opacity: 0;
    }
  }
}
</style>
