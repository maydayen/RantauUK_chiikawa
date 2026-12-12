<script setup>
import { ref } from "vue";
import data from "../../contents.json";

const c = data.committee;

// Each of the 8 committee members is paired with its matching gold line-art front stamp and full-colour heritage back stamp
const memberStamps = [
  {
    front: "/committee/front-harimau.webp",
    back: "/committee/harimau.webp",
    label: "Harimau Malaya",
  },
  {
    front: "/committee/front-tapir.webp",
    back: "/committee/tapir.webp",
    label: "Tapir Malaya",
  },
  {
    front: "/committee/front-kapal-layar.webp",
    back: "/committee/kapal-layar.webp",
    label: "Kapal Layar",
  },
  {
    front: "/committee/front-wau-bulan.webp",
    back: "/committee/wau-bulan.webp",
    label: "Wau Bulan",
  },
  {
    front: "/committee/front-rafflesia.webp",
    back: "/committee/rafflesia.webp",
    label: "Bunga Rafflesia",
  },
  {
    front: "/committee/front-monyet.webp",
    back: "/committee/monyet.webp",
    label: "Monyet",
  },
  {
    front: "/committee/front-christ-church.webp",
    back: "/committee/christ-church.webp",
    label: "Christ Church Melaka",
  },
  {
    front: "/committee/front-kenyalang.webp",
    back: "/committee/kenyalang.webp",
    label: "Burung Kenyalang",
  },
];

const flipped = ref(c.members.map(() => false));

const requested = ref(new Set());

function toggleFlip(idx) {
  requested.value.add(idx);
  flipped.value[idx] = !flipped.value[idx];
}
</script>

