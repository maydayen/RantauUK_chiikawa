<script setup>
defineProps({ flight: Number, look: Number, spread: Boolean });
</script>
<template>
  <g class="kenyalang" :class="{ flying: flight > 0, spread }">
    <defs>
      <linearGradient id="plumes" x2=".3" y2="1"
        ><stop stop-color="#314d62" /><stop
          offset=".55"
          stop-color="#142837" /><stop offset="1" stop-color="#080f1d"
      /></linearGradient>
      <linearGradient id="horn" x2=".2" y2="1"
        ><stop stop-color="#a92a19" /><stop
          offset=".53"
          stop-color="#ef531b" /><stop offset=".9" stop-color="#ffaf28"
      /></linearGradient>
      <linearGradient id="ivory" x2="0" y2="1"
        ><stop stop-color="#ffb133" /><stop
          offset=".5"
          stop-color="#fff6cb" /><stop offset="1" stop-color="#da9943"
      /></linearGradient>
      <g id="quill">
        <path
          d="M0 0Q-48-25-154 8Q-170 16-149 17Q-41 25 0 0"
          fill="url(#plumes)"
          stroke="#526777"
        />
        <path
          d="M-4 0Q-56-4-150 13"
          stroke="#8a9ba1"
          stroke-width=".8"
          fill="none"
        />
        <path
          v-for="n in 12"
          :key="n"
          :d="'M' + (-24 - n * 9) + ' ' + (n * 0.9 - 2) + 'l-12 -5'"
          stroke="#a6bbcb"
          opacity=".28"
        />
      </g>
      <g id="fan"
        ><use
          v-for="i in 10"
          :key="i"
          href="#quill"
          :transform="
            'rotate(' + (i * 5 - 24) + ') scale(' + (1.09 - i * 0.035) + ' 1)'
          "
      /></g>
    </defs>
    <g class="landing"
      ><g class="tail">
        <path
          d="M-71-74L-243 0Q-263 21-228 24L-218 34L-193 32L-182 39L-53-40Z"
          fill="#fff7da"
          stroke="#293948"
          stroke-width="2"
        />
        <path d="M-213-13L-171-32L-125 5L-161 27Z" fill="#0d1c2d" />
        <path d="M-228 24L-69-61M-193 32L-64-52" stroke="#847965" fill="none" />
      </g>
      <g
        class="legs"
        v-for="n in [-18, 12]"
        :key="n"
        :transform="'translate(' + n + ' 0)'"
      >
        <path
          d="M-10-43L-6-21L3-1"
          fill="none"
          stroke="#4d4b48"
          stroke-width="9"
        />
        <path
          v-for="i in 3"
          :key="i"
          :d="'M0-4q' + 7 * i + ' -3 ' + i * 6 + ' 10l-5 5'"
          fill="none"
          stroke="#172231"
          stroke-linecap="round"
          stroke-width="3"
        />
      </g>
      <g class="body">
        <path
          d="M-120-49C-79-72-60-99-42-128Q-30-157-19-179L48-162C65-131 88-86 45-49Q29-32 30-20L-42-24L-58-37Z"
          fill="url(#plumes)"
          stroke="#101a22"
          stroke-width="2"
        />
        <path
          d="M-59-43Q19-32 59-68Q36-40 29-17L11-23L-6-16L-18-26L-40-19Z"
          fill="#fff5db"
        />
        <path
          v-for="i in 15"
          :key="i"
          :d="'M' + (i * 4 - 13) + ' -126q-4 26 -24 42'"
          stroke="#6590aa"
          opacity=".36"
          fill="none"
        />
        <g class="head" :style="{ '--look': look + 'deg' }">
          <path
            d="M-47-119Q-29-137-32-176C-37-229 44-236 60-188L66-157Q45-158 40-127Z"
            fill="url(#plumes)"
          />
          <path
            d="M4-182Q26-207 49-187L58-169Q43-183 28-167Q19-163 4-182"
            fill="#b65527"
          />
          <path
            d="M41-194C95-211 115-192 167-136Q109-161 51-150L40-173Z"
            fill="url(#ivory)"
            stroke="#5b3525"
            stroke-width="2"
          />
          <path
            d="M45-169Q106-182 165-137"
            fill="none"
            stroke="#613323"
            stroke-width="2"
          />
          <path
            d="M29-196C53-231 91-198 112-252C135-206 101-194 76-196L40-187Z"
            fill="url(#horn)"
            stroke="#763220"
            stroke-width="2"
          />
          <path
            d="M49-207Q100-199 112-236"
            fill="none"
            stroke="#ffb348"
            stroke-width="3"
          />
          <path
            v-for="i in 7"
            :key="i"
            :d="'M' + (43 + i * 3) + ' -196l5 -9'"
            stroke="#912f19"
            opacity=".48"
          />
          <g class="eye"
            ><circle cx="24" cy="-183" r="10" fill="#101728" /><circle
              cx="24"
              cy="-183"
              r="7"
              fill="#fb9732" /><circle cx="25" cy="-183" r="4.6" /><circle
              cx="27"
              cy="-185"
              r="1.8"
              fill="white"
          /></g>
        </g>
      </g>
      <g transform="translate(20 -102)"
        ><g class="wing">
          <use href="#fan" />
          <use href="#fan" transform="translate(-12 -6) scale(.68 .72)" />
          <path d="M-97 7Q-3-61 5-7Q-2 9-97 7" fill="url(#plumes)" />
          <path
            v-for="i in 9"
            :key="i"
            :d="'M' + -i * 6 + ' -16q-1 14 -29 20'"
            stroke="#88a3ac"
            opacity=".5"
            fill="none"
          /> </g
      ></g> </g
  ></g>
