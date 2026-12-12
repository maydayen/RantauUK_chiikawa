<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import Heritage from "../Heritage.vue";
import data from "../../contents.json";
const a = data.about;
const hero = ref(null);
function scrollArt() {
  hero.value?.style.setProperty("--rise", Math.min(14, scrollY * 0.04) + "px");
}
const facts = ref(null);
const progress = ref(1);
let frame, observer;
onMounted(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  window.addEventListener("scroll", scrollArt, { passive: true });
  observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    const start = performance.now();
    function count(time) {
      progress.value =
        1 - (1 - Math.min(1, Math.max(0, time - start) / 850)) ** 3;
      if (progress.value < 1) frame = requestAnimationFrame(count);
    }
    frame = requestAnimationFrame(count);
  });
  observer.observe(facts.value);
});
onUnmounted(() => {
  window.removeEventListener("scroll", scrollArt);
  observer?.disconnect();
  cancelAnimationFrame(frame);
});
function display(value) {
  if (value === "1998" || progress.value === 1) return value;
  return value.replace(/[\d,]+/, (n) =>
    Math.round(Number(n.replaceAll(",", "")) * progress.value).toLocaleString(
      "en-GB",
    ),
  );
}
function tilt(event) {
  if (
    event.pointerType !== "mouse" ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  const el = event.currentTarget;
  const bounds = el.getBoundingClientRect();
  el.style.setProperty(
    "--shift",
    ((event.clientX - bounds.left) / bounds.width - 0.5) * 12 + "px",
  );
}
</script>
<template>
  <section ref="hero" id="home" class="wrap hero" @pointermove="tilt">
    <div class="copy">
      <small><i></i>{{ a.full_name }}</small>
      <h1>Far from home,<br /><em>close at heart.</em></h1>
      <p>{{ a.summary }}</p>
      <div class="actions">
        <RouterLink class="btn red" to="/festival/"
          >{{ a.hero_cta_primary.label }} <span>→</span></RouterLink
        >
        <RouterLink class="link" to="/join/">{{
          a.hero_cta_secondary.label
        }}</RouterLink>
      </div>
    </div>
    <Heritage class="art" />
  </section>
  <div ref="facts" class="dark">
    <div class="wrap stats">
      <div v-for="fact in a.key_facts" :key="fact.label">
        <b
          ><span aria-hidden="true">{{ display(fact.value) }}</span
          ><span class="sr-only">{{ fact.value }}</span></b
        >{{ fact.label }}
      </div>
    </div>
  </div>
</template>
<style scoped>
.hero {
  padding: clamp(25px, 3vw, 60px) 0 48px;
  grid-template-columns: 47% 53%;
}
.hero h1 {
  font-size: clamp(46px, 6.1vw, 85px);
  letter-spacing: -0.055em;
}
.stats {
  font-variant-numeric: tabular-nums;
}
@media (max-width: 760px) {
  .hero {
    grid-template-columns: 100%;
  }
  .hero h1 {
    font-size: clamp(43px, 12vw, 78px);
  }
}

.hero::before {
  mask: none;
  opacity: 0.18;
  background: radial-gradient(currentColor 0.55px, transparent 0.8px) 0 0/5px
    5px;
}
.hero::after {
  background: linear-gradient(90deg, var(--paper) 5%, transparent 90%);
}
.art {
  width: 104%;
  margin-left: -2%;
}
@media (max-width: 760px) {
  .art {
    width: 100%;
    margin: auto;
  }
}
</style>
