<script setup>
import Letter from "../Letter.vue";
import data from "../../contents.json";
import BatikEdges from "../BatikEdges.vue";
import Postage from "../Postage.vue";

const a = data.about;
const [opening, closing] = a.tagline.split(", ");
const titles = [a.full_name_malay, a.name, "Key facts", "Regional chapters"];
</script>
<template>
  <div id="about" class="desk">
    <div class="backdrop"><BatikEdges /></div>
    <div class="intro">
      <div class="stack">
        <div class="envelope" aria-hidden="true"><div class="flap"></div></div>
        <div class="card">
          <div class="message">
            <small>{{ a.full_name }}</small>
            <h1>
              {{ opening }},<br /><em>{{ closing }}</em>
            </h1>
            <p>{{ a.summary }}</p>
            <div class="links">
              <RouterLink class="btn red" to="/festival/"
                >{{ a.hero_cta_primary.label }}
                <span aria-hidden="true">→</span></RouterLink
              >
              <RouterLink class="link" to="/join/">{{
                a.hero_cta_secondary.label
              }}</RouterLink>
            </div>
          </div>
          <Postage :page="0" class="print" />
          <a href="#letters" class="down" aria-label="Explore About letters"
            >↓</a
          >
        </div>
      </div>
    </div>
    <div id="letters">
      <Letter
        v-for="(title, i) in titles"
        :key="title"
        :page="i + 1"
        :title="title"
      >
        <p v-if="i === 0">{{ a.name_meaning }}</p>
        <template v-else-if="i === 1"
          ><p>{{ a.description }}</p>
          <strong>{{ a.founded }} · {{ a.based_in }}</strong></template
        >
        <dl v-else-if="i === 2">
          <div v-for="fact in a.key_facts" :key="fact.label">
            <dt>{{ fact.label }}</dt>
            <dd>{{ fact.value }}</dd>
          </div>
        </dl>
        <ul v-else>
          <li v-for="chapter in a.chapters" :key="chapter">
            {{ chapter }}
          </li>
        </ul>
      </Letter>
    </div>
  </div>