</template>
<style scoped>
.head {
  transform-origin: 8px -144px;
  transform: rotate(var(--look));
  transition: transform 0.38s;
}
.kenyalang:hover .head {
  transform: rotate(10deg);
}
.wing {
  transform: rotate(-23deg);
}
.eye {
  transform-origin: 24px -183px;
}
.body {
  transform-origin: 0 -30px;
}
[data-theme="dark"] .head {
  transform: rotate(17deg) translateY(6px);
}
[data-theme="dark"] .eye {
  transform: scaleY(0.13);
}
.legs {
  transition: opacity 0.16s;
}
.flying .legs {
  opacity: 0;
}
.spread .wing,
.flying .wing {
  transform: rotate(48deg);
}
@media (prefers-reduced-motion: no-preference) {
  .landing {
    animation: land 1.2s ease-out backwards;
  }
  .wing {
    animation: ruffle 6s ease-in-out infinite;
  }
  .body {
    animation: breathe 3.8s ease-in-out alternate infinite;
  }
  html:not([data-theme="dark"]) .eye {
    animation: blink 5.1s infinite;
  }
  .flying .wing {
    animation: beat 0.61s ease-in-out infinite alternate;
  }
  .spread .wing {
    animation: stretch 1.15s ease-in-out;
  }
  .tail {
    animation: tail 6s ease infinite;
  }
  @keyframes land {
    0% {
      transform: translate(-350px, -170px) rotate(12deg);
      opacity: 0;
    }
    70% {
      transform: translate(-12px, -35px) rotate(-8deg);
    }
    88% {
      transform: translateY(6px);
    }
  }
  @keyframes breathe {
    to {
      transform: scale(1.01, 1.022);
    }
  }
  @keyframes blink {
    0%,
    91%,
    95%,
    100% {
      transform: scaleY(1);
    }
    93% {
      transform: scaleY(0.04);
    }
  }
  @keyframes ruffle {
    0%,
    75%,
    100% {
      transform: rotate(-23deg);
    }
    80% {
      transform: rotate(-17deg);
    }
  }
  @keyframes tail {
    50% {
      transform: rotate(3deg);
    }
  }
  @keyframes beat {
    from {
      transform: rotate(-47deg) scaleX(1.28);
    }
    to {
      transform: rotate(65deg) scaleX(1.35);
    }
  }
  @keyframes stretch {
    0%,
    100% {
      transform: rotate(-23deg);
    }
    12% {
      transform: rotate(-30deg);
    }
    44%,
    62% {
      transform: rotate(66deg) scaleX(1.36);
    }
    86% {
      transform: rotate(-28deg);
    }
  }
}
@media (prefers-reduced-motion: reduce) {
  .head {
    transform: none !important;
  }
}
</style>