<template>
  <section id="committee" class="committee-page">
    <div class="wrap">
      <div class="stamp-sheet">
        <!-- Decorative gold batik corner flourishes -->
        <svg class="sheet-corner tl" viewBox="0 0 90 90" fill="none" aria-hidden="true">
          <path d="M8 82 C8 38, 38 8, 82 8" stroke="#c5a15e" stroke-width="1.8" />
          <path d="M18 68 C22 42, 42 22, 68 18" stroke="#c5a15e" stroke-width="1.2" opacity="0.75" />
          <circle cx="24" cy="24" r="4" fill="#c5a15e" />
          <path d="M24 12 C28 18 28 22 24 24 C20 22 20 18 24 12 Z M12 24 C18 20 22 20 24 24 C22 28 18 28 12 24 Z" fill="#c5a15e" opacity="0.7" />
        </svg>
        <svg class="sheet-corner tr" viewBox="0 0 90 90" fill="none" aria-hidden="true">
          <path d="M8 82 C8 38, 38 8, 82 8" stroke="#c5a15e" stroke-width="1.8" />
          <path d="M18 68 C22 42, 42 22, 68 18" stroke="#c5a15e" stroke-width="1.2" opacity="0.75" />
          <circle cx="24" cy="24" r="4" fill="#c5a15e" />
          <path d="M24 12 C28 18 28 22 24 24 C20 22 20 18 24 12 Z M12 24 C18 20 22 20 24 24 C22 28 18 28 12 24 Z" fill="#c5a15e" opacity="0.7" />
        </svg>
        <svg class="sheet-corner bl" viewBox="0 0 90 90" fill="none" aria-hidden="true">
          <path d="M8 82 C8 38, 38 8, 82 8" stroke="#c5a15e" stroke-width="1.8" />
          <path d="M18 68 C22 42, 42 22, 68 18" stroke="#c5a15e" stroke-width="1.2" opacity="0.75" />
          <circle cx="24" cy="24" r="4" fill="#c5a15e" />
          <path d="M24 12 C28 18 28 22 24 24 C20 22 20 18 24 12 Z M12 24 C18 20 22 20 24 24 C22 28 18 28 12 24 Z" fill="#c5a15e" opacity="0.7" />
        </svg>
        <svg class="sheet-corner br" viewBox="0 0 90 90" fill="none" aria-hidden="true">
          <path d="M8 82 C8 38, 38 8, 82 8" stroke="#c5a15e" stroke-width="1.8" />
          <path d="M18 68 C22 42, 42 22, 68 18" stroke="#c5a15e" stroke-width="1.2" opacity="0.75" />
          <circle cx="24" cy="24" r="4" fill="#c5a15e" />
          <path d="M24 12 C28 18 28 22 24 24 C20 22 20 18 24 12 Z M12 24 C18 20 22 20 24 24 C22 28 18 28 12 24 Z" fill="#c5a15e" opacity="0.7" />
        </svg>

        <!-- Sheet Title Header -->
        <header class="sheet-header">
          <p class="sheet-kicker">
            RANTAU UK · COMMITTEE {{ c.term }} · COMMEMORATIVE STAMPS
          </p>
          <h1 class="sheet-title">Meet our volunteers</h1>
          <p class="sheet-intro">{{ c.intro }}</p>
        </header>

        <!-- 4 x 2 Grid of Flippable Stamps + Member Information Below -->
        <div class="stamps-grid">
          <div
            v-for="(person, idx) in c.members"
            :key="person.name"
            class="member-slot"
          >
            <!-- Flippable Stamp -->
            <button
              type="button"
              class="stamp-flip-btn"
              :class="{ 'is-flipped': flipped[idx] }"
              :aria-pressed="flipped[idx]"
              :aria-label="`${person.name} (${memberStamps[idx]?.label}) — ${flipped[idx] ? 'showing full-colour stamp, click to flip back' : 'click to flip to full-colour heritage stamp'}`"
              @pointerenter="requested.add(idx)"
              @focus="requested.add(idx)"
              @click="toggleFlip(idx)"
            >
              <span class="stamp-inner">
                <!-- FRONT SIDE: Gold line-art stamp -->
                <span class="stamp-face stamp-front">
                  <img
                    :src="memberStamps[idx]?.front"
                    width="380"
                    height="540"
                    :fetchpriority="idx === 0 ? 'high' : 'low'"
                    :loading="idx < 4 ? 'eager' : 'lazy'"
                    decoding="async"
                    :alt="`${memberStamps[idx]?.label} gold line-art stamp for ${person.name}`"
                    class="stamp-img"
                  />
                </span>

                <!-- BACK SIDE: Full-colour Warisan Malaysia heritage stamp -->
                <span class="stamp-face stamp-back">
                  <img
                    v-if="requested.has(idx)"
                    :src="memberStamps[idx]?.back"
                    width="380"
                    height="540"
                    decoding="async"
                    :alt="`${memberStamps[idx]?.label} full-colour Warisan Malaysia stamp for ${person.name}`"
                    class="stamp-img"
                  />
                </span>
              </span>
            </button>

            <!-- Person Information Below the Image -->
            <div class="member-info">
              <span class="member-role">{{ person.role }}</span>
              <h2 class="member-name">{{ person.name }}</h2>
              <span class="member-route">
                {{ person.hometown }} → {{ person.uk_base }}
              </span>
              <p class="member-bio">{{ person.bio }}</p>
              <p class="member-quote">“{{ person.quote }}”</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.committee-page {
  position: relative;
  overflow: hidden;
  margin-top: -120px;
  padding: calc(120px + clamp(28px, 4vw, 56px)) 0 clamp(60px, 6vw, 96px);
  background: linear-gradient(180deg, #fae9cb 0%, #f6e6c4 62%, #ebdeb4 100%);
}

.committee-page::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image: url("/commitments-pattern.webp?v=3");
  background-repeat: repeat;
  background-size: 460px auto;
  opacity: 0.075;
  pointer-events: none;
  z-index: 0;
}

.committee-page .wrap {
  position: relative;
  z-index: 1;
}

/* Archival Commemorative Stamp Sheet */
.stamp-sheet {
  position: relative;
  background: #f6f1e3;
  border: 2px solid #c9a66b;
  border-radius: 18px;
  padding: clamp(28px, 4vw, 52px) clamp(20px, 3.5vw, 44px);
  box-shadow:
    0 22px 48px rgba(16, 46, 71, 0.12),
    inset 0 0 0 7px #f6f1e3,
    inset 0 0 0 8.5px rgba(197, 161, 94, 0.45);
}

.sheet-corner {
  position: absolute;
  width: 66px;
  height: 66px;
  pointer-events: none;
  opacity: 0.85;
}

