<script setup>
import { ref, onUnmounted } from "vue";
const dark = ref(document.documentElement.dataset.theme === "dark");
function sync() {
  dark.value = document.documentElement.dataset.theme === "dark";
}
function toggle() {
  window.dispatchEvent(new Event("toggletheme"));
}
window.addEventListener("themechange", sync);
onUnmounted(() => window.removeEventListener("themechange", sync));
</script>
<template>
  <button
    class="theme"
    role="switch"
    aria-label="Dark mode"
    :aria-checked="dark"
    :title="dark ? 'Use light mode' : 'Use dark mode'"
    @click="toggle"
  >
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      aria-hidden="true"
    >
      <g class="day">
        <circle cx="12" cy="12" r="5" />
        <path
          v-for="n in 8"
          :key="n"
          :transform="'rotate(' + n * 45 + ' 12 12)'"
          d="M12 2v2"
        />
      </g>
      <path class="night" d="M20.7 14A9 9 0 0 1 10 3.3 9 9 0 1 0 20.7 14Z" />
    </svg>
  </button>
</template>
<style scoped>
.theme {
  flex: none;
  border-radius: 50%;
  padding: 10px;
  width: 44px;
  height: 44px;
  border: 1px solid currentColor;
  color: var(--ink);
}
.theme:hover {
  background: var(--mint);
}
.day,
.night {
  transform-origin: center;
}
.day,
[aria-checked="true"] .night {
  opacity: 0;
  transform: rotate(-90deg) scale(0.4);
}
[aria-checked="true"] .day {
  opacity: 1;
  transform: none;
}
[aria-checked="true"] {
  color: var(--gold);
}
@media (prefers-reduced-motion: no-preference) {
  .day,
  .night {
    transition:
      opacity 0.35s,
      transform 0.4s;
  }
}
</style>
