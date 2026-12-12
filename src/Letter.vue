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
      ><span class="flap"></span
      ><img src="/mark.svg" width="19" height="19" alt=""
    /></span>
    <span>{{ opened ? "Read letter" : "Open letter" }} ↓</span>
  </button>
</template>
<style scoped>
.letter {
  grid-column: 1/-1;
  justify-self: center;
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 18px 0 0;
  padding: 5px 10px;
  color: #18473f;
  font: bold 15px Georgia;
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
  width: 72px;
  height: 46px;
  background: url(/paper.svg), #e2bc82;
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
  background: url(/paper.svg), linear-gradient(#ffeabe, #edc488);
  clip-path: polygon(0 100%, 50% 33%, 100% 100%);
}
.flap {
  background: url(/paper.svg), linear-gradient(#fff0c9, #f7dba3);
  clip-path: polygon(0 0, 100% 0, 100% 7%, 50% 64%, 0 7%);
  transform-origin: top;
}
.mail img {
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
  .letter:hover .mail {
    transform: rotate(0deg) translateY(-2px);
  }
}
</style>
