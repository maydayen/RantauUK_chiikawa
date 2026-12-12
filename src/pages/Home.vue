<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import Heritage from "../Heritage.vue";
import data from "../../contents.json";
const a = data.about;
const hero = ref(null);
const trip = ref(0),
  look = ref(0),
  away = ref(false),
  paused = ref(false);
const festival = data.flagship_event;
let visible, motion, scrollFrame;
function scrollArt() {
  if (scrollFrame) return;
  scrollFrame = requestAnimationFrame(() => {
    scrollFrame = 0;
    const rect = hero.value.getBoundingClientRect();
    const value = Math.max(
      0,
      Math.min(1, (120 - rect.top) / (rect.height * 0.64)),
    );
    trip.value = motion.matches || paused.value ? Number(value > 0.52) : value;
  });
}
const facts = ref(null);
const progress = ref(1);
let frame, observer;
onMounted(() => {
  motion = matchMedia("(prefers-reduced-motion: reduce)");
  visible = new IntersectionObserver(
    ([entry]) => (away.value = !entry.isIntersecting),
  );
  visible.observe(hero.value.querySelector(".stage"));
  scrollArt();
  window.addEventListener("scroll", scrollArt, { passive: true });
  window.addEventListener("resize", scrollArt);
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
  window.removeEventListener("scroll", scrollArt);
  visible.disconnect();
  window.removeEventListener("resize", scrollArt);
  cancelAnimationFrame(scrollFrame);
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
  if (paused.value || away.value) return;
  look.value = Math.round((event.clientY / innerHeight - 0.5) * 14);
  const el = event.currentTarget;
  const bounds = el.getBoundingClientRect();
  el.style.setProperty(
    "--shift",
    ((event.clientX - bounds.left) / bounds.width - 0.5) * 12 + "px",
  );
}
</script>
<template>
  <div class="paper">
    <div
      ref="hero"
      id="home"
      class="wrap route"
      :class="{ still: paused || away }"
      @pointermove="tilt"
    >
      <div class="narrative">
        <div class="intro">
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
          <a
            class="scroll"
            href="#journey"
            @click.prevent="hero.querySelector('#journey').scrollIntoView()"
            >Follow the journey ↓</a
          >
        </div>
        <div class="chapter" id="journey">
          <small>Malaysia to Britain</small>
          <h2>The journey of <em>anak rantau</em></h2>
          <p>{{ a.name_meaning }}</p>
          <RouterLink class="link" to="/history/">Read our story →</RouterLink>
        </div>
        <div class="chapter">
          <small>London · Since {{ a.founded }}</small>
          <h2>A home away from <em>home.</em></h2>
          <p>{{ a.description }}</p>
          <RouterLink class="link" to="/about/"
            >Explore our chapters →</RouterLink
          >
        </div>
      </div>
      <div class="stage">
        <Heritage :progress="trip" :look="look" />
        <button
          class="pause"
          :aria-pressed="paused"
          @click="
            paused = !paused;
            scrollArt();
          "
        >
          {{ paused ? "Resume motion" : "Pause motion" }}
        </button>
      </div>
    </div>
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

    <section class="wrap dispatch">
      <div>
        <small>Community voices</small>
        <blockquote>
          “{{ data.optional_extras.testimonials[0].quote }}”<cite
            >{{ data.optional_extras.testimonials[0].name }} ·
            {{ data.optional_extras.testimonials[0].context }}</cite
          >
        </blockquote>
        <RouterLink class="link" to="/committee/"
          >Meet our volunteers →</RouterLink
        >
      </div>
      <div>
        <small>{{ festival.dates.display }}</small>
        <h2>{{ festival.name }}</h2>
        <p>{{ festival.tagline }}</p>
        <RouterLink class="link" to="/festival/"
          >Plan your festival weekend →</RouterLink
        >
      </div>
    </section>
    <div class="invite">
      <h2>Join Rantau UK</h2>
      <p>{{ data.optional_extras.get_involved[0].body }}</p>
      <RouterLink class="btn red" to="/join/">Become a member →</RouterLink>
    </div>
  </div>
</template>
<style scoped>
.paper {
  background:
    url("/paper.svg") repeat,
    var(--paper);
}
.route,
.dispatch {
  display: grid;
  grid-template-columns: 46% 54%;
  align-items: start;
}
.intro,
.chapter {
  min-height: clamp(480px, 75svh, 890px);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  padding: 32px 0;
}
.chapter {
  border-top: 1px solid #ab834577;
}
.copy h1 {
  font-size: clamp(44px, 6.15vw, 86px);
  letter-spacing: -0.056em;
  line-height: 1.02;
}
.route p {
  max-width: 48ch;
  font-size: clamp(16px, 1.3vw, 19px);
}
.stage {
  position: sticky;
  top: 125px;
  align-self: start;
  display: grid;
  align-content: center;
  min-height: min(75svh, 830px);
}
.pause,
.scroll {
  font-size: 14px;
  text-decoration: underline;
  text-underline-offset: 4px;
  padding: 10px 0;
}
.pause {
  justify-self: center;
}
.scroll {
  margin-top: 24px;
}
.stats {
  font-variant-numeric: tabular-nums;
}
.dispatch {
  gap: 8%;
  grid-template-columns: 46% 46%;
}
.invite {
  text-align: center;
  background: var(--mint);
  padding: 44px 5% 72px;
}
.invite a {
  display: inline-flex;
}
.still :deep(*) {
  animation-play-state: paused !important;
}
@media (max-width: 760px) {
  .route,
  .dispatch {
    display: block;
  }
  .route {
    display: flex;
    flex-direction: column;
  }
  .narrative,
  .intro {
    display: contents;
  }
  .copy {
    order: -2;
    padding-top: 22px;
  }
  .copy h1 {
    font-size: clamp(42px, 12vw, 76px);
  }
  .scroll {
    order: -1;
    margin: 0;
  }
  .stage {
    order: 0;
    width: 100%;
    min-height: 0;
    top: 101px;
    background: url(/paper.svg), var(--paper);
    z-index: 1;
    padding-bottom: 5px;
  }
  .stage :deep(svg) {
    max-height: 34svh;
  }
  .stage :deep(span) {
    font-size: 13px;
  }
  .pause {
    padding: 4px;
  }
  .chapter {
    order: 1;
    min-height: 60svh;
    padding: 42px 0 90px;
    scroll-margin-top: 43svh;
  }
  .dispatch > div + div {
    margin-top: 40px;
  }
}
@media (max-height: 580px) {
  .stage {
    position: relative;
    top: auto;
  }
}
@media (prefers-reduced-motion: reduce) {
  .pause {
    display: none;
  }
  .route :deep(*) {
    animation: none !important;
    transition: none !important;
  }
}
</style>
