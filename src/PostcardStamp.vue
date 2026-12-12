<script setup>
defineProps({ page: Number });
</script>
<template>
  <svg viewBox="0 0 80 96" aria-hidden="true">
    <rect
      width="80"
      height="96"
      :fill="['#ffe7a4', '#b5d8c7', '#145847', '#872635'][page]"
    />
    <g transform="translate(40 48)">
      <g v-if="page === 0">
        <path d="M-33 37Q-29 5 6 11Q24 8 35 31Q9 36 0 21Z" fill="#206551" />
        <path
          v-for="n in 5"
          :key="n"
          :transform="'rotate(' + n * 72 + ')'"
          d="M0 0C-16-9-28-39-8-32Q-3-42 10-32Q30-32 0 0"
          fill="#c83021"
          stroke="#ff8550"
        />
        <path
          d="M0 0Q9-21 29-24"
          stroke="#ffcf44"
          fill="none"
          stroke-width="4"
        />
      </g>
      <g v-else-if="page === 1">
        <path
          d="M-37 48Q-43 23-25 8C-32-29 6-36 9-14L7 2L-2 13L21 48Z"
          fill="#1b2032"
        />
        <path d="M2-12Q29-19 37 11Q17-5 2 1" fill="#ffdc79" />
        <path d="M-3-11Q-18-21 9-25Q22-29 17-41Q38-16-3-11" fill="#e86124" />
        <circle cx="-8" cy="-7" r="6" fill="#f49533" />
        <circle cx="-7" cy="-7" r="3" />
      </g>
      <g v-else-if="page === 2">
        <g v-for="i in 5" :key="i" :transform="'rotate(' + i * 72 + ')'">
          <path d="M0 0C-60-50 56-56 0 0" fill="#d04629" stroke="#f98b54" />
          <circle
            v-for="j in 9"
            :key="j"
            :cx="((j * 5) % 19) - 9"
            :cy="-19 - ((j * 7) % 14)"
            r="1.6"
            fill="#ffcc8d"
          />
        </g>
        <circle r="16" fill="#ec9160" />
        <circle r="11" fill="#71231d" />
        <circle r="5" fill="#ee9652" />
      </g>
      <g v-else stroke="#f9cb72" fill="#157469" stroke-width="2">
        <g v-for="i in 8" :key="i" :transform="'rotate(' + 45 * i + ')'">
          <path d="M0 0L-9-17L-5-25H-3V-32L0-37L3-32V-25H5L9-17Z" />
          <path d="M0-7L-4-19L0-24L4-19Z" fill="#ffca5e" />
        </g>
        <path d="M0-13L13 0L0 13L-13 0Z" fill="#a4382a" />
        <path d="M-40-41H40M-40 41H40" stroke-dasharray="4 3" />
      </g>
    </g>
  </svg>
</template>
