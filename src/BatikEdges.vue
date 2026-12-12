<script setup>
import { onMounted, onUnmounted, ref } from "vue";

const fabric = ref(null);
let cleanup;
onMounted(() => {
  const el = fabric.value;
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  const fine = matchMedia("(hover: hover) and (pointer: fine)");
  let visible = true;
  let frame = 0;
  let x = 0,
    y = 0;

  function paint() {
    frame = 0;
    const progress = Math.min(
      1,
      Math.max(0, window.scrollY / window.innerHeight),
    );
    el.style.setProperty("--dx", x * 6 + "px");
    el.style.setProperty("--dy", y * 4 - progress * 14 + "px");
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(paint);
  }

  function move(event) {
    if (event.pointerType !== "mouse") return;
    x = (event.clientX * 2) / window.innerWidth - 1;
    y = (event.clientY * 2) / window.innerHeight - 1;
    schedule();
  }

  function reset() {
    x = y = 0;
    schedule();
  }

  function stop() {
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("pointermove", move);
    document.removeEventListener("pointerleave", reset);
    cancelAnimationFrame(frame);
    frame = 0;
  }

  function sync() {
    stop();
    const running = visible && !document.hidden && motion.matches;
    el.classList.toggle("paused", !running);
    if (!running) return;
    window.addEventListener("scroll", schedule, { passive: true });
    if (fine.matches) {
      window.addEventListener("pointermove", move, { passive: true });
      document.addEventListener("pointerleave", reset);
    }
    reset();
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  observer.observe(el);
  document.addEventListener("visibilitychange", sync);
  motion.addEventListener("change", sync);
  fine.addEventListener("change", sync);
  sync();
  cleanup = () => {
    stop();
    observer.disconnect();
    document.removeEventListener("visibilitychange", sync);
    motion.removeEventListener("change", sync);
    fine.removeEventListener("change", sync);
  };
});
onUnmounted(() => cleanup?.());
</script>
<template>
  <div class="fabric" ref="fabric" aria-hidden="true">
    <svg width="0" height="0" style="position: absolute">
      <defs>
        <radialGradient id="red-wash" cx=".4" cy="1" r="1">
          <stop stop-color="#931332" />
          <stop offset=".55" stop-color="#e14424" />
          <stop offset="1" stop-color="#ff9856" />
        </radialGradient>
        <linearGradient id="jade" x2="1" y2=".5">
          <stop stop-color="#093d3d" />
          <stop offset=".55" stop-color="#0b887a" />
          <stop offset="1" stop-color="#83b971" />
        </linearGradient>
        <linearGradient id="ochre" x2="0" y2="1">
          <stop stop-color="#ffce5f" />
          <stop offset="1" stop-color="#e76b39" />
        </linearGradient>
        <g id="palm" stroke="#ffe9ae">
          <path
            d="M0 0Q-120-89 11-245Q92-69 0 0Z"
            fill="url(#jade)"
            stroke-width="3"
          />
          <path d="M0 0Q-28-102 11-245" fill="none" stroke-width="3" />
          <path
            v-for="n in 9"
            :key="n"
            :d="
              'M' +
              (n * n * 0.31 - 3 * n - 3) +
              ' ' +
              -n * 19 +
              ' q-23 -14 -30 -39 m31 39 q31 -18 40 -49'
            "
            fill="none"
            opacity=".69"
          />
        </g>
        <g id="hibiscus" class="flower">
          <g v-for="n in 5" :key="n" :transform="'rotate(' + 72 * n + ')'">
            <g class="petal" :style="{ animationDelay: n * 70 + 'ms' }">
              <path
                d="M0 0C-8-34-95-66-57-107Q-63-135-39-132Q-31-151-12-140Q5-166 21-140Q52-150 49-127Q88-108 53-69Z"
                fill="url(#red-wash)"
                stroke="#ffe2a4"
                stroke-width="3"
              />
              <path
                d="M0 0Q-18 -85 -46 -116 M0 0Q-13 -85 -33 -116 M0 0Q-8 -85 -20 -116 M0 0Q-3 -85 -7 -116 M0 0Q2 -85 6 -116 M0 0Q7 -85 19 -116 M0 0Q12 -85 32 -116 M0 0Q17 -85 45 -116"
                stroke="#ffcb89"
                stroke-width="1.7"
                opacity=".72"
                fill="none"
              />
            </g>
          </g>
          <circle r="19" fill="#931932" />
          <path
            d="M0 0Q-40-55 50-112"
            stroke="#fff1b1"
            stroke-width="8"
            fill="none"
          />
          <circle
            v-for="i in 12"
            :key="i"
            :cx="i * 5 - 8"
            :cy="-76 - i * 3.5 + (-1) ** i * 9"
            r="5"
            fill="#ffcd3a"
          />
        </g>
        <g id="orchid" stroke="#ffe7a8" stroke-width="3">
          <path
            v-for="i in 5"
            :key="i"
            :transform="'rotate(' + i * 72 + ')'"
            d="M0 0C-41-47-78-99-28-113Q0-134 28-107C73-78 32-47 0 0Z"
            fill="url(#ochre)"
          />
          <path
            v-for="i in 15"
            :key="i"
            :transform="'rotate(' + i * 24 + ')'"
            d="M0 0Q16-22 5-67"
            fill="none"
          />
          <path
            d="M0 7Q-61-45-37 19Q-51 58 0 41Q55 64 32 14Q61-44 0 7"
            fill="#ab3143"
          />
        </g>
        <g id="stems">
          <path
            class="vine"
            pathLength="1"
            d="M-24 62C86 210 393 137 241 20S-80 224 133 462S364 630 126 856"
            stroke="#d89e42"
            stroke-width="5"
            fill="none"
          />
          <path
            d="M-35 526Q320 202 114-24M38 900Q247 656 58 429"
            stroke="#fff0ba"
            stroke-dasharray="2 12"
            stroke-linecap="round"
            stroke-width="6"
            fill="none"
          />
          <path
            class="vine"
            pathLength="1"
            d="M5 775C189 750 246 538 125 496C14 457 9 586 74 573C113 564 99 517 72 537M56 307C12 227 63 134 134 186S96 289 90 229"
            fill="none"
            stroke="#fff2bf"
            stroke-width="3"
            stroke-linecap="round"
          />
          <g
            v-for="(pose, i) in [
              [63, 309, 19],
              [83, 352, 71],
              [48, 354, 162],
              [110, 690, -24],
              [100, 690, 50],
              [18, 774, 132],
            ]"
            :key="i"
            :transform="`translate(${pose[0]} ${pose[1]}) rotate(${pose[2]})`"
          >
            <use
              href="#palm"
              class="frond"
              :style="{ animationDelay: i * 120 + 'ms' }"
            />
          </g>
        </g>
        <g id="blooms">
          <use href="#hibiscus" transform="translate(64 340) rotate(23)" />
          <use href="#orchid" transform="translate(168 35) rotate(-29)" />
          <use
            href="#orchid"
            transform="translate(68 693) rotate(15) scale(.86)"
          />
          <use href="#hibiscus" transform="translate(276 899) scale(.82)" />
        </g>
      </defs>
    </svg>
    <div v-for="side in ['left', 'right']" :key="side" :class="['edge', side]">
      <svg
        v-for="layer in ['stems', 'blooms']"
        :key="layer"
        :class="layer"
        viewBox="0 0 720 900"
        preserveAspectRatio="xMinYMid slice"
      >
        <use :href="'#' + layer" />
      </svg>
    </div>
  </div>