.sheet-corner.tl {
  top: 12px;
  left: 12px;
}

.sheet-corner.tr {
  top: 12px;
  right: 12px;
  transform: scaleX(-1);
}

.sheet-corner.bl {
  bottom: 12px;
  left: 12px;
  transform: scaleY(-1);
}

.sheet-corner.br {
  bottom: 12px;
  right: 12px;
  transform: scale(-1);
}

.sheet-header {
  text-align: center;
  margin-bottom: clamp(28px, 3.5vw, 44px);
  position: relative;
  z-index: 1;
}

.sheet-kicker {
  margin: 0;
  font: bold 12px / 1.4 Arial, sans-serif;
  letter-spacing: 2.2px;
  text-transform: uppercase;
  color: #6b4e24;
}

.sheet-title {
  font: bold clamp(30px, 3.4vw, 48px) / 1.1 Georgia, serif;
  letter-spacing: -0.03em;
  color: #102e47;
  margin: 10px 0 8px;
}

.sheet-intro {
  margin: 0;
  font-size: 15.5px;
  color: #102e47cc;
}

/* 4 x 2 Grid */
.stamps-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: clamp(26px, 2.8vw, 36px) clamp(18px, 2vw, 26px);
  position: relative;
  z-index: 1;
  align-items: start;
}

.member-slot {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stamp-flip-btn {
  appearance: none;
  border: none;
  background: transparent;
  padding: 0;
  margin: 0;
  width: 100%;
  aspect-ratio: 560 / 795;
  perspective: 1200px;
  cursor: pointer;
  display: block;
}

/* Override global [aria-pressed="true"] from style.css */
.stamp-flip-btn[aria-pressed="true"] {
  background: transparent;
  color: inherit;
}

.stamp-flip-btn:focus-visible {
  outline: 3px solid var(--red);
  outline-offset: 5px;
  border-radius: 8px;
}

.stamp-inner {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}

.stamp-flip-btn:hover:not(.is-flipped) .stamp-inner {
  transform: translateY(-5px) rotate(-0.8deg);
}

.stamp-flip-btn.is-flipped .stamp-inner {
  transform: rotateY(180deg);
}

.stamp-face {
  position: absolute;
  inset: 0;
  display: block;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}

.stamp-back {
  transform: rotateY(180deg);
}

.stamp-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
  filter: drop-shadow(0 10px 18px rgba(16, 46, 71, 0.16));
}

/* Person info cleanly displayed below the stamp */
.member-info {
  width: 100%;
  margin-top: 14px;
  padding: 14px 12px 6px;
  text-align: center;
  border-top: 1px solid rgba(197, 161, 94, 0.55);
  display: flex;
  flex-direction: column;
  align-items: center;
}

.member-role {
  display: block;
  font: bold 10.5px / 1.2 Arial, sans-serif;
  letter-spacing: 1.4px;
  text-transform: uppercase;
  color: #b4182d;
  margin-bottom: 4px;
}

.member-name {
  font: bold clamp(17px, 1.45vw, 20px) / 1.2 Georgia, serif;
  letter-spacing: -0.02em;
  color: #102e47;
  margin: 0 0 6px;
}

.member-route {
  display: inline-block;
  font: bold 11px / 1.2 Arial, sans-serif;
  color: #6b4e24;
  background: rgba(197, 161, 94, 0.18);
  padding: 4px 10px;
  border-radius: 999px;
  margin-bottom: 10px;
}

.member-bio {
  margin: 0 0 8px;
  font-size: 13px;
  line-height: 1.5;
  color: #102e47d8;
}

.member-quote {
  margin: 0;
  font: italic 12.5px / 1.45 Georgia, serif;
  color: #6b4e24;
}

@media (prefers-reduced-motion: reduce) {
  .stamp-inner {
    transition: none;
  }
}

@media (max-width: 1080px) {
  .stamps-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 32px 24px;
  }
}

@media (max-width: 560px) {
  .committee-page {
    margin-top: -105px;
    padding-top: calc(105px + 28px);
  }

  .stamps-grid {
    grid-template-columns: 1fr;
    justify-items: center;
  }

  .member-slot {
    max-width: 300px;
  }

  .sheet-corner {
    width: 44px;
    height: 44px;
  }
}
</style>
