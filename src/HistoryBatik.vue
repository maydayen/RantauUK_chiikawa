<template>
  <!--
    Static batik corak decoration for the History page.
    One absolutely-positioned SVG (single paint layer, no animation):
    corner floral sprays echo the About/Home batik palette
    (jade/teal, gold-ochre, muted red) at low opacity.
  -->
  <svg class="corak" aria-hidden="true">
    <defs>
      <linearGradient id="corak-jade" x2="1" y2=".5">
        <stop stop-color="#0b6b5f" />
        <stop offset=".55" stop-color="#0b887a" />
        <stop offset="1" stop-color="#7fae6e" />
      </linearGradient>
      <linearGradient id="corak-red" x2="0" y2="1">
        <stop stop-color="#93312c" />
        <stop offset="1" stop-color="#c96b3f" />
      </linearGradient>
      <linearGradient id="corak-gold" x2="0" y2="1">
        <stop stop-color="#d8a842" />
        <stop offset="1" stop-color="#c96b3f" />
      </linearGradient>
      <!-- Palm frond -->
      <g id="corak-palm">
        <path d="M0 0Q-96-72 9-196Q74-56 0 0Z" fill="url(#corak-jade)" stroke="#e8d9a8" stroke-width="2.5" />
        <path d="M0 0Q-22-82 9-196" fill="none" stroke="#e8d9a8" stroke-width="2.5" />
        <path
          v-for="n in 8"
          :key="n"
          :d="'M' + (n * n * 0.29 - 3 * n - 2) + ' ' + -n * 15.5 + ' q-19 -11 -24 -31 m25 31 q25 -14 32 -39'"
          fill="none" stroke="#e8d9a8" stroke-width="1.6" opacity=".65"
        />
      </g>
      <!-- Hibiscus bloom -->
      <g id="corak-hibiscus">
        <g v-for="n in 5" :key="n" :transform="'rotate(' + 72 * n + ')'">
          <path
            d="M0 0C-7-27-76-53-46-86Q-50-108-31-106Q-25-121-10-112Q4-133 17-112Q42-120 39-102Q70-86 42-55Z"
            fill="url(#corak-red)" stroke="#e8cf9c" stroke-width="2.5"
          />
          <path
            v-for="j in 6"
            :key="j"
            :d="'M0 0Q' + (j * 4 - 18) + ' -68 ' + (j * 10 - 47) + ' -93'"
            stroke="#e8b581" stroke-width="1.4" opacity=".7" fill="none"
          />
        </g>
        <circle r="15" fill="#7d2530" />
        <path d="M0 0Q-32-44 40-90" stroke="#f0dfae" stroke-width="6" fill="none" />
        <circle v-for="i in 9" :key="i" :cx="i * 5 - 6" :cy="-60 - i * 3.4 + (-1) ** i * 7" r="4" fill="#e0b344" />
      </g>
      <!-- Orchid -->
      <g id="corak-orchid" stroke="#e8cf9c" stroke-width="2.5">
        <path
          v-for="i in 5" :key="i" :transform="'rotate(' + i * 72 + ')'"
          d="M0 0C-33-38-62-79-22-90Q0-107 22-86C58-62 26-38 0 0Z"
          fill="url(#corak-gold)"
        />
        <path v-for="i in 12" :key="i" :transform="'rotate(' + i * 30 + ')'" d="M0 0Q13-18 4-54" fill="none" />
        <path d="M0 6Q-49-36-30 15Q-41 46 0 33Q44 51 26 11Q49-35 0 6" fill="#a04a3c" />
      </g>
      <!-- Small batik bud circle (isometric-style isen motif) -->
      <g id="corak-bud">
        <circle r="26" fill="none" stroke="#b98a3c" stroke-width="2" stroke-dasharray="2 6" />
        <ellipse v-for="j in 6" :key="j" :transform="'rotate(' + 60 * j + ')'" cy="-12" rx="6" ry="10" fill="#0b6b5f" opacity=".85" />
        <circle r="5" fill="#c96b3f" />
      </g>
    </defs>

    <svg class="layer tl" viewBox="-320 -320 640 640" preserveAspectRatio="xMinYMin meet">
      <use href="#corak-hibiscus" transform="translate(-150 -140) rotate(140)" />
      <use href="#corak-palm" transform="translate(-40 -60) rotate(-155)" />
      <use href="#corak-bud" transform="translate(-260 -280)" />
    </svg>
    <svg class="layer tr" viewBox="-320 -320 640 640" preserveAspectRatio="xMaxYMin meet">
      <use href="#corak-orchid" transform="translate(150 -140) rotate(-140)" />
      <use href="#corak-palm" transform="translate(40 -60) rotate(155)" />
      <use href="#corak-bud" transform="translate(260 -280)" />
    </svg>
    <svg class="layer bl" viewBox="-320 -320 640 640" preserveAspectRatio="xMinYMax meet">
      <use href="#corak-orchid" transform="translate(-150 140) rotate(35)" />
      <use href="#corak-palm" transform="translate(-40 60) rotate(25)" />
      <use href="#corak-bud" transform="translate(-260 280)" />
    </svg>
    <svg class="layer br" viewBox="-320 -320 640 640" preserveAspectRatio="xMaxYMax meet">
      <use href="#corak-hibiscus" transform="translate(150 140) rotate(-35)" />
      <use href="#corak-palm" transform="translate(40 60) rotate(-25)" />
      <use href="#corak-bud" transform="translate(260 280)" />
    </svg>
  </svg>
</template>

<style scoped>
.corak {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
  opacity: 0.16;
  /* promote once to its own composited layer: static afterwards,
     never re-painted when the reel above animates */
  transform: translateZ(0);
}
.layer {
  position: absolute;
  width: min(34vw, 460px);
  height: min(34vw, 460px);
  overflow: visible;
}
.tl { top: 0; left: 0; }
.tr { top: 0; right: 0; }
.bl { bottom: 0; left: 0; }
.br { bottom: 0; right: 0; }
</style>
