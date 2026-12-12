<script setup>
import { ref, watch } from "vue";
const props = defineProps({ page: Number, visible: Boolean });
const selected = ref(false);
const hours = ref(0);
const minutes = ref(0);
const london = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/London",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
watch(
  () => props.page,
  () => (selected.value = false),
);
watch(
  () => props.visible && props.page === 1,
  (running, _, onCleanup) => {
    if (!running) return;
    let timer;
    function update() {
      const now = new Date();
      const [h, m] = london.format(now).split(":").map(Number);
      hours.value = 30 * (h % 12) + m / 2;
      minutes.value = m * 6;
      timer = setTimeout(update, 60000 - (now.getTime() % 60000));
    }
    update();
    onCleanup(() => clearTimeout(timer));
  },
  { immediate: true },
);
const labels = [
  "A timber rumah kampung among paddy fields and coconut palms",
  "Petronas Twin Towers and Big Ben across a river at dusk",
  "Mount Kinabalu rising above the misty Sabah rainforest",
  "A wau bulan above a Malaysian fishing village",
];
const skies = [
  ["#67b3ac", "#ffeaba"],
  ["#324e74", "#ffbc89"],
  ["#6895ad", "#ffcfaa"],
  ["#249f9e", "#ffebad"],
];
</script>
<template>
  <button
    type="button"
    :aria-pressed="selected"
    :class="{ visible }"
    :aria-label="'Highlight illustration — ' + labels[page]"
    @click="selected = !selected"
  >
    <svg
      :key="page"
      viewBox="0 0 400 410"
      aria-hidden="true"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <defs>
        <linearGradient id="scene-sky" x2="0" y2="1">
          <stop :stop-color="skies[page][0]" />
          <stop offset=".67" :stop-color="skies[page][1]" />
        </linearGradient>
        <g id="coconut">
          <path d="M-7 4Q23-119 1-222Q35-122 10 4Z" fill="#694731" />
          <path
            v-for="i in 12"
            :key="i"
            :d="'M' + (7 + Math.sin(i * 0.24) * 10) + ' ' + -i * 16 + 'l-6 -2'"
            stroke="#d2a065"
            stroke-width="2"
          />
          <g transform="translate(2 -217)">
            <g
              v-for="(r, i) in [-65, -25, 19, 58, 109, 150, 205, 252]"
              :key="r"
              :transform="'rotate(' + r + ') scale(' + (i % 2 ? 0.83 : 1) + ')'"
            >
              <path
                d="M0 0Q48-59 105 1Q85-9 72-8L64-20L66-8L53-9L45-21L47-8L28-6L24-14L21-5Z"
                :fill="i % 2 ? '#11554a' : '#347350'"
              />
              <path
                d="M4-2Q54-39 99-2"
                stroke="#abc36b"
                fill="none"
                stroke-width="1.6"
              />
            </g>
            <circle
              v-for="i in 3"
              :key="i"
              :cx="i * 8 - 16"
              :cy="(i % 2) * 6"
              r="6"
              fill="#a4722e"
            />
          </g>
        </g>
        <g id="cottage">
          <path
            d="M0 0V-42H132V0M43 0V-42M89 0V-42"
            stroke="#51322a"
            stroke-width="7"
            fill="none"
          />
          <path d="M-4-30V-89L54-139L112-91V-30Z" fill="#df9949" />
          <path d="M104-30V-90L159-99V-45Z" fill="#925031" />
          <path d="M-6-89L54-139L111-88V-75H-6" fill="#77402b" />
          <path
            d="M-19-83Q33-119 54-151L113-144L171-88L113-80L54-134L-14-76Z"
            fill="#923823"
          />
          <path d="M54-151L113-144L171-88L113-80Z" fill="#c54d29" />
          <path
            v-for="n in 9"
            :key="n"
            :d="'M' + (56 + n * 5.7) + ' ' + (-151 + n * 0.7) + 'l56 61'"
            stroke="#f58845"
            stroke-width="2"
          />
          <path
            d="M-23-82Q7-93 54-149L115-80L172-88M54-157V-144"
            stroke="#593231"
            stroke-width="5"
            fill="none"
          />
          <path
            d="M-17-76L54-136L111-74M-2-71H103M-5-31H105"
            stroke="#ffe2a2"
            stroke-width="4"
            fill="none"
          />
          <path
            v-for="n in 9"
            :key="n"
            :d="'M' + n * 10 + ' -70v37'"
            stroke="#95532c"
            opacity=".6"
          />
          <path
            d="M12-62H33V-41H12ZM76-62H96V-41H76ZM44-66H65V-31H44ZM48-109H61V-93H48Z"
            fill="#193f3c"
            stroke="#fff1b3"
            stroke-width="3"
          />
          <path
            d="M22-62V-42M85-62V-42M54-65V-31"
            stroke="#ffb75b"
            stroke-width="2"
          />
          <path d="M42-30L22 2M68-30L48 2" stroke="#532722" stroke-width="5" />
          <path
            v-for="n in 6"
            :key="n"
            :d="'M' + (42 - n * 3.2) + ' ' + (-33 + n * 5.5) + 'h25'"
            stroke="#ffca76"
            stroke-width="4"
          />
          <path d="M-7-46H36M74-46H109" stroke="#833721" stroke-width="4" />
        </g>
        <path
          id="haze"
          d="M0 0Q19-9 54-10Q73-45 110-23Q136-28 150-10L209-3L124 0L96 4Z"
          fill="#ffefd4"
        />
        <g id="fern">
          <path d="M0 0Q-12-68 54-137Q63-63 0 0" fill="currentColor" />
          <path
            d="M0 0Q32-86 54-137M8-23l-6-28M17-47l24-17M25-65l-4-25M34-88l19-17"
            fill="none"
            stroke="#dfd781"
            stroke-width="1.8"
            opacity=".72"
          />
        </g>
      </defs>
      <rect width="400" height="410" fill="url(#scene-sky)" />
      <circle
        :cx="[277, 198, 124, 308][page]"
        :cy="[112, 169, 118, 103][page]"
        :r="page === 1 ? 77 : 61"
        fill="#ffdb83"
      />
      <g fill="none" stroke="#25494a" stroke-width="2.6">
        <path
          v-for="(bird, i) in [
            [0, 0],
            [32, -13],
            [65, 2],
          ]"
          :key="i"
          :transform="
            'translate(' +
            (page === 0 ? 173 : 35) +
            ' 56) translate(' +
            bird.join(' ') +
            ') scale(' +
            (i === 1 ? 0.83 : 0.57) +
            ')'
          "
          d="M0 0Q10-3 15 7Q19-2 31-3"
        />
      </g>
      <use
        href="#haze"
        transform="translate(205 117) scale(.84 .55)"
        opacity=".76"
      />
      <use
        href="#haze"
        transform="translate(-61 153) scale(1 .65)"
        opacity=".7"
      />
      <!-- Kedah-inspired paddy landscape -->
      <g v-if="page === 0">
        <path
          d="M0 197L43 171L88 188L176 145L195 152L225 143L304 179L365 139L400 147V265H0Z"
          fill="#79a487"
        />
        <path
          d="M0 225Q110 133 226 206L351 175L400 194V259H0Z"
          fill="#417f64"
        />
        <path d="M0 235Q155 212 400 235V410H0Z" fill="#d7bb4c" />
        <path
          d="M0 248Q189 226 400 249M0 270Q136 246 400 266M0 309Q200 262 400 293M0 368Q208 294 400 332"
          fill="none"
          stroke="#7d983e"
          stroke-width="14"
        />
        <path d="M-30 374Q536 238 235 270Q555 262 55 410H-30Z" fill="#ffda87" />
        <path d="M-26 395Q484 253 245 270Q514 269 12 410H-26Z" fill="#89b7a5" />
        <use href="#coconut" transform="translate(346 240) scale(.61)" />
        <use href="#coconut" transform="translate(315 248) scale(.4)" />
        <use href="#cottage" transform="translate(134 276)" />
        <g
          v-for="x in [148, 212]"
          :key="x"
          :transform="'translate(' + x + ' 216)'"
        >
          <path
            class="curtain"
            fill="#fff0b5"
            d="M0 0H8Q2 7 6 17L0 16ZM17 0H10Q15 7 12 17L17 16Z"
          />
        </g>
        <g class="palm">
          <use
            href="#coconut"
            transform="translate(36 318) rotate(7) scale(1.1)"
          />
        </g>
        <g
          v-for="n in 24"
          :key="n"
          :transform="
            'translate(' +
            (n * 19 - 30) +
            ' ' +
            (382 + Math.sin(n * 0.51) * 26) +
            ') rotate(-24)'
          "
        >
          <path
            d="M0 35Q13-5 4-37"
            stroke="#6c812f"
            stroke-width="2"
            fill="none"
          />
          <path d="M5-38q17 8 4 29Q-5-21 5-38" fill="#ed9e29" />
          <path d="M1 22L-9-18L5 3L20-17Z" fill="#798c28" />
        </g>
      </g>
      <!-- Shared river skyline -->
      <g v-else-if="page === 1">
        <path
          v-for="i in 23"
          :key="i"
          :d="
            'M' + (i * 19 - 29) + ' 331v-' + (68 + ((i * 47) % 88)) + 'h21V331'
          "
          fill="#746179"
        />
        <g fill="#193f53" stroke="#183146" stroke-width="3">
          <path d="M74 165H153V179H74ZM81 213L115 177L147 213" fill="#e7bc78" />
          <g
            v-for="x in [74, 153]"
            :key="x"
            :transform="'translate(' + x + ' 0)'"
          >
            <path
              d="M-32 311V190H-27V147H-22V102H-15V80H-9L0 40L9 80H15V102H22V147H27V190H32V311Z"
              fill="#97c6c5"
            />
            <path d="M0 18V72M-12 89V302" stroke="#fff0bd" stroke-width="4" />
            <path
              v-for="i in 32"
              :key="i"
              :d="
                'M-' +
                Math.min(32, 9 + Math.floor(i / 4) * 5) +
                ' ' +
                (69 + i * 7) +
                'h' +
                2 * Math.min(32, 9 + Math.floor(i / 4) * 5)
              "
              stroke-width="3.4"
            />
          </g>
          <path d="M204 305V239L217 207L230 239V214H400V319Z" fill="#b66e42" />
          <path
            v-for="n in 11"
            :key="n"
            :d="'M' + (202 + n * 17) + ' 290v-44l5-7l5 7v44Z'"
          />
          <path d="M269 304V139H337V304Z" fill="#c8803b" />
          <path d="M258 142L278 109L303 37L328 109L347 142Z" />
          <path
            d="M303 22V46M280 108H326M268 207H339M267 147H339"
            stroke="#f4b75e"
            stroke-width="6"
          />
          <circle cx="303" cy="177" r="26" fill="#ffe8ac" />
          <path
            d="M303 177v-13"
            :transform="'rotate(' + hours + ' 303 177)'"
            stroke-width="4"
          />
          <path
            d="M303 177v-19"
            :transform="'rotate(' + minutes + ' 303 177)'"
          />
          <circle cx="303" cy="177" r="2" />
          <path
            d="M302 155V158M302 196V199M282 177H285M320 177H323"
            fill="none"
          />
          <path
            v-for="n in 5"
            :key="n"
            :d="'M' + (263 + n * 12) + ' 224v65'"
            stroke-width="6"
          />
        </g>
        <path d="M0 307H400V410H0Z" fill="#395974" />
        <path
          v-for="n in 15"
          :key="n"
          :d="
            'M' +
            (145 + ((n * 43) % 90)) +
            ' ' +
            (313 + n * 6) +
            'h' +
            (15 + ((n * 7) % 55))
          "
          stroke="#fcaf6a"
          stroke-width="3"
        />
        <path
          d="M0 290H400V354H371C363 297 265 297 257 354H224C206 300 134 300 119 354H84Q63 311 0 317Z"
          fill="#17384b"
        />
        <path d="M0 298H400" stroke="#e2ae67" stroke-width="4" />
        <g transform="translate(153 249)">
          <g class="bus">
            <path d="M0 42V6Q0 0 8 0H75Q83 0 84 9V42Z" fill="#cc3a2e" />
            <path
              v-for="i in 5"
              :key="i"
              :d="
                'M' +
                (i * 15 - 10) +
                ' 7h10v10h-10ZM' +
                (i * 15 - 10) +
                ' 24h10v10h-10Z'
              "
              fill="#ffdda1"
            />
            <circle
              v-for="x in [16, 67]"
              :key="x"
              :cx="x"
              cy="42"
              r="7"
              fill="#202438"
            />
          </g>
        </g>
      </g>
      <!-- Granite pinnacles and layers of montane forest -->
      <g v-else-if="page === 2">
        <!-- Kinabalu from the southern foothills: a split granite crown over long buttresses. -->
        <path fill="#ba9187" d="M0 198Q40 158 65 165T136 176L320 169Q370 138 400 147V285H0Z"/>
        <path fill="#485875" d="M0 231L49 202L81 178L104 168L117 151L132 145L143 125L150 121L154 110L162 108L167 92L172 89L174 80L178 82L181 99L188 94L191 84L198 87L201 80L207 77L212 67L218 65L221 72L227 74L231 86L236 84L242 112L248 118L254 109L258 90L265 83L268 73L271 88L276 91L280 79L285 94L288 85L292 102L299 107L309 130L317 134L324 151L339 157L356 177L400 200V288H0Z"/>
        <path fill="#968898" d="M48 204L104 168L117 151L132 145L143 125L150 121L154 110L162 108L167 92L172 89L174 80L178 82L171 119L158 129L141 157L118 170L99 188ZM143 183L175 119L188 94L191 84L198 87L201 80L207 77L212 67L218 65L221 72L227 74L213 86L209 119L198 150L201 116L186 126L173 158L171 143ZM222 164L232 104L236 84L242 112L248 118L235 129ZM247 174L254 109L258 90L265 83L268 73L266 112L258 133L258 156ZM269 139L276 91L280 79L281 112Z"/>
        <path fill="#f6bd90" d="M104 168L117 151L132 145L143 125L150 121L135 150ZM145 142L162 108L167 92L172 89L174 80L175 97L166 117ZM166 139L188 94L191 84L193 96ZM190 113L201 80L207 77L212 67L218 65L211 84L205 89ZM211 109L218 79L227 74L214 90ZM251 139L258 90L265 83L268 73L264 96L260 102ZM276 98L280 79L280 94Z"/>
        <path fill="#334864" d="M84 219L145 175L169 135L150 185L182 166L208 122L193 170L220 140L232 88L227 144L214 171L246 130L235 182L264 159L282 111L291 141L314 155L326 181L339 176L379 212L400 230V292H40Z"/>
        <path fill="none" stroke="#c4adab" opacity=".6" d="M139 164L157 140L163 124M181 151L197 104L203 95M209 151L218 127L223 91M235 156L243 132M266 140L272 108M285 113L295 141L307 150"/>
        <path fill="#567e8b" d="M0 211Q50 193 101 223T185 237L260 206L285 214Q335 174 400 188V350H0Z"/>
        <g class="mist">
          <use
            href="#haze"
            transform="translate(-32 215) scale(1.5 .62)"
            opacity=".72"
          />
        </g>
        <g class="mist far">
          <use
            href="#haze"
            transform="translate(178 245) scale(1.4 .57)"
            opacity=".84"
          />
        </g>
        <path
          d="M0 234L41 225L87 249L129 251L220 296L291 267L329 271L400 243V355H0Z"
          fill="#29666d"
        />
        <path d="M0 265Q119 311 206 300T400 267V377H0Z" fill="#75a99a" />
        <path
          d="M0 300L73 292L158 333L246 302L290 315L345 269L400 266V410H0Z"
          fill="#195356"
        />
        <g
          v-for="i in 39"
          :key="i"
          :transform="
            'translate(' +
            (i * 11 - 16) +
            ' ' +
            (283 + Math.sin(i * 2.3) * 5 + Math.sin(i * 0.41) * 12 + Math.sin(i * 0.083) * 58) +
            ')'
          "
        >
          <path
            :d="'M-16 94L-13 9Q-25 4-17-4Q-18-11-10-10Q-5-19 4-13Q14-16 15-7Q25-3 18 7L13 10L18 94Z'"
            :fill="i % 2 ? '#165154' : '#1f6160'"
          />
        </g>
        <path d="M0 295Q176 413 400 303V419H0Z" fill="#103b42" />
      </g>
      <!-- Wau bulan over the coast -->
      <g v-else>
        <path
          d="M0 275Q68 251 115 266T215 274L278 244L310 255L345 240L400 252V316H0Z"
          fill="#558879"
        />
        <path d="M0 276H400V410H0Z" fill="#258a8b" />
        <path
          d="M0 307Q330 338 92 365Q63 379 400 388V411H0Z"
          fill="#f5cd88"
          stroke="#fff8db"
          stroke-width="6"
        />
        <path
          v-for="n in 16"
          :key="n"
          :d="
            'M' +
            (163 + ((n * 59) % 222)) +
            ' ' +
            (280 + ((n * 23) % 86)) +
            'h' +
            (8 + ((n * 7) % 42))
          "
          stroke="#b6ddbe"
          stroke-width="2"
        />
        <use href="#cottage" transform="translate(49 313) scale(.44)" />
        <use href="#cottage" transform="translate(126 307) scale(.31)" />
        <use href="#coconut" transform="translate(35 317) scale(.56)" />
        <g transform="translate(261 313)">
          <path d="M0 0Q45 10 98 -4L81 13H19Z" fill="#943829" />
          <path
            d="M48 0V-60L81-10L49-6"
            fill="#fff2c1"
            stroke="#863421"
            stroke-width="2"
          />
        </g>
        <path
          d="M93 342Q252 292 218 150"
          stroke="#fff8cd"
          fill="none"
          stroke-width="2"
        />
        <g class="kite">
          <g
            transform="translate(206 115) rotate(-13)"
            stroke="#ffe198"
            stroke-width="3"
          >
            <path
              d="M-156 22Q0-174 156 22Q79-9 0 51Q-79-9-156 22ZM-99 32Q0 105 99 32Q0 202-99 32Z"
              fill="#a32231"
            />
            <path
              d="M-127 8Q0-130 127 8Q54-4 0 39Q-54-4-127 8ZM-69 64Q0 103 69 64Q0 146-69 64Z"
              fill="#143e4d"
            />
            <path
              d="M0-98V119M-158 21Q0-25 158 21M-79-46Q0-83 79-46"
              fill="none"
            />
            <g v-for="s in [-1, 1]" :key="s" :transform="'scale(' + s + ' 1)'">
              <path
                d="M15 15C121-7 22-65 36-18C46-2 64-25 43-23M50-35Q73-36 86-12Q58-12 50-35"
                fill="#00857a"
              />
              <path d="M-3 88Q17 74 39 83Q14 99-3 88" fill="#cf4436" />
              <path
                class="tail"
                d="M148 24Q152 54 176 59Q155 58 146 44L151 68Q135 41 148 24"
                fill="#bf3329"
                stroke-width="1"
              />
            </g>
            <g v-for="n in 8" :key="n" :transform="'rotate(' + n * 45 + ')'">
              <path d="M0 0Q-19-15 0-38Q19-15 0 0Z" fill="#ea5628" />
            </g>
            <circle r="10" fill="#ffcf46" />
          </g>
        </g>
      </g>
      <!-- Foreground botanical cutouts -->
      <g
        v-for="side in [0, 1]"
        :key="side"
        :transform="
          side ? 'translate(408 430) scale(-1 1)' : 'translate(-6 429)'
        "
      >
        <g
          v-for="(angle, i) in [-16, 13, 38, 62, 82]"
          :key="angle"
          :transform="'rotate(' + angle + ') scale(' + (1.1 - i * 0.078) + ')'"
        >
          <use
            href="#fern"
            :color="['#113e3c', '#1e6352', '#308368', '#164d45', '#205f52'][i]"
          />
        </g>
      </g>
      <path
        v-if="page === 2"
        d="M44 353Q170 385 395 350"
        stroke="#173f39"
        fill="none"
        stroke-width="6"
      />
    </svg>
  </button>
