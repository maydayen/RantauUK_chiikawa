<script setup>
defineProps({ opened: Boolean });
defineEmits(["read"]);
</script>
<template>
  <button
    class="letter"
    :class="{ opened }"
    aria-controls="letters"
    :aria-expanded="opened"
    @click="$emit('read')"
  >
    <span class="mail" aria-hidden="true"
      ><span class="note"></span><span class="flap"></span
      ><span class="wax"
        ><svg viewBox="-25 -25 50 50" width="22" height="22">
          <g v-for="n in 5" :key="n" :transform="'rotate(' + n * 72 + ')'">
            <path
              d="M0 0C-17 -9 -9 -23 0 -20C10 -23 15 -9 0 0"
              fill="#ffbc7c"
            />
          </g>
          <path d="M0 0L11 -11" stroke="#ffdb8a" stroke-width="3" />
          <circle r="4" fill="#96271a" />
          <circle cx="11" cy="-11" r="3" fill="#ffdb8a" /></svg></span
    ></span>
    <span>Explore Rantau UK <span aria-hidden="true">↓</span></span>
  </button>
</template>
<style scoped>
.letter {
  background: transparent;
  border: 0;
  cursor: pointer;
  grid-column: 1/-1;
  justify-self: center;
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 18px 0 0;
  padding: 5px 10px;
  color: #18473f;
  font: bold 15px/1.4 Arial, sans-serif;
}
@media (max-width: 510px) {
  .letter {
    gap: 10px;
    padding-inline: 0;
    font-size: 14px;
  }
  .letter .mail {
    width: 60px;
    height: 40px;
  }
}
.letter:focus-visible {
  outline: 3px solid var(--ink);
  outline-offset: 4px;
}
.letter:hover,
.letter:focus-visible {
  color: #a43122;
  text-decoration: underline;
  text-underline-offset: 4px;
}
.mail {
  position: relative;
  display: grid;
  place-items: center;
  isolation: isolate;
  width: 80px;
  height: 50px;
  background:
    url(/paper.svg), linear-gradient(148deg, #b57b3d 0 48%, #e2bc82 49%);
  box-shadow: 0 3px 5px #74431444;
  transform: rotate(-5deg);
  perspective: 220px;
  border-radius: 3px;
}
.mail:before,
.flap {
  content: "";
  position: absolute;
  inset: 0;
  background:
    url(/paper.svg), linear-gradient(#ab7036 35%, #ffeabe 37%, #edc488);
  clip-path: polygon(0 100%, 50% 33%, 100% 100%);
}
.flap {
  background:
    url(/paper.svg), linear-gradient(#fff0c9, #f7dba3 59%, #ad753d 63%);
  clip-path: polygon(0 0, 100% 0, 100% 7%, 50% 64%, 0 7%);
  transform-origin: top;
}
.wax {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 48% 53% 46% 51%;
  background: radial-gradient(at 32% 25%, #d24c32, #8c2114);
  box-shadow:
    0 2px 3px #6a320969,
    inset 0 0 0 2px #bb4227,
    inset 0 0 0 3px #862512;
  position: relative;
  top: 3px;
}
.opened .flap {
  transform: rotateX(155deg);
}
@media (prefers-reduced-motion: no-preference) {
  .flap,
  .mail {
    transition: transform 0.32s ease-out;
  }
  .letter:not(.opened):is(:hover, :focus-visible) .flap {
    transform: perspective(180px) rotateX(42deg);
  }
  .letter:hover .mail {
    transform: rotate(0deg) translateY(-2px);
  }
}
.note {
  position: absolute;
  inset: 7px 8px 4px;
  background: repeating-linear-gradient(#fff8da 0 6px, #dab996 6px 7px);
  border: 2px solid #fff8da;
  box-shadow: 0 1px 4px #522f1522;
}
.mail:before {
  z-index: 1;
}
.flap {
  z-index: 2;
  backface-visibility: hidden;
}
.wax {
  z-index: 3;
}
.opened .note {
  transform: translateY(-17px) rotate(4deg);
}
.opened .wax {
  transform: translateY(8px) scale(0.83);
}
@media (prefers-reduced-motion: no-preference) {
  .note {
    transition: transform 0.35s 0.14s ease-out;
  }
  .wax {
    transition: transform 0.23s;
  }
}
</style>
