<script setup>
import { ref, onMounted, onUnmounted, nextTick, useId } from "vue";
import Postage from "./Postage.vue";
defineProps({ title: String, page: Number });
const opened = ref(false),
  letter = ref(),
  cover = ref(),
  heading = ref();
const id = useId();
let observer;
function reveal() {
  if (opened.value) return;
  const focused = document.activeElement === cover.value;
  opened.value = true;
  observer?.disconnect();
  if (focused) nextTick(() => heading.value.focus({ preventScroll: true }));
}
onMounted(() => {
  if (!window.IntersectionObserver) return reveal();
  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) reveal();
    },
    { rootMargin: "0px 0px -32% 0px" },
  );
  observer.observe(letter.value);
});
onUnmounted(() => observer?.disconnect());
</script>
<template>
  <article class="letter" ref="letter" :class="{ opened }" :aria-label="title">
    <div class="paper" :id="id" :inert="!opened">
      <Postage :page="page" class="illustration" />
      <div class="copy">
        <h2 ref="heading" tabindex="-1">{{ title }}</h2>
        <slot />
      </div>
    </div>
    <button
      class="cover"
      ref="cover"
      type="button"
      :aria-label="'Open letter — ' + title"
      :aria-controls="id"
      :disabled="opened"
      :aria-hidden="opened"
      @click="reveal"
    >
      <span class="lid"></span>
      <span class="seal"
        ><img src="/mark.svg" alt="" width="44" height="44"
      /></span>
      <span class="address">{{ title }}</span>
    </button>
  </article>
</template>
<style scoped>
.letter {
  position: relative;
  isolation: isolate;
  perspective: 1100px;
  border: 0;
  border-radius: 5px;
  padding: clamp(8px, 1vw, 14px);
  background: repeating-linear-gradient(
    120deg,
    #ae3f2d 0 14px,
    #fff2d6 14px 34px,
    #244e65 34px 48px,
    #fff2d6 48px 68px
  );
  box-shadow:
    0 12px 32px #53371b33,
    0 2px 3px #70431544;
}
.paper {
  display: grid;
  grid-template-columns: 39% 61%;
  align-items: center;
  padding: clamp(36px, 5vw, 68px) 5%;
  min-height: clamp(410px, 36vw, 550px);
  background: url(/paper.svg), #fff9e9;
  box-shadow: inset 0 0 25px #9e6c251c;
}
.illustration {
  width: 75%;
  max-width: 255px;
  transform: rotate(-6deg);
  margin-right: 8%;
}
.copy {
  border-left: 1px solid #96643c70;
  padding: 12px 0 12px 10%;
  min-width: 0;
}
h2 {
  font: normal clamp(32px, 3.4vw, 50px)/1.05 Georgia;
  letter-spacing: -0.04em;
  color: #95341f;
  margin: 0 0 18px;
  text-wrap: balance;
}
.cover {
  position: absolute;
  inset: clamp(8px, 1vw, 14px);
  background: url(/paper.svg), linear-gradient(145deg, #f9e7bd, #dec094);
  overflow: hidden;
  cursor: pointer;
  perspective: 950px;
}
.cover:focus-visible {
  outline: 4px solid #153d35;
  outline-offset: 3px;
}
.cover:before,
.lid {
  content: "";
  position: absolute;
  inset: 0;
  background: url(/paper.svg), linear-gradient(#fff1cc, #ead2a3);
  clip-path: polygon(0 100%, 50% 38%, 100% 100%);
}
.lid {
  background:
    url(/paper.svg), linear-gradient(#fff6de, #efd19d 52%, #926544 52%);
  clip-path: polygon(0 0, 100% 0, 100% 4%, 50% 53%, 0 4%);
  transform-origin: top;
}
.seal {
  position: absolute;
  top: 48%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: grid;
  place-items: center;
  width: 74px;
  height: 74px;
  border-radius: 47% 52% 45% 51%;
  background: #972f20;
  box-shadow:
    0 4px 6px #58201655,
    inset 0 0 0 5px #b64128,
    inset 0 0 0 7px #782215;
}
.address {
  position: absolute;
  top: 65%;
  left: 8%;
  right: 8%;
  font: italic clamp(23px, 3vw, 40px)/1.1 Georgia;
  color: #16483f;
}
.opened .cover {
  visibility: hidden;
  pointer-events: none;
}
@media (max-width: 800px) {
  .paper {
    grid-template-columns: 100%;
    padding: 28px 7%;
  }
  .illustration {
    width: clamp(124px, 33vw, 175px);
    margin: 0 0 26px;
  }
  .copy {
    padding: 22px 0 0;
    border: 0;
    border-top: 1px solid #96643c70;
  }
  h2 {
    font-size: clamp(26px, 6vw, 36px);
  }
}
@media (prefers-reduced-motion: no-preference) {
  .cover {
    transition:
      opacity 0.22s 0.17s,
      visibility 0s 0.4s;
  }
  .seal {
    transition: scale 0.2s;
    transform-origin: 0 0;
  }
  .cover:hover .seal {
    scale: 1.07;
  }
  .lid {
    transition: transform 0.42s ease-out;
  }
  .opened .lid {
    transform: rotateX(156deg);
  }
  .opened .cover {
    opacity: 0;
  }
  .opened .paper {
    animation: unfold 0.5s ease-out;
  }
  @keyframes unfold {
    from {
      transform: translateY(16px) rotate(-0.7deg);
    }
  }
}
</style>