</template>
<style scoped>
button {
  position: relative;
  display: block;
  justify-self: center;
  line-height: 0;
}
svg {
  display: block;
  width: 100%;
}
button:after {
  content: "";
  position: absolute;
  inset: 0;
  background: url(/paper.svg);
  pointer-events: none;
  mix-blend-mode: multiply;
}
button:is(:hover, :focus-visible, [aria-pressed="true"]) svg {
  filter: saturate(1.15) brightness(1.045);
}
@media (prefers-reduced-motion: no-preference) {
  .visible .palm {
    transform-origin: 36px 318px;
    animation: breeze 4s ease-in-out;
  }
  .visible .curtain {
    transform-origin: 9px 0;
    animation: breeze 2.1s ease-in-out 2;
  }
  .visible .mist {
    animation: drift 4.5s ease-in-out;
  }
  .visible .far {
    animation-direction: reverse;
    animation-duration: 3.7s;
  }
  .visible .kite {
    transform-origin: 218px 150px;
    animation: soar 4s ease-in-out;
  }
  .visible .tail {
    transform-origin: 148px 24px;
    animation: ripple 1.8s ease-in-out 2;
  }
  .visible .bus {
    animation: cross 3s ease-out;
  }
  button[aria-pressed="true"] :is(.kite, .bus, .mist, .curtain, .palm) {
    animation: none;
  }
  .kite,
  .bus,
  .mist,
  .curtain,
  .palm {
    transition: transform 0.6s ease-out;
  }
  button[aria-pressed="true"] .kite {
    transform: rotate(5deg) translateY(-6px);
  }
  button[aria-pressed="true"] .mist {
    transform: translateX(-23px);
  }
  button[aria-pressed="true"] .far {
    transform: translateX(29px);
  }
  button[aria-pressed="true"] .bus {
    transform: translateX(56px);
  }
  button[aria-pressed="true"] .curtain {
    transform: skewX(10deg);
  }
  button[aria-pressed="true"] .palm {
    transform: rotate(2deg);
  }
  @keyframes breeze {
    30% {
      transform: rotate(2deg);
    }
    70% {
      transform: rotate(-1.5deg);
    }
  }
  @keyframes drift {
    from {
      transform: translateX(-30px);
    }
  }
  @keyframes soar {
    35% {
      transform: translateY(-7px) rotate(3deg);
    }
    75% {
      transform: rotate(-2deg);
    }
  }
  @keyframes ripple {
    50% {
      transform: rotate(14deg);
    }
  }
  @keyframes cross {
    from {
      transform: translateX(-92px);
    }
  }
}
</style>
