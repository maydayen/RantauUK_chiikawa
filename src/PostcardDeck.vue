<script setup>
import { ref } from "vue";
import PostcardScene from "./PostcardScene.vue";
import PostcardStamp from "./PostcardStamp.vue";
import data from "../contents.json";
const a = data.about;
const titles = [a.full_name_malay, a.name, "Key facts", "Regional chapters"];
const page = ref(0);
const papers = ref();
const number = (n) => String(n).padStart(2, "0");
function turn(step) {
  page.value = (page.value + step + titles.length) % titles.length;
  // On short screens the controls can sit a full screen below the artwork.
  const top = papers.value.getBoundingClientRect().top;
  const inset =
    parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) ||
    0;
  if (top < inset - 8) papers.value.scrollIntoView({ block: "start" });
}
</script>
<template>
  <div
    class="deck"
    role="region"
    aria-label="About Rantau UK postcards"
    aria-roledescription="carousel"
    @keydown.left.prevent="turn(-1)"
    @keydown.right.prevent="turn(1)"
  >
    <div ref="papers" class="papers">
      <div class="postcard">
        <PostcardScene :key="page" :page="page" class="art" />
        <div class="writing">
          <div class="postal" aria-hidden="true">
            <svg
              viewBox="0 0 160 80"
              fill="none"
              stroke="#623624"
              stroke-width="1.4"
            >
              <g transform="rotate(-12 62 40)">
                <circle cx="62" cy="40" r="35" />
                <circle cx="62" cy="40" r="30" />
                <text
                  x="62"
                  y="36"
                  text-anchor="middle"
                  font-size="9"
                  font-family="Georgia"
                  fill="#623624"
                  stroke="none"
                >
                  {{ a.name.toUpperCase() }}
                </text>
                <text
                  x="62"
                  y="53"
                  text-anchor="middle"
                  font-size="17"
                  font-family="Georgia"
                  fill="#623624"
                  stroke="none"
                >
                  {{ a.founded }}
                </text>
              </g>
              <path
                v-for="n in 4"
                :key="n"
                :d="'M89 ' + (14 + n * 10) + ' q12 -7 24 0t24 0t24 0'"
              />
            </svg>
            <span><PostcardStamp :page="page" /></span>
          </div>
          <div class="messages">
            <div
              v-for="(title, i) in titles"
              :key="title"
              class="copy"
              :inert="page !== i"
              :aria-hidden="page !== i"
            >
              <h2>{{ title }}</h2>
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
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="pager">
      <button aria-label="Previous postcard" @click="turn(-1)">←</button>
      <output aria-atomic="true"
        ><span class="sr-only">{{ titles[page] }} — </span
        >{{ number(page + 1) }}
        <span>/ {{ number(titles.length) }}</span></output
      >
      <button aria-label="Next postcard" @click="turn(1)">→</button>
    </div>
  </div>
</template>
<style scoped>
.deck {
  color: #183b38;
  min-width: 0;
}
.papers {
  position: relative;
  isolation: isolate;
}
.papers:before,
.papers:after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 5px;
  background: url(/paper.svg), #f6e2bc;
  box-shadow: 0 5px 12px #58371c30;
  transform: rotate(-1.7deg);
  z-index: -1;
}
.papers:after {
  transform: rotate(1.4deg);
  background-color: #fff1ce;
}
.postcard {
  display: grid;
  grid-template-columns: 45% 55%;
  align-items: center;
  border: clamp(7px, 1vw, 12px) solid transparent;
  background:
    url(/paper.svg) padding-box,
    linear-gradient(110deg, #fff4d9, #fffbed) padding-box,
    repeating-linear-gradient(
        120deg,
        #ae3f2d 0 14px,
        #fff2d6 14px 34px,
        #244e65 34px 48px,
        #fff2d6 48px 68px
      )
      border-box;
  box-shadow: 0 10px 30px #53371b33;
  border-radius: 4px;
  padding: clamp(22px, 3vw, 44px) 0;
}
.art {
  width: 78%;
  max-width: 350px;
  transform: rotate(-2deg);
  padding: 9px;
  background: #fffdf1;
  box-shadow:
    0 5px 14px #45271330,
    0 0 0 1px #643f2522;
}
.writing {
  align-self: stretch;
  position: relative;
  display: flex;
  flex-direction: column;
  border-left: 1px solid #96643c70;
  padding: 0 9% 0 8%;
}
.postal {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  margin-bottom: 16px;
}
.postal > svg {
  width: clamp(110px, 11vw, 148px);
  margin-right: -24px;
  z-index: 1;
  opacity: 0.84;
  transform: rotate(-5deg);
}
.postal span {
  display: grid;
  place-items: center;
  width: clamp(56px, 6vw, 76px);
  aspect-ratio: 0.84;
  transform: rotate(5deg);
  background: #ffe5a6;
  border: 5px dotted #fff9e9;
  outline: 1px solid #a67b41;
  outline-offset: -6px;
}
.postal span svg {
  width: 100%;
  height: auto;
}
.messages {
  display: grid;
  flex: 1;
  align-items: center;
}
.copy {
  grid-area: 1/1;
  min-width: 0;
}
.copy[inert] {
  visibility: hidden;
}
h2 {
  font: normal clamp(30px, 3.1vw, 44px)/1.07 Georgia;
  letter-spacing: -0.04em;
  color: #95341f;
  margin-bottom: 20px;
  text-wrap: balance;
}
p {
  font: clamp(17px, 1.4vw, 21px)/1.65 Georgia;
  margin: 0;
  text-wrap: pretty;
  background: repeating-linear-gradient(
    transparent 0 calc(1.65em - 1px),
    #8f64452b calc(1.65em - 1px) 1.65em
  );
}
strong {
  display: block;
  font-size: 14px;
  margin-top: 14px;
}
dl div,
li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  padding: 7px 0;
  border-bottom: 1px solid #92694a44;
}
dd {
  font: 25px Georgia;
  color: #a33222;
}
.pager {
  display: flex;
  width: max-content;
  max-width: 100%;
  align-items: center;
  justify-content: center;
  gap: 18px;
  margin: 36px auto 0;
  padding: 6px;
  border-radius: 50px;
  background: #fff9e9;
  box-shadow: 0 3px 12px #54341829;
}
.pager button {
  width: 46px;
  height: 46px;
  background: #123f39;
  border-radius: 50%;
  color: white;
  font-size: 24px;
}
.pager button:is(:hover, :focus-visible) {
  background: #a33222;
}
output {
  font: bold 17px Georgia;
  letter-spacing: 1px;
}
output span {
  color: #736044;
}
@media (max-width: 760px) {
  .postcard {
    display: block;
    position: relative;
    padding: 20px 6%;
  }
  .art {
    width: 46%;
    max-width: 180px;
    padding: 5px;
    margin: 0 auto 0 2%;
    justify-self: start;
  }
  .writing {
    position: static;
    border: 0;
    padding: 0;
    margin-top: 20px;
  }
  .postal {
    position: absolute;
    top: 18px;
    right: 5%;
    flex-direction: column-reverse;
    align-items: flex-end;
  }
  .postal span {
    width: clamp(42px, 12vw, 62px);
  }
  .postal > svg {
    width: clamp(82px, 24vw, 120px);
    margin: -5px 0 0;
    transform: rotate(-12deg);
  }
  h2 {
    font-size: clamp(25px, 6vw, 34px);
    margin-bottom: 12px;
  }
  p {
    font-size: 16px;
  }
  dd {
    font-size: 20px;
  }
  dl div {
    font-size: 14px;
  }
  .pager {
    margin-top: 24px;
  }
}
</style>