</template>
<style scoped>
.desk {
  position: relative;
  isolation: isolate;

  margin-top: -120px;
}
.backdrop {
  position: sticky;
  top: 0;
  height: 100svh;
  margin-bottom: -100svh;
  z-index: -4;
  pointer-events: none;
}
.intro {
  display: grid;
  place-items: center;
  min-height: 100svh;
  padding: clamp(198px, 25vh, 260px) 0 9vh;
}
#letters {
  width: min(79%, 1080px);
  margin: auto;
  display: grid;
  gap: clamp(46px, 9vh, 100px);
  padding: 36px 0 10vh;
}
.backdrop {
  background: radial-gradient(ellipse, #fbebcc 15%, #ebdeb5 62%, #9fcca9);
  color: #153d35;
}
.backdrop:after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: url(/paper.svg);
  opacity: 0.85;
}
.stack {
  position: relative;
  width: min(79%, 1140px);
}
.envelope {
  position: absolute;
  --rise: clamp(68px, 11vh, 108px);
  inset: 0 1% -5%;
  z-index: -3;
  background: url(/paper.svg), linear-gradient(160deg, #dcad71, #c89051);
  box-shadow: 0 9px 16px #49291535;
  border-radius: 5px;
}
.envelope::after {
  content: "";
  position: absolute;
  inset: auto 0 0;
  height: 9px;
  background: repeating-linear-gradient(
    -55deg,
    #aa3b28 0 16px,
    #fff0c8 16px 25px,
    #214954 25px 41px,
    #fff0c8 41px 50px
  );
  opacity: 0.85;
}
.flap {
  position: absolute;
  bottom: 95%;
  width: 100%;
  height: calc(var(--rise) + 5%);
  transform-origin: center bottom;
  clip-path: polygon(0 100%, 49% 0, 51% 0, 100% 100%);
  background: url(/paper.svg), #ac723d;
}
.flap::before,
.flap::after {
  content: "";
  position: absolute;
  inset: 4px 14px 0;
  clip-path: inherit;
  background: url(/paper.svg), #f3d29d;
}
.flap::after {
  inset: 13px 45px 0;
  clip-path: polygon(
    0 100%,
    49% 0,
    51% 0,
    100% 100%,
    93% 100%,
    51% 14%,
    49% 14%,
    7% 100%
  );
  background:
    url(/paper.svg),
    repeating-linear-gradient(
      -55deg,
      #ad4732 0 18px,
      #ffedbf 18px 28px,
      #29565e 28px 46px,
      #ffedbf 46px 56px
    );
}

.envelope {
  perspective: 950px;
}
.stack:before,
.stack:after {
  content: "";
  position: absolute;
  inset: 0;
  background: url(/paper.svg), #f2e1ba;
  border-radius: 5px;
  box-shadow: 0 4px 10px #44230a36;
  transform: rotate(2.6deg);
  z-index: -2;
}
.stack:after {
  background-color: #ffefd1;
  transform: rotate(-2deg);
  z-index: -1;
}
.card {
  display: grid;
  grid-template-columns: 56% 44%;
  grid-template-rows: 1fr auto;
  align-items: center;
  position: relative;
  padding: clamp(36px, 4.4vw, 68px) 5.6% 22px;
  min-height: clamp(485px, 41vw, 610px);
  border-radius: 5px;
  background:
    url(/paper.svg),
    linear-gradient(
      110deg,
      #f8eacb66,
      transparent 23%,
      transparent 76%,
      #eacda52e
    ),
    #fffaea;
  box-shadow:
    inset 0 0 18px #9e6c2512,
    0 5px 20px #4b291533;
  outline: 1px solid #ad82564a;
  outline-offset: -12px;
}
@media (min-width: 801px) {
  .print :deep(.cancel) {
    width: 49%;
    left: -18%;
    bottom: -9%;
  }
}
.message {
  padding-right: 6%;
  display: grid;
  align-items: center;
}
small {
  font-size: clamp(10px, 1vw, 13px);
  letter-spacing: 0.16em;
  color: #126357;
}
h1 {
  font: normal clamp(40px, 5.28vw, 76px)/1.01 Georgia;
  letter-spacing: -0.05em;
  margin: 20px 0;
  text-wrap: balance;
}
em {
  color: #ae3724;
}
p {
  font-size: clamp(16px, 1.25vw, 19px);
  line-height: 1.62;
  text-wrap: pretty;
}
.links {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
  margin-top: 24px;
}
.links a {
  font-size: 14px;
}
.links .btn {
  background: #ae3724;
  padding: 13px 16px;
}
.down {
  grid-column: 1/-1;
  justify-self: center;
  display: grid;
  place-items: center;
  margin-top: 12px;
  border: 1px solid #164c4270;
  border-radius: 50%;
  width: 44px;
  height: 44px;
  font-size: 24px;
}
.down:hover,
.down:focus-visible {
  background: #144d40;
  color: white;
}
dl div,
li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 0;
  border-bottom: 1px solid #92694a44;
}
dd {
  font: 26px Georgia;
  color: #ac3326;
}
@media (max-width: 800px) {
  .intro {
    padding: 172px 0 80px;
  }
  .stack,
  #letters {
    width: 87%;
  }
  .envelope {
    --rise: 48px;
  }
  .card {
    grid-template-columns: 100%;
    padding: 34px 7% 20px;
  }
  .message {
    padding: 0;
  }
  .print {
    width: clamp(130px, 36vw, 205px);
    margin: 15px auto 9px;
  }
  h1 {
    font-size: clamp(34px, 9vw, 57px);
  }
  .links {
    margin-top: 16px;
  }
  .links a {
    font-size: 14px;
  }
}
@media (max-width: 510px) {
  .desk {
    margin-top: -105px;
  }
  .intro {
    padding-top: 149px;
  }
  .envelope {
    --rise: 43px;
  }
  .card {
    padding: 26px 6% 15px;
    outline-offset: -7px;
  }
  small {
    letter-spacing: 0.08em;
  }
  p {
    font-size: 15px;
  }
  .links {
    gap: 12px;
  }
  .links .btn {
    padding: 11px 14px;
  }
  .links a {
    font-size: 13px;
  }
}
@media (prefers-reduced-motion: no-preference) {
  .flap {
    animation: unseal 0.58s cubic-bezier(0.22, 0.75, 0.28, 1) both;
  }
  .stack::before,
  .stack::after {
    animation: fan 0.48s 0.1s ease-out backwards;
  }
  .card {
    animation: lift 0.5s 0.08s cubic-bezier(0.16, 0.8, 0.3, 1) backwards;
  }
  @keyframes unseal {
    from {
      transform: rotateX(-165deg);
    }
    to {
      transform: rotateX(0);
    }
  }
  @keyframes fan {
    from {
      transform: translateY(10px) rotate(0deg);
    }
  }
  @keyframes lift {
    from {
      transform: translateY(15px);
    }
  }
}
</style>