</template>
<style scoped>
.fabric {
  position: absolute;
  inset: 0;
  overflow: clip;
  pointer-events: none;
}
.edge,
.edge svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.edge {
  width: 50%;
}
.edge svg {
  overflow: visible;
}
@media (min-width: 768px) and (max-aspect-ratio: 1/1) {
  .edge {
    mask-image: linear-gradient(90deg, black 65%, transparent 100%);
  }
}
.right {
  left: 50%;
  transform: rotate(180deg);
}
@media (max-width: 767px) {
  .fabric {
    background: linear-gradient(90deg, transparent, #fff5de 84%);
  }
  .right {
    display: none;
  }
  .left {
    width: 100%;
    mask-image: linear-gradient(90deg, black 4%, #0009 32%, transparent 75%);
  }
}
@media (prefers-reduced-motion: no-preference) {
  .edge svg {
    transition: transform 0.32s ease-out;
  }
  .stems {
    transform: translate3d(
      calc(var(--dx, 0px) * 0.4),
      calc(var(--dy, 0px) * 0.45),
      0
    );
  }
  .blooms {
    transform: translate3d(var(--dx, 0px), var(--dy, 0px), 0);
  }
  .vine {
    stroke-dasharray: 1;
    animation: draw 1.45s ease-out backwards;
  }
  .petal {
    animation: bloom 1.15s cubic-bezier(0.24, 0.75, 0.28, 1) backwards;
  }
  .frond {
    animation: sway 4s ease-in-out;
  }
  .paused :is(.vine, .petal, .frond) {
    animation-play-state: paused;
  }
  /* Keep the two moving fabric layers on phones without repainting
     every repeated SVG petal and vine during navigation. */
  @media (max-width: 767px) {
    .vine, .petal, .frond {
      animation: none;
    }
  }
  @keyframes draw {
    from {
      stroke-dashoffset: 1;
    }
  }
  @keyframes bloom {
    from {
      transform: rotate(-6deg) scale(0.78);
    }
    75% {
      transform: rotate(1deg) scale(1.025);
    }
  }
  @keyframes sway {
    30% {
      transform: rotate(2.5deg);
    }
    72% {
      transform: rotate(-1.8deg);
    }
  }
}
@media (max-width: 767px) and (prefers-reduced-motion: no-preference) {
  .blooms {
    transform: translateY(calc(var(--dy, 0px) * 0.42));
  }
  .stems {
    transform: none;
  }
}
</style>
