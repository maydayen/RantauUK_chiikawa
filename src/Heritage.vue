<template>
  <svg
    viewBox="0 0 760 620"
    role="img"
    aria-label="A rhinoceros hornbill between the Petronas Towers and Big Ben, with a hibiscus, a London postmark and Malaysian batik-inspired flowers"
  >
    <defs>
      <filter
        id="rag"
        x="-12%"
        y="-12%"
        width="124%"
        height="124%"
        filterRes="480"
      >
        <feTurbulence
          type="fractalNoise"
          baseFrequency=".035"
          numOctaves="3"
          result="noise"
        />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="32" />
      </filter>
      <pattern id="dots" width="4" height="4" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r=".85" fill="#332d24" />
      </pattern>
      <pattern id="steel" width="80" height="7" patternUnits="userSpaceOnUse">
        <path fill="#303d42" d="M0 0H80V7H0Z" />
        <path stroke="#f7e6c6" stroke-width="2" d="M0 1H80" />
        <path stroke="#b9b6a2" d="M0 5H80" />
      </pattern>
      <pattern id="arch" width="13" height="38" patternUnits="userSpaceOnUse">
        <path fill="#41382d" d="M2 36V10L6 2L11 10V36Z" />
        <path stroke="#e6ce9d" d="M6 7V36M2 18H11" />
      </pattern>
      <linearGradient id="petal" x2=".15" y2="1">
        <stop stop-color="#ff9974" />
        <stop offset=".44" stop-color="#df3526" />
        <stop offset="1" stop-color="#83192a" />
      </linearGradient>
      <linearGradient id="bill" x2=".2" y2="1">
        <stop stop-color="#ad281a" />
        <stop offset=".55" stop-color="#fba02b" />
        <stop offset="1" stop-color="#fff4bc" />
      </linearGradient>
      <linearGradient id="cloth" x2="1" y2=".4">
        <stop stop-color="#063e48" />
        <stop offset=".54" stop-color="#148679" />
        <stop offset="1" stop-color="#103852" />
      </linearGradient>
      <g id="tower" stroke="#273639" stroke-width="1.4">
        <path
          d="M0 396V211L5 205V165L11 160V123L17 118V89L23 84V67L30 60V43L36 31V4L38 0L40 31L46 43V60L53 67V84L59 89V118L65 123V160L71 165V205L76 211V396Z"
          fill="url(#steel)"
        />
        <path
          fill="#fff3d9"
          opacity=".52"
          d="M37 38L28 214V391H11V213ZM40 38L54 213V391H46Z"
        />
        <path
          v-for="i in 5"
          :key="i"
          :d="'M38 55L' + i * 12 + ' 221v160'"
          fill="none"
        />
      </g>
      <g id="leaf">
        <path
          d="M0 0Q-56-92 22-165C17-114 92-90 0 0"
          fill="url(#cloth)"
          stroke="#e7b865"
          stroke-width="2"
        />
        <path
          d="M0 0Q21-85 19-148"
          stroke="#f3c781"
          stroke-width="2"
          fill="none"
        />
        <path
          v-for="n in 8"
          :key="n"
          :d="'M' + n * 1.7 + ' ' + -n * 14 + 'q-20-15 -19-27m20 27q23-9 26-24'"
          stroke="#fee3a4"
          fill="none"
          opacity=".7"
        />
      </g>
      <g id="orchid" stroke="#ffda90" stroke-width="3">
        <path
          v-for="n in 5"
          :key="n"
          :transform="'rotate(' + n * 72 + ')'"
          d="M0 0C-3-21-53-32-27-70C-17-83-9-74 0-91C28-76 48-52 20-24Z"
          fill="url(#bill)"
        />
        <path
          v-for="n in 10"
          :key="'s' + n"
          :transform="'rotate(' + n * 36 + ')'"
          d="M0 0Q16-22 6-45"
          fill="none"
        />
        <circle r="12" fill="#982b25" />
      </g>
      <clipPath id="torn">
        <path
          d="M39 383L88 409L148 405L166 420L207 415L228 428L297 420L343 435L390 432L447 447L512 430L538 437L621 399L694 379L681 446L649 513L593 524L552 560L512 557L442 586L398 576L330 589L301 566L235 570L184 542L120 531L96 486L65 474Z"
        />
      </clipPath>
    </defs>
    <g class="wash">
      <g filter="url(#rag)">
        <path
          fill="#539d9b"
          opacity=".58"
          d="M55 370Q12 212 151 168T332 91Q474 23 574 159T690 379L334 511Z"
        />
        <path
          fill="#f8bf62"
          opacity=".85"
          d="M237 288Q212 122 366 66Q508 45 563 172L470 345Z"
        />
        <path
          fill="#da694d"
          opacity=".62"
          d="M338 398Q644 67 675 234T626 471L255 481Z"
        />
      </g>
      <circle
        v-for="i in 52"
        :key="i"
        :cx="370 + Math.cos(i * 4) * (289 + (i % 8) * 9)"
        :cy="307 + Math.sin(i * 4) * (210 + (i % 5) * 12)"
        :r="(i % 4) + 0.7"
        :fill="['#b64227', '#c09248', '#157675'][i % 3]"
      />
      <ellipse
        cx="368"
        cy="296"
        rx="290"
        ry="195"
        fill="url(#dots)"
        opacity=".2"
      />
    </g>
    <g class="city">
      <g transform="translate(86 64) rotate(-6 90 350)">
        <use href="#tower" />
        <use href="#tower" x="126" y="-17" />
        <path
          d="M72 228H131M74 240H131M73 281L99 241L130 281"
          stroke="#243942"
          stroke-width="6"
          fill="none"
        />
      </g>
      <g
        transform="translate(528 39) rotate(7 45 369)"
        stroke="#45372c"
        fill="#dfbf87"
        stroke-width="2"
      >
        <path
          d="M-4 426V176H94V426ZM-12 174L21 117V97L45 17L69 97V117L102 174Z"
        />
        <path
          d="M45 0V31M21 99H70M15 120H75M-10 170H99M-9 272H99"
          stroke-width="5"
        />
        <path
          v-for="n in 8"
          :key="n"
          :d="
            'M45 24L' +
            (19 + n * 5) +
            ' 96M' +
            (19 + n * 5) +
            ' 118L' +
            (-12 + n * 13) +
            ' 168'
          "
        />
        <path d="M1 279H90V425H1Z" fill="url(#arch)" />
        <circle cx="45" cy="223" r="43" fill="#ffefd2" stroke-width="5" />
        <circle
          cx="45"
          cy="223"
          r="34"
          stroke-width="9"
          stroke-dasharray="3 14.8"
          fill="none"
        />
        <path d="M23 203L45 223L60 198" fill="none" stroke-width="5" />
      </g>
      <path
        fill="#c8a679"
        stroke="#4e3927"
        stroke-width="5"
        d="M428 430V334H469V298L481 269L495 298V332H620V297L635 262L650 297V333H697V441Z"
      />
      <path fill="url(#arch)" d="M431 342H696V431H431Z" />
    </g>
    <g class="bird">
      <path
        d="M77 487L218 363Q231 260 282 234Q295 150 363 174Q423 202 373 277Q442 412 321 439L139 535Z"
        fill="#172934"
        stroke="#fff1cf"
        stroke-width="9"
      />
      <path
        d="M90 480L146 431L202 474L139 529ZM303 420Q383 396 385 332Q414 426 325 435L231 477L210 461Z"
        fill="#fff1cf"
      />
      <path
        d="M301 213Q331 150 375 189L392 230L356 241Q337 190 301 213"
        fill="#c26b37"
      />
      <path
        d="M361 191C402 155 427 185 458 110Q507 205 397 203L363 207Z"
        fill="url(#bill)"
        stroke="#432722"
        stroke-width="3"
      />
      <path
        d="M374 197Q470 163 528 252Q475 218 375 246L360 214Z"
        fill="url(#bill)"
        stroke="#5e3825"
        stroke-width="3"
      />
      <path
        d="M367 221Q449 192 520 246"
        stroke="#673a25"
        stroke-width="3"
        fill="none"
      />
      <circle cx="340" cy="206" r="14" fill="#f79b36" />
      <circle cx="340" cy="206" r="8" />
      <circle cx="343" cy="203" r="3" fill="white" />
      <path
        v-for="n in 19"
        :key="n"
        :d="
          'M' +
          (302 + n * 3) +
          ' ' +
          (248 + n * 3) +
          'Q' +
          (230 + n * 7) +
          ' ' +
          (270 + n * 8) +
          ' ' +
          (145 + n * 7) +
          ' ' +
          (414 + n * 1.2) +
          'Q' +
          (260 + n * 6) +
          ' ' +
          (375 + n * 2) +
          ' ' +
          (302 + n * 3) +
          ' ' +
          (248 + n * 3)
        "
        fill="#19313a"
        stroke="#6e8483"
        stroke-width="1.3"
      />
      <path d="M223 365Q255 219 309 253Q395 320 241 415Z" fill="url(#dots)" />
    </g>
    <g clip-path="url(#torn)">
      <path fill="url(#cloth)" d="M20 365H720V600H20Z" />
      <path
        d="M21 379Q374 517 713 377M55 492C185 294 298 675 454 490S620 633 710 369"
        fill="none"
        stroke="#f9d999"
        stroke-width="6"
      />
      <path
        d="M95 470Q203 498 310 538T602 484"
        fill="none"
        stroke="#ffebad"
        stroke-width="6"
        stroke-dasharray="2 10"
      />
      <use href="#leaf" transform="translate(214 542) rotate(-60) scale(.8)" />
      <use href="#leaf" transform="translate(318 552) rotate(57) scale(.9)" />
      <use
        href="#orchid"
        transform="translate(254 488) rotate(-20) scale(.87)"
      />
      <use
        href="#orchid"
        transform="translate(440 568) rotate(25) scale(.68)"
      />
    </g>
    <g transform="translate(553 443)">
      <use href="#leaf" transform="rotate(66)" />
      <use href="#leaf" transform="rotate(128) scale(.84)" />
      <use href="#leaf" transform="rotate(-32)" />
      <g class="flower">
        <g v-for="n in 5" :key="n" :transform="'rotate(' + 72 * n + ')'">
          <path
            d="M0 0C-15-40-99-75-48-109Q-40-130-20-119Q-2-144 13-120Q39-132 43-108C90-84 19-32 0 0"
            fill="url(#petal)"
            stroke="#ff9a65"
            stroke-width="2"
          />
          <path
            v-for="j in 8"
            :key="j"
            :d="'M0 0Q' + (j * 4 - 16) + ' -54 ' + (j * 11 - 51) + ' -102'"
            fill="none"
            stroke="#ffb184"
            opacity=".45"
          />
        </g>
        <path
          d="M0 0Q-23-55-92-78"
          stroke="#ffc567"
          stroke-width="6"
          fill="none"
        />
        <circle
          v-for="j in 14"
          :key="j"
          :cx="-43 - j * 4"
          :cy="-52 - j * 2 + (j % 2 ? 6 : -6)"
          r="4"
          fill="#f7bb44"
        />
      </g>
    </g>
    <g class="stamp" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="345" cy="80" r="53" />
      <circle cx="345" cy="80" r="46" />
      <path
        v-for="n in 4"
        :key="n"
        :d="'M381 ' + (54 + n * 10) + 'q30-14 60 0t63 0'"
      />
      <g
        font-family="Georgia"
        text-anchor="middle"
        font-weight="bold"
        stroke="none"
        fill="currentColor"
      >
        <text x="345" y="65" font-size="12">RANTAU UK</text>
        <text x="345" y="89" font-size="25">1998</text>
        <text x="345" y="106" font-size="12">LONDON</text>
      </g>
    </g>
  </svg>
