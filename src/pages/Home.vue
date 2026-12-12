<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import data from "../../contents.json";
const a = data.about;
const facts = ref(null);
const progress = ref(1);
let frame, observer;
onMounted(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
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
  <section id="home" class="wrap hero" @pointermove="tilt">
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
    <figure>
      <img
        src="/letters.webp"
        width="1200"
        height="960"
        fetchpriority="high"
        alt="Malaysian friends surrounded by London and Kuala Lumpur landmarks, batik, hibiscus and a rhinoceros hornbill"
      />
      <figcaption>Rantau UK <strong>1998</strong> London</figcaption>
    </figure>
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
.hero::before,
.hero::after {
  display: none;
}
.hero h1 {
  font-size: clamp(46px, 6.1vw, 85px);
  letter-spacing: -0.055em;
}
figure {
  position: relative;
  isolation: isolate;
}
figure::before {
  content: "";
  position: absolute;
  inset: 5%;
  background: radial-gradient(ellipse, #daa96c47, transparent 68%);
  z-index: -1;
}
figure img {
  width: 106%;
  height: auto;
  max-width: none;
  filter: drop-shadow(0 6px 4px #36190015);
}
[data-theme="dark"] figure img {
  filter: sepia(0.12) brightness(0.9) drop-shadow(0 0 28px #ffc17120);
}
figcaption {
  position: absolute;
  right: 0;
  bottom: 4%;
  border: 3px double currentColor;
  border-radius: 50%;
  padding: 12px;
  line-height: 1.2;
  font: 700 10px/1.25 monospace;
  text-transform: uppercase;
  letter-spacing: 1.4px;
  color: var(--red);
  text-align: center;
  transform: rotate(-14deg);
  background: var(--paper);
  box-shadow: 0 0 0 4px var(--paper);
}
strong {
  display: block;
  font-size: 18px;
  border-block: 1px solid;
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
  figure img {
    width: 100%;
  }
  figcaption {
    bottom: 0;
  }
}
@media (prefers-reduced-motion: no-preference) {
  figure {
    animation: unfold 0.75s ease-out;
  }
  figure img {
    transform: translateX(var(--shift, 0));
    transition: transform 0.4s ease-out;
  }
  figcaption {
    animation: stamp 0.38s 0.58s backwards;
  }
  @keyframes unfold {
    from {
      opacity: 0;
      transform: translateY(12px) rotate(2deg);
    }
  }
  @keyframes stamp {
    from {
      opacity: 0;
      transform: rotate(-22deg) scale(1.6);
    }
    70% {
      transform: rotate(-14deg) scale(0.94);
    }
  }
}
</style>
