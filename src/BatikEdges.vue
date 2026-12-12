<template>
  <svg class="fabric" aria-hidden="true">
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
      <g id="palm" class="leaf" stroke="#ffe9ae">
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
          <path
            d="M0 0C-8-34-95-66-57-107Q-63-135-39-132Q-31-151-12-140Q5-166 21-140Q52-150 49-127Q88-108 53-69Z"
            fill="url(#red-wash)"
            stroke="#ffe2a4"
            stroke-width="3"
          />
          <path
            v-for="j in 8"
            :key="j"
            :d="'M0 0Q' + (j * 5 - 23) + ' -85 ' + (j * 13 - 59) + ' -116'"
            stroke="#ffcb89"
            stroke-width="1.7"
            opacity=".72"
            fill="none"
          />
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
      <g id="bouquet">
        <path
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
        <use href="#palm" transform="translate(63 309) rotate(19)" />
        <use href="#palm" transform="translate(83 352) rotate(71)" />
        <use href="#palm" transform="translate(48 354) rotate(162)" />
        <use href="#palm" transform="translate(110 690) rotate(-24)" />
        <use href="#palm" transform="translate(100 690) rotate(50)" />
        <use href="#palm" transform="translate(18 774) rotate(132)" />
        <use href="#hibiscus" transform="translate(64 340) rotate(23)" />
        <use href="#orchid" transform="translate(168 35) rotate(-29)" />
        <use
          href="#orchid"
          transform="translate(68 693) rotate(15) scale(.86)"
        />
        <use href="#hibiscus" transform="translate(276 899) scale(.82)" />
      </g>
    </defs>
    <svg
      v-for="side in ['left', 'right']"
      :key="side"
      :class="side"
      width="50%"
      height="100%"
      viewBox="0 0 720 900"
      preserveAspectRatio="xMinYMid slice"
    >
      <use href="#bouquet" />
    </svg>
  </svg>
</template>
<style scoped>
.fabric {
  width: 100%;
  height: 100%;
  position: absolute;
  z-index: -4;
  inset: 0;
  pointer-events: none;
}
.right {
  transform-origin: 50% 50%;
  transform: rotate(180deg);
}
@media (prefers-reduced-motion: no-preference) {
  .flower {
    animation: bloom 0.85s 0.12s ease-out backwards;
  }
  .leaf {
    animation: sway 3.6s ease-in-out;
  }
  @keyframes bloom {
    from {
      transform: scale(0.86) rotate(-5deg);
    }
    75% {
      transform: scale(1.015);
    }
  }
  @keyframes sway {
    30% {
      transform: rotate(2.5deg);
    }
    70% {
      transform: rotate(-1.6deg);
    }
  }
}
</style>