</template>
<style scoped>
.stamp {
  color: #92341e;
  transform-origin: 345px 80px;
  transform: rotate(-13deg);
}
[data-theme="dark"] .stamp {
  color: #fff1c8;
}
[data-theme="dark"] .city {
  filter: drop-shadow(0 0 6px #f7be5744);
}
@media (prefers-reduced-motion: no-preference) {
  .wash {
    animation: reveal 1s ease-out;
  }
  .city,
  .bird {
    animation: arrive 0.7s 0.12s backwards;
    transition: transform 0.35s ease-out;
  }
  .city {
    transform: translate(calc(-1 * var(--shift, 0px)), var(--rise, 0px));
  }
  .bird {
    transform: translateX(var(--shift, 0px));
    animation-delay: 0.26s;
  }
  .stamp {
    animation: stamp 0.35s 0.7s backwards;
  }
  .flower {
    animation: sway 2.4s ease-in-out alternate 2;
  }
  @keyframes sway {
    to {
      transform: rotate(3deg);
    }
  }
  @keyframes reveal {
    from {
      clip-path: circle(0%);
      opacity: 0;
    }
    to {
      clip-path: circle(75%);
      opacity: 1;
    }
  }
  @keyframes arrive {
    from {
      opacity: 0;
      transform: translateY(14px);
    }
  }
  @keyframes stamp {
    from {
      opacity: 0;
      transform: rotate(-20deg) scale(1.45);
    }
  }
}
</style>
