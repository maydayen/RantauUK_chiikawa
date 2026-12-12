<script setup>
import data from "../../contents.json";

const extra = data.optional_extras;
const emit = defineEmits(["show"]);

const ticketMeta = [
  {
    num: "01",
    kicker: "MEMBERSHIP PASS",
    badge: "Free",
    scope: "7 UK chapters",
    accent: "#102e47",
    cta: "Join free",
  },
  {
    num: "02",
    kicker: "GOTONG-ROYONG CREW",
    badge: "120+ roles",
    scope: "Festival & helpline",
    accent: "#c73624",
    cta: "Volunteer",
  },
  {
    num: "03",
    kicker: "ASSOCIATION PASS",
    badge: "42 groups",
    scope: "Campus & regional",
    accent: "#0d6973",
    cta: "Affiliate",
  },
  {
    num: "04",
    kicker: "COMMUNITY PARTNER",
    badge: "Sponsor",
    scope: "UK-wide reach",
    accent: "#9a5b13",
    cta: "Partner",
  },
];
</script>

<template>
  <section id="join" class="join-section">
    <div class="wrap join-wrap">
      <header class="join-head">
        <small><i></i>Get involved · 100% volunteer-run</small>
        <h1>Join Rantau UK</h1>
        <p class="join-sub">
          Pick a pass below to become a member, volunteer with our crew,
          affiliate your Malaysian society, or partner with the network.
        </p>
      </header>

      <div class="join-ticket-grid">
        <button
          v-for="(item, i) in extra.get_involved"
          :key="item.title"
          type="button"
          class="join-ticket"
          :style="{ '--jt-accent': ticketMeta[i]?.accent || '#102e47' }"
          @click="emit('show', item.title)"
        >
          <span class="jt-edge" aria-hidden="true">
            NO. {{ ticketMeta[i]?.num || `0${i + 1}` }} · RANTAU UK
          </span>

          <span class="jt-body">
            <span class="jt-kicker">{{ ticketMeta[i]?.kicker || "PASS" }}</span>
            <b class="jt-title">{{ item.title }}</b>
            <span class="jt-desc">{{ item.body }}</span>
            <span class="jt-tags">
              <span>{{ ticketMeta[i]?.badge }}</span>
              <span>{{ ticketMeta[i]?.scope }}</span>
            </span>
          </span>

          <span class="jt-stub" aria-hidden="true">
            <span class="jt-seal">
              <img src="/mark.svg" alt="" width="24" height="24" />
            </span>
            <b class="jt-cta">{{ ticketMeta[i]?.cta || "Open" }} →</b>
            <span class="jt-barcode"></span>
          </span>
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.join-section {
  position: relative;
  overflow: hidden;
  margin-top: -120px;
  padding: calc(120px + clamp(36px, 5vw, 68px)) 0 clamp(72px, 8vw, 110px);
  background: linear-gradient(180deg, #fae9cb 0%, #f6e6c4 62%, #ebdeb4 100%);
}

.join-section::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image: url("/commitments-pattern.webp?v=3");
  background-repeat: repeat;
  background-size: 180px auto;
  opacity: 0.045;
  pointer-events: none;
  z-index: 0;
}

.join-wrap {
  position: relative;
  z-index: 1;
}

.join-head {
  max-width: 640px;
  margin-bottom: clamp(28px, 4vw, 44px);
}

.join-head h1 {
  margin: 10px 0 12px;
  color: var(--ink);
}

.join-sub {
  margin: 0;
  font: 17px / 1.55 Arial, sans-serif;
  color: rgba(16, 46, 71, 0.8);
}

.join-ticket-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px;
}

.join-ticket {
  position: relative;
  display: grid;
  grid-template-columns: 36px 1fr 124px;
  align-items: stretch;
  width: 100%;
  padding: 0;
  background: #fdf6e6;
  border: 1.5px solid #142840;
  border-radius: 18px;
  overflow: hidden;
  text-align: left;
  color: var(--ink);
  cursor: pointer;
  box-shadow: 0 10px 24px rgba(16, 46, 71, 0.09);
  transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
}

.join-ticket:hover {
  transform: translateY(-3px);
  box-shadow: 0 16px 32px rgba(16, 46, 71, 0.16);
  border-color: var(--jt-accent);
}

.join-ticket:focus-visible {
  outline: 3px solid var(--red);
  outline-offset: 3px;
}

.jt-edge {
  grid-column: 1;
  background: var(--jt-accent);
  color: #fff8e8;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px 4px;
  font: 700 9px / 1 Arial, sans-serif;
  letter-spacing: 1.8px;
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  white-space: nowrap;
}

.jt-body {
  grid-column: 2;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 8px;
  padding: 18px 20px;
  min-width: 0;
}

.jt-kicker {
  font: 700 10.5px / 1.2 Arial, sans-serif;
  letter-spacing: 1.5px;
  color: var(--jt-accent);
}

.jt-title {
  font: 700 clamp(19px, 2vw, 23px) / 1.2 Georgia, serif;
  color: var(--ink);
  margin: 0;
}

.jt-desc {
  font: 14px / 1.45 Arial, sans-serif;
  color: rgba(16, 46, 71, 0.78);
}

.jt-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 4px;
}

.jt-tags span {
  padding: 4px 9px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.78);
  border: 1px solid rgba(16, 46, 71, 0.18);
  font: 700 10.5px / 1.2 Arial, sans-serif;
  letter-spacing: 0.4px;
  color: var(--ink);
}

.jt-stub {
  grid-column: 3;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 16px 10px;
  background: #f5e6c4;
  border-left: 2px dashed rgba(16, 46, 71, 0.34);
  text-align: center;
}

.jt-stub::before,
.jt-stub::after {
  content: "";
  position: absolute;
  left: -8px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #f6e6c4;
  border: 1.5px solid rgba(16, 46, 71, 0.24);
}

.jt-stub::before {
  top: -8px;
}

.jt-stub::after {
  bottom: -8px;
}

.jt-seal {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: white;
  border: 1.5px solid rgba(16, 46, 71, 0.18);
  display: grid;
  place-items: center;
}

.jt-cta {
  font: 800 12.5px / 1.2 Arial, sans-serif;
  color: var(--jt-accent);
  white-space: nowrap;
}

.jt-barcode {
  display: block;
  width: 72px;
  height: 15px;
  background: repeating-linear-gradient(
    90deg,
    #102e47 0 2px,
    transparent 2px 4px,
    #102e47 4px 7px,
    transparent 7px 9px,
    #102e47 9px 10px,
    transparent 10px 13px
  );
  opacity: 0.75;
}

@media (max-width: 920px) {
  .join-ticket-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 540px) {
  .join-section {
    margin-top: -105px;
    padding-top: calc(105px + 28px);
  }

  .join-ticket {
    grid-template-columns: 1fr;
  }

  .jt-edge {
    grid-column: 1;
    grid-row: 1;
    writing-mode: horizontal-tb;
    transform: none;
    padding: 9px 14px;
  }

  .jt-body {
    grid-column: 1;
    grid-row: 2;
  }

  .jt-stub {
    grid-column: 1;
    grid-row: 3;
    flex-direction: row;
    justify-content: space-between;
    border-left: none;
    border-top: 2px dashed rgba(16, 46, 71, 0.34);
    padding: 12px 18px;
  }

  .jt-stub::before,
  .jt-stub::after {
    top: -8px;
    bottom: auto;
  }

  .jt-stub::before {
    left: -8px;
  }

  .jt-stub::after {
    left: auto;
    right: -8px;
  }
}
</style>
