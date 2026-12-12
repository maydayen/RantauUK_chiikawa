<template>
  <svg
    viewBox="0 0 720 540"
    role="img"
    aria-label="A London red bus crossing Westminster Bridge beside Big Ben and the Petronas Towers"
  >
    <defs>
      <pattern
        id="windows"
        width="17"
        height="33"
        patternUnits="userSpaceOnUse"
      >
        <path fill="#22415a" d="M3 28V9L8 2l5 7v19Z" />
      </pattern>
      <pattern id="steel" width="50" height="8" patternUnits="userSpaceOnUse">
        <rect width="50" height="8" fill="#437e8d" />
        <path stroke="#cce4dc" stroke-width="3" d="M0 1H50" />
      </pattern>
      <g id="twin">
        <path
          d="M0 387V231h5v-44h5v-32h6v-23h5v-18h6v18h5v23h6v32h5v44h5v156"
          fill="url(#steel)"
        />
        <path d="M24 116V71" stroke="#315570" stroke-width="3" />
        <path fill="#163650" opacity=".36" d="M25 119L44 302v85H25Z" />
      </g>
      <g id="flower">
        <path
          v-for="i in 5"
          :key="i"
          :transform="'rotate(' + 72 * i + ')'"
          d="M0 0C-75-33-25-90 6-66C39-70 41-24 0 0"
          fill="#ed513a"
          stroke="#ff8960"
          stroke-width="2"
        />
        <circle r="15" fill="#af3132" />
        <path
          d="M0 0Q5-29 35-39"
          fill="none"
          stroke="#ffc346"
          stroke-width="5"
        />
        <circle cx="35" cy="-39" r="7" fill="#ffcf46" />
      </g>
    </defs>
    <circle cx="380" cy="275" r="247" fill="#b8dfdf" />
    <circle cx="413" cy="194" r="109" fill="#ffc04c" />
    <path
      fill="#fff9eb"
      d="M74 151h228q-4-18-40-17q-25-59-78-16q-40-12-49 20q-52-1-61 13M448 107h240q-26-19-66-17q-27-46-73-8q-56-6-60 14Z"
    />
    <g fill="none" stroke="#173550" stroke-width="3" stroke-linecap="round">
      <path
        d="M302 70q15-2 20 9q4-15 21-17M338 99q12 0 15 8q4-12 15-12M101 198q12-2 17 7q3-10 15-13"
      />
    </g>
    <g stroke="#437589" fill="none" stroke-width="5">
      <circle cx="210" cy="280" r="103" />
      <g class="wheel">
        <g
          v-for="n in 24"
          :key="n"
          :transform="'rotate(' + n * 15 + ' 210 280)'"
        >
          <path d="M210 280V177" stroke-width="1" />
          <rect
            x="202"
            y="169"
            width="16"
            height="10"
            rx="5"
            fill="#214862"
            stroke="none"
          />
        </g>
      </g>
      <path d="M169 393l41-113 42 113" stroke-width="9" />
    </g>
    <use href="#twin" x="478" y="18" />
    <use href="#twin" x="552" y="18" />
    <path
      fill="#356678"
      d="M524 269h30v10h-30zM524 301l12-22h4l-16 31zm30 0-12-22h-4l16 31z"
    />
    <g fill="#d89247">
      <path d="M161 398V311h315v87Z" />
      <path
        d="M170 316v-43l10-23 11 23v43m89 0v-43l10-23 11 23v43m128 0v-43l10-23 11 23v43"
      />
      <path fill="url(#windows)" d="M162 325h312v62H162Z" />
    </g>
    <g transform="translate(315 0)">
      <path fill="#e7a64c" d="M0 394V189h65v205Z" />
      <path fill="#a35d32" d="M65 189l18-7v212H65Z" />
      <path d="M6 260h53v132H6Z" fill="url(#windows)" />
      <path fill="#173550" d="M-6 190l21-46h35l20 46ZM10 134l22-77 23 77Z" />
      <path stroke="#19354e" stroke-width="3" d="M32 69V29" />
      <path
        d="M8 131h48v15H8ZM-4 190h74v64H-4Z"
        fill="#ffc163"
        stroke="#a9663b"
        stroke-width="3"
      />
      <circle
        cx="33"
        cy="222"
        r="26"
        fill="#fff8e5"
        stroke="#182f49"
        stroke-width="5"
      />
      <circle
        cx="33"
        cy="222"
        r="21"
        fill="none"
        stroke="#182f49"
        stroke-width="3"
        stroke-dasharray="2 9"
      />
      <path
        d="M21 214l12 8 10-13"
        fill="none"
        stroke="#18324c"
        stroke-width="4"
      />
    </g>
    <path fill="#6ab7c0" d="M60 408H692Q582 545 334 523Q134 516 60 408" />
    <path
      fill="#17485a"
      d="M47 393H696v82h-25q-74-90-149 0h-27q-74-90-149 0h-27q-74-90-149 0h-27q-54-74-96-45Z"
    />
    <path stroke="#2a9187" stroke-width="13" d="M45 399H685" />
    <path
      stroke="#fff6d9"
      stroke-width="4"
      d="M224 475h57m85 21h89m-172 5h51m89-36h31m47 18h66"
    />
    <g transform="translate(380 299)">
      <rect width="160" height="91" rx="13" fill="#e63d29" />
      <path fill="#b82826" d="M128 1h19q13 0 13 13v73h-32Z" />
      <g v-for="y in [10, 50]" :key="y">
        <rect
          v-for="x in [7, 38, 69, 100, 131]"
          :key="x"
          :x="x"
          :y="y"
          width="23"
          height="25"
          rx="3"
          fill="#162e49"
        />
        <path
          stroke="#ffce82"
          stroke-width="3"
          :d="'M8 ' + (y + 29) + 'h144'"
        />
      </g>
      <path stroke="#ffda95" stroke-width="5" d="M0 43h160" />
      <circle
        v-for="x in [30, 126]"
        :key="x"
        :cx="x"
        cy="89"
        r="11"
        fill="#fbba63"
        stroke="#102945"
        stroke-width="7"
      />
    </g>
    <g
      v-for="side in [0, 1]"
      :key="side"
      :transform="side ? 'translate(710 -12) scale(-1 1)' : ''"
    >
      <path
        v-for="i in 7"
        :key="i"
        :transform="'rotate(' + (i * 23 - 90) + ' 120 451)'"
        :fill="['#115b56', '#227965', '#103e49'][i % 3]"
        d="M120 451Q43 359 112 271Q175 378 120 451"
      />
      <use href="#flower" transform="translate(104 401) scale(.9)" />
      <use href="#flower" transform="translate(193 453) scale(.55)" />
    </g>
  </svg>
</template>
<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .wheel {
    transform-origin: 210px 280px;
    animation: spin 90s linear infinite;
  }
  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
}
</style>
