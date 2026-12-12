<script setup>
defineProps({ page: Number, uid: String });
</script>
<template>
  <g stroke-linejoin="round" stroke-linecap="round">
    <circle
      cx="195"
      cy="210"
      r="150"
      fill="#ffdb8b"
      stroke="#fff0b4"
      stroke-width="5"
    />
    <circle
      cx="195"
      cy="210"
      r="138"
      fill="none"
      stroke="#b56e39"
      stroke-dasharray="2 7"
      stroke-width="3"
    />
    <!-- A wax-resist hibiscus -->
    <g v-if="page === 1" transform="translate(195 211)">
      <g class="moving">
        <g v-for="i in 5" :key="i" :transform="'rotate(' + i * 72 + ')'">
          <path
            d="M0 0C-34-20-100-91-63-111Q-57-145-27-137Q-8-162 17-143Q58-152 62-121C93-88 35-9 0 0"
            :fill="`url(#${uid}-bloom)`"
            stroke="#ffdeb1"
            stroke-width="3"
          />
          <path
            v-for="x in [-2, -1, 0, 1, 2]"
            :key="x"
            :d="'M0 -9 Q' + x * 8 + ' -58 ' + x * 23 + ' -111'"
            fill="none"
            stroke="#ffbb89"
            stroke-width="2"
          />
        </g>
        <circle r="23" fill="#831839" />
        <path
          d="M0 0 Q35-70 106-77"
          fill="none"
          stroke="#ffdd83"
          stroke-width="8"
        />
        <circle
          v-for="i in 8"
          :key="i"
          :cx="60 + i * 6"
          :cy="-60 - i * 2 + (i % 2 ? 6 : -8)"
          r="6"
          fill="#ffd556"
        />
      </g>
    </g>
    <!-- London clock tower -->
    <g v-else-if="page === 2" fill="#bb633e" stroke="#572d32" stroke-width="4">
      <path d="M135 375V172H255V375" fill="#dc8943" />
      <path
        d="M121 170L149 118H241L269 170Z M148 118L195 28L242 118Z"
        fill="#244656"
      />
      <path d="M195 12V36M150 115H240M130 275H260" stroke-width="9" />
      <path
        v-for="x in 6"
        :key="x"
        :transform="'translate(' + (124 + x * 20) + ' 0)'"
        d="M-5 373V301L0 290L5 301V373"
        fill="#244656"
      />
      <circle cx="195" cy="222" r="47" fill="#fff2d1" />
      <path
        v-for="i in 12"
        :key="i"
        :transform="'rotate(' + i * 30 + ' 195 222)'"
        d="M195 181v6"
      />
      <path d="M195 222L173 206" stroke-width="7" />
      <path class="moving" d="M195 222V190" stroke-width="5" />
    </g>
    <!-- Petronas towers -->
    <g v-else-if="page === 3" stroke="#173f50" stroke-width="3">
      <path d="M130 223H260V240H130ZM140 282L195 240L250 282" fill="#eae4bd" />
      <g v-for="x in [131, 259]" :key="x" :transform="'translate(' + x + ' 0)'">
        <path
          d="M-51 378V290H-44V205H-35V147H-27V113H-17L0 50L17 113H27V147H35V205H44V290H51V378Z"
          fill="#72aaa8"
        />
        <path d="M0 23V55M-9 94V376" stroke="#fff8d9" stroke-width="6" />
        <path
          v-for="i in 25"
          :key="i"
          :d="
            'M-' +
            (14 + Math.min(38, Math.floor(i / 4) * 8)) +
            ' ' +
            (98 + i * 11) +
            'h' +
            (28 + Math.min(38, Math.floor(i / 4) * 8) * 2)
          "
          stroke-width="5"
        />
        <path
          class="moving"
          d="M0 13L4 26L18 30L4 34L0 48L-4 34L-18 30L-4 26Z"
          fill="#fff7cd"
          stroke="none"
        />
      </g>
    </g>
    <!-- Seven flowers growing on one stem -->
    <g v-else>
      <path
        d="M189 381Q169 266 201 103M186 317Q210 252 278 266M185 274Q153 224 105 230M186 213Q222 170 285 169M188 183Q154 134 115 140M185 343Q150 310 123 312M190 356Q241 313 273 332"
        stroke="#165345"
        stroke-width="9"
        fill="none" />
      <g
        v-for="(point, i) in [
          '201 98',
          '275 263',
          '106 229',
          '283 170',
          '116 143',
          '121 313',
          '275 333',
        ]"
        :key="point"
        :transform="'translate(' + point + ')'"
      >
        <g class="moving" :style="{ transitionDelay: i * 25 + 'ms' }">
          <ellipse
            v-for="j in 5"
            :key="j"
            :transform="'rotate(' + 72 * j + ')'"
            cy="-19"
            rx="15"
            ry="22"
            :fill="i % 2 ? '#b52f42' : '#ef5933'"
            stroke="#ffe6aa"
            stroke-width="2"
          />
          <circle r="10" fill="#ffd360" /> </g></g
    ></g>
  </g>
</template>
<style scoped>
.moving {
  transform-origin: 0 0;
  transition: transform 450ms ease;
}
path.moving {
  transform-origin: 195px 222px;
}
path.moving[fill] {
  transform-origin: 0 30px;
}
@media (prefers-reduced-motion: no-preference) {
  .active .moving {
    transform: rotate(16deg);
  }
  .active path.moving {
    transform: rotate(60deg);
  }
  .active path.moving[fill] {
    transform: scale(1.55);
  }
}
</style>
