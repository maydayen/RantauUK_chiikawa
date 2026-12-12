<script setup>
defineProps({
  shift: {
    type: Number,
    default: 0,
  },
});
</script>

<template>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2720 1530" preserveAspectRatio="xMaxYMid slice" class="hero-svg" aria-hidden="true" :style="{ '--hero-shift': shift }">
  <defs>
    <radialGradient id="bg-radial-v3" cx="55%" cy="32%" r="78%" fx="55%" fy="32%">
      <stop offset="0%" stop-color="#FDF2DC"/>
      <stop offset="48%" stop-color="#F3E5BE"/>
      <stop offset="78%" stop-color="#D7E0BF"/>
      <stop offset="100%" stop-color="#A6CFC2"/>
    </radialGradient>

    <linearGradient id="gold-grad-v3" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#EBCFA0"/>
      <stop offset="50%" stop-color="#C89E52"/>
      <stop offset="100%" stop-color="#966E28"/>
    </linearGradient>

    <linearGradient id="gold-soft-v3" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#DCB972"/>
      <stop offset="100%" stop-color="#B3873C"/>
    </linearGradient>

    <linearGradient id="teal-grad-v3" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#3E8277"/>
      <stop offset="100%" stop-color="#1B524A"/>
    </linearGradient>

    <linearGradient id="hibiscus-red-v3" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F56E3D"/>
      <stop offset="55%" stop-color="#DF4224"/>
      <stop offset="100%" stop-color="#A31E16"/>
    </linearGradient>

    <linearGradient id="hibiscus-orange-v3" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FBB454"/>
      <stop offset="60%" stop-color="#EE7C2E"/>
      <stop offset="100%" stop-color="#C6471B"/>
    </linearGradient>

    <linearGradient id="hibiscus-pink-v3" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F4846E"/>
      <stop offset="60%" stop-color="#DA4339"/>
      <stop offset="100%" stop-color="#991D21"/>
    </linearGradient>

    <linearGradient id="leaf-teal-v3" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#379680"/>
      <stop offset="58%" stop-color="#136B5A"/>
      <stop offset="100%" stop-color="#074438"/>
    </linearGradient>

    <linearGradient id="wau-maroon-v3" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#A62D3B"/>
      <stop offset="100%" stop-color="#6B1823"/>
    </linearGradient>

    <linearGradient id="wau-coral-v3" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F7A080"/>
      <stop offset="100%" stop-color="#DF6A4E"/>
    </linearGradient>

    <filter id="airmail-shadow-v3" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#4A3B22" flood-opacity="0.16"/>
    </filter>
  </defs>

  <g id="layer-background">
    <rect x="0" y="0" width="2720" height="1530" fill="url(#bg-radial-v3)"/>
  </g>

  <g id="layer-top-airmail-border" filter="url(#airmail-shadow-v3)">
    <path d="M368,0 H2352 L2352,64 C2344,72 2334,78 2322,78 L398,78 C386,78 376,72 368,64 Z" fill="#FFF8E8" stroke="#E5D5B5" stroke-width="2"/>
    <g id="airmail-stripes">
      <polygon points="402,58 426,58 416,74 392,74" fill="#1F4E68"/><polygon points="444,58 468,58 458,74 434,74" fill="#C43C2E"/><polygon points="486,58 510,58 500,74 476,74" fill="#1F4E68"/><polygon points="528,58 552,58 542,74 518,74" fill="#C43C2E"/><polygon points="570,58 594,58 584,74 560,74" fill="#1F4E68"/><polygon points="612,58 636,58 626,74 602,74" fill="#C43C2E"/><polygon points="654,58 678,58 668,74 644,74" fill="#1F4E68"/><polygon points="696,58 720,58 710,74 686,74" fill="#C43C2E"/><polygon points="738,58 762,58 752,74 728,74" fill="#1F4E68"/><polygon points="780,58 804,58 794,74 770,74" fill="#C43C2E"/><polygon points="822,58 846,58 836,74 812,74" fill="#1F4E68"/><polygon points="864,58 888,58 878,74 854,74" fill="#C43C2E"/><polygon points="906,58 930,58 920,74 896,74" fill="#1F4E68"/><polygon points="948,58 972,58 962,74 938,74" fill="#C43C2E"/><polygon points="990,58 1014,58 1004,74 980,74" fill="#1F4E68"/><polygon points="1032,58 1056,58 1046,74 1022,74" fill="#C43C2E"/><polygon points="1074,58 1098,58 1088,74 1064,74" fill="#1F4E68"/><polygon points="1116,58 1140,58 1130,74 1106,74" fill="#C43C2E"/><polygon points="1158,58 1182,58 1172,74 1148,74" fill="#1F4E68"/><polygon points="1200,58 1224,58 1214,74 1190,74" fill="#C43C2E"/><polygon points="1242,58 1266,58 1256,74 1232,74" fill="#1F4E68"/><polygon points="1284,58 1308,58 1298,74 1274,74" fill="#C43C2E"/><polygon points="1326,58 1350,58 1340,74 1316,74" fill="#1F4E68"/><polygon points="1368,58 1392,58 1382,74 1358,74" fill="#C43C2E"/><polygon points="1410,58 1434,58 1424,74 1400,74" fill="#1F4E68"/><polygon points="1452,58 1476,58 1466,74 1442,74" fill="#C43C2E"/><polygon points="1494,58 1518,58 1508,74 1484,74" fill="#1F4E68"/><polygon points="1536,58 1560,58 1550,74 1526,74" fill="#C43C2E"/><polygon points="1578,58 1602,58 1592,74 1568,74" fill="#1F4E68"/><polygon points="1620,58 1644,58 1634,74 1610,74" fill="#C43C2E"/><polygon points="1662,58 1686,58 1676,74 1652,74" fill="#1F4E68"/><polygon points="1704,58 1728,58 1718,74 1694,74" fill="#C43C2E"/><polygon points="1746,58 1770,58 1760,74 1736,74" fill="#1F4E68"/><polygon points="1788,58 1812,58 1802,74 1778,74" fill="#C43C2E"/><polygon points="1830,58 1854,58 1844,74 1820,74" fill="#1F4E68"/><polygon points="1872,58 1896,58 1886,74 1862,74" fill="#C43C2E"/><polygon points="1914,58 1938,58 1928,74 1904,74" fill="#1F4E68"/><polygon points="1956,58 1980,58 1970,74 1946,74" fill="#C43C2E"/><polygon points="1998,58 2022,58 2012,74 1988,74" fill="#1F4E68"/><polygon points="2040,58 2064,58 2054,74 2030,74" fill="#C43C2E"/><polygon points="2082,58 2106,58 2096,74 2072,74" fill="#1F4E68"/><polygon points="2124,58 2148,58 2138,74 2114,74" fill="#C43C2E"/><polygon points="2166,58 2190,58 2180,74 2156,74" fill="#1F4E68"/><polygon points="2208,58 2232,58 2222,74 2198,74" fill="#C43C2E"/><polygon points="2250,58 2274,58 2264,74 2240,74" fill="#1F4E68"/><polygon points="2292,58 2316,58 2306,74 2282,74" fill="#C43C2E"/>
    </g>
  </g>

  <g class="parallax-ornaments"><g class="anim-ornaments"><g id="layer-ornaments">
    <g id="gold-swirls" fill="none" stroke="#CCA45B">
      <path d="M1960,-10 C2030,180 2220,260 2450,240" stroke-width="3" opacity="0.72"/>
      <path d="M1880,-10 C1960,220 2180,310 2460,290" stroke-width="5" stroke-dasharray="1 18" stroke-linecap="round" opacity="0.82"/>
      <path d="M2380,450 C2520,580 2450,760 2280,820" stroke-width="2.5" opacity="0.65"/>
      <path d="M1150,1530 C1280,1220 1520,1080 1850,1080 C2120,1080 2320,960 2440,780" stroke-width="2.5" opacity="0.62"/>
      <path d="M2010,1010 C2140,950 2260,860 2350,740" stroke-width="5" stroke-dasharray="1 18" stroke-linecap="round" opacity="0.78"/>
      <path d="M2450,650 C2480,780 2470,920 2430,1050" stroke-width="4.5" stroke-dasharray="1 16" stroke-linecap="round" opacity="0.72"/>
    </g>
    <g id="ornament-medallion-top-right" transform="translate(2185,410) scale(1.25)" fill="none" stroke="#C59849" opacity="0.78">
<path d="M0,-94 C14,-68 38,-48 68,-38 C48,-18 48,18 68,38 C38,48 14,68 0,94 C-14,68 -38,48 -68,38 C-48,18 -48,-18 -68,-38 C-38,-48 -14,-68 0,-94 Z" stroke-width="1.8"/>
<polygon points="0,-72 52,0 0,72 -52,0" stroke-width="1.6"/>
<polygon points="0,-52 38,0 0,52 -38,0" stroke-width="1.3"/>
<path d="M0,-12 C-8,-26 -6,-42 0,-48 C6,-42 8,-26 0,-12 Z" transform="rotate(0)" stroke-width="1.3"/>
<path d="M0,-12 C-8,-26 -6,-42 0,-48 C6,-42 8,-26 0,-12 Z" transform="rotate(45)" stroke-width="1.3"/>
<path d="M0,-12 C-8,-26 -6,-42 0,-48 C6,-42 8,-26 0,-12 Z" transform="rotate(90)" stroke-width="1.3"/>
<path d="M0,-12 C-8,-26 -6,-42 0,-48 C6,-42 8,-26 0,-12 Z" transform="rotate(135)" stroke-width="1.3"/>
<path d="M0,-12 C-8,-26 -6,-42 0,-48 C6,-42 8,-26 0,-12 Z" transform="rotate(180)" stroke-width="1.3"/>
<path d="M0,-12 C-8,-26 -6,-42 0,-48 C6,-42 8,-26 0,-12 Z" transform="rotate(225)" stroke-width="1.3"/>
<path d="M0,-12 C-8,-26 -6,-42 0,-48 C6,-42 8,-26 0,-12 Z" transform="rotate(270)" stroke-width="1.3"/>
<path d="M0,-12 C-8,-26 -6,-42 0,-48 C6,-42 8,-26 0,-12 Z" transform="rotate(315)" stroke-width="1.3"/>
<g transform="rotate(0)"><circle cx="0" cy="-100" r="3.5"/><path d="M-12,-76 C-24,-86 -18,-98 -8,-92 M12,-76 C24,-86 18,-98 8,-92" stroke-width="1.4"/></g>
<g transform="rotate(90)"><circle cx="0" cy="-100" r="3.5"/><path d="M-12,-76 C-24,-86 -18,-98 -8,-92 M12,-76 C24,-86 18,-98 8,-92" stroke-width="1.4"/></g>
<g transform="rotate(180)"><circle cx="0" cy="-100" r="3.5"/><path d="M-12,-76 C-24,-86 -18,-98 -8,-92 M12,-76 C24,-86 18,-98 8,-92" stroke-width="1.4"/></g>
<g transform="rotate(270)"><circle cx="0" cy="-100" r="3.5"/><path d="M-12,-76 C-24,-86 -18,-98 -8,-92 M12,-76 C24,-86 18,-98 8,-92" stroke-width="1.4"/></g>
<circle cx="0" cy="0" r="10" stroke-width="1.8"/><circle cx="0" cy="0" r="4" fill="#C59849"/>
</g>
    <g id="ornament-medallion-upper-mid" transform="translate(1465,520) scale(0.85)" fill="none" stroke="#C59849" opacity="0.72">
<path d="M0,-94 C14,-68 38,-48 68,-38 C48,-18 48,18 68,38 C38,48 14,68 0,94 C-14,68 -38,48 -68,38 C-48,18 -48,-18 -68,-38 C-38,-48 -14,-68 0,-94 Z" stroke-width="1.8"/>
<polygon points="0,-72 52,0 0,72 -52,0" stroke-width="1.6"/>
<polygon points="0,-52 38,0 0,52 -38,0" stroke-width="1.3"/>
<path d="M0,-12 C-8,-26 -6,-42 0,-48 C6,-42 8,-26 0,-12 Z" transform="rotate(0)" stroke-width="1.3"/>
<path d="M0,-12 C-8,-26 -6,-42 0,-48 C6,-42 8,-26 0,-12 Z" transform="rotate(45)" stroke-width="1.3"/>
<path d="M0,-12 C-8,-26 -6,-42 0,-48 C6,-42 8,-26 0,-12 Z" transform="rotate(90)" stroke-width="1.3"/>
<path d="M0,-12 C-8,-26 -6,-42 0,-48 C6,-42 8,-26 0,-12 Z" transform="rotate(135)" stroke-width="1.3"/>
<path d="M0,-12 C-8,-26 -6,-42 0,-48 C6,-42 8,-26 0,-12 Z" transform="rotate(180)" stroke-width="1.3"/>
<path d="M0,-12 C-8,-26 -6,-42 0,-48 C6,-42 8,-26 0,-12 Z" transform="rotate(225)" stroke-width="1.3"/>
<path d="M0,-12 C-8,-26 -6,-42 0,-48 C6,-42 8,-26 0,-12 Z" transform="rotate(270)" stroke-width="1.3"/>
<path d="M0,-12 C-8,-26 -6,-42 0,-48 C6,-42 8,-26 0,-12 Z" transform="rotate(315)" stroke-width="1.3"/>
<g transform="rotate(0)"><circle cx="0" cy="-100" r="3.5"/><path d="M-12,-76 C-24,-86 -18,-98 -8,-92 M12,-76 C24,-86 18,-98 8,-92" stroke-width="1.4"/></g>
<g transform="rotate(90)"><circle cx="0" cy="-100" r="3.5"/><path d="M-12,-76 C-24,-86 -18,-98 -8,-92 M12,-76 C24,-86 18,-98 8,-92" stroke-width="1.4"/></g>
<g transform="rotate(180)"><circle cx="0" cy="-100" r="3.5"/><path d="M-12,-76 C-24,-86 -18,-98 -8,-92 M12,-76 C24,-86 18,-98 8,-92" stroke-width="1.4"/></g>
<g transform="rotate(270)"><circle cx="0" cy="-100" r="3.5"/><path d="M-12,-76 C-24,-86 -18,-98 -8,-92 M12,-76 C24,-86 18,-98 8,-92" stroke-width="1.4"/></g>
<circle cx="0" cy="0" r="10" stroke-width="1.8"/><circle cx="0" cy="0" r="4" fill="#C59849"/>
</g>
    <g id="ornament-medallion-mid" transform="translate(1545,985) scale(1.0)" fill="none" stroke="#C59849" opacity="0.72">
<path d="M0,-94 C14,-68 38,-48 68,-38 C48,-18 48,18 68,38 C38,48 14,68 0,94 C-14,68 -38,48 -68,38 C-48,18 -48,-18 -68,-38 C-38,-48 -14,-68 0,-94 Z" stroke-width="1.8"/>
<polygon points="0,-72 52,0 0,72 -52,0" stroke-width="1.6"/>
<polygon points="0,-52 38,0 0,52 -38,0" stroke-width="1.3"/>
<path d="M0,-12 C-8,-26 -6,-42 0,-48 C6,-42 8,-26 0,-12 Z" transform="rotate(0)" stroke-width="1.3"/>
<path d="M0,-12 C-8,-26 -6,-42 0,-48 C6,-42 8,-26 0,-12 Z" transform="rotate(45)" stroke-width="1.3"/>
<path d="M0,-12 C-8,-26 -6,-42 0,-48 C6,-42 8,-26 0,-12 Z" transform="rotate(90)" stroke-width="1.3"/>
<path d="M0,-12 C-8,-26 -6,-42 0,-48 C6,-42 8,-26 0,-12 Z" transform="rotate(135)" stroke-width="1.3"/>
<path d="M0,-12 C-8,-26 -6,-42 0,-48 C6,-42 8,-26 0,-12 Z" transform="rotate(180)" stroke-width="1.3"/>
<path d="M0,-12 C-8,-26 -6,-42 0,-48 C6,-42 8,-26 0,-12 Z" transform="rotate(225)" stroke-width="1.3"/>
<path d="M0,-12 C-8,-26 -6,-42 0,-48 C6,-42 8,-26 0,-12 Z" transform="rotate(270)" stroke-width="1.3"/>
<path d="M0,-12 C-8,-26 -6,-42 0,-48 C6,-42 8,-26 0,-12 Z" transform="rotate(315)" stroke-width="1.3"/>
<g transform="rotate(0)"><circle cx="0" cy="-100" r="3.5"/><path d="M-12,-76 C-24,-86 -18,-98 -8,-92 M12,-76 C24,-86 18,-98 8,-92" stroke-width="1.4"/></g>
<g transform="rotate(90)"><circle cx="0" cy="-100" r="3.5"/><path d="M-12,-76 C-24,-86 -18,-98 -8,-92 M12,-76 C24,-86 18,-98 8,-92" stroke-width="1.4"/></g>
<g transform="rotate(180)"><circle cx="0" cy="-100" r="3.5"/><path d="M-12,-76 C-24,-86 -18,-98 -8,-92 M12,-76 C24,-86 18,-98 8,-92" stroke-width="1.4"/></g>
<g transform="rotate(270)"><circle cx="0" cy="-100" r="3.5"/><path d="M-12,-76 C-24,-86 -18,-98 -8,-92 M12,-76 C24,-86 18,-98 8,-92" stroke-width="1.4"/></g>
<circle cx="0" cy="0" r="10" stroke-width="1.8"/><circle cx="0" cy="0" r="4" fill="#C59849"/>
</g>
    <g id="ornament-medallion-low" transform="translate(1385,1210) scale(0.95)" fill="none" stroke="#C59849" opacity="0.68">
<path d="M0,-94 C14,-68 38,-48 68,-38 C48,-18 48,18 68,38 C38,48 14,68 0,94 C-14,68 -38,48 -68,38 C-48,18 -48,-18 -68,-38 C-38,-48 -14,-68 0,-94 Z" stroke-width="1.8"/>
<polygon points="0,-72 52,0 0,72 -52,0" stroke-width="1.6"/>
<polygon points="0,-52 38,0 0,52 -38,0" stroke-width="1.3"/>
<path d="M0,-12 C-8,-26 -6,-42 0,-48 C6,-42 8,-26 0,-12 Z" transform="rotate(0)" stroke-width="1.3"/>
<path d="M0,-12 C-8,-26 -6,-42 0,-48 C6,-42 8,-26 0,-12 Z" transform="rotate(45)" stroke-width="1.3"/>
<path d="M0,-12 C-8,-26 -6,-42 0,-48 C6,-42 8,-26 0,-12 Z" transform="rotate(90)" stroke-width="1.3"/>
<path d="M0,-12 C-8,-26 -6,-42 0,-48 C6,-42 8,-26 0,-12 Z" transform="rotate(135)" stroke-width="1.3"/>
<path d="M0,-12 C-8,-26 -6,-42 0,-48 C6,-42 8,-26 0,-12 Z" transform="rotate(180)" stroke-width="1.3"/>
<path d="M0,-12 C-8,-26 -6,-42 0,-48 C6,-42 8,-26 0,-12 Z" transform="rotate(225)" stroke-width="1.3"/>
<path d="M0,-12 C-8,-26 -6,-42 0,-48 C6,-42 8,-26 0,-12 Z" transform="rotate(270)" stroke-width="1.3"/>
<path d="M0,-12 C-8,-26 -6,-42 0,-48 C6,-42 8,-26 0,-12 Z" transform="rotate(315)" stroke-width="1.3"/>
<g transform="rotate(0)"><circle cx="0" cy="-100" r="3.5"/><path d="M-12,-76 C-24,-86 -18,-98 -8,-92 M12,-76 C24,-86 18,-98 8,-92" stroke-width="1.4"/></g>
<g transform="rotate(90)"><circle cx="0" cy="-100" r="3.5"/><path d="M-12,-76 C-24,-86 -18,-98 -8,-92 M12,-76 C24,-86 18,-98 8,-92" stroke-width="1.4"/></g>
<g transform="rotate(180)"><circle cx="0" cy="-100" r="3.5"/><path d="M-12,-76 C-24,-86 -18,-98 -8,-92 M12,-76 C24,-86 18,-98 8,-92" stroke-width="1.4"/></g>
<g transform="rotate(270)"><circle cx="0" cy="-100" r="3.5"/><path d="M-12,-76 C-24,-86 -18,-98 -8,-92 M12,-76 C24,-86 18,-98 8,-92" stroke-width="1.4"/></g>
<circle cx="0" cy="0" r="10" stroke-width="1.8"/><circle cx="0" cy="0" r="4" fill="#C59849"/>
</g>

    <g id="pucuk-rebung-right" transform="translate(2215,885) scale(1.0)" fill="none" stroke="#C29446" opacity="0.78">
      <path d="M-85,0 C-55,-45 -25,-105 0,-175 C25,-105 55,-45 85,0 Z" stroke-width="2"/>
      <path d="M-66,0 C-42,-38 -18,-86 0,-142 C18,-86 42,-38 66,0 Z" stroke-width="1.6"/>
      <path d="M-44,0 C-26,-28 -12,-62 0,-102 C12,-62 26,-28 44,0 Z" stroke-width="1.4"/>
      <circle cx="0" cy="-184" r="5" fill="#C29446"/>
      <path d="M-12,-165 C-22,-175 -14,-188 -4,-182 M12,-165 C22,-175 14,-188 4,-182" stroke-width="1.4"/>
      <circle cx="0" cy="-42" r="16" stroke-width="1.5"/><circle cx="0" cy="-42" r="7" stroke-width="1.3"/>
      <circle cx="-38" cy="-26" r="11" stroke-width="1.4"/><circle cx="38" cy="-26" r="11" stroke-width="1.4"/>
      <circle cx="0" cy="-84" r="10" stroke-width="1.4"/><circle cx="0" cy="-115" r="6" stroke-width="1.3"/>
      <path d="M-76,-4 Q-58,-22 -40,-4 Q-20,-22 0,-4 Q20,-22 40,-4 Q58,-22 76,-4" stroke-width="1.5"/>
    </g>
    <g id="pucuk-rebung-bottom-1" transform="translate(1315,1528) scale(0.92)" fill="none" stroke="#C29446" opacity="0.75">
      <path d="M-85,0 C-55,-45 -25,-105 0,-175 C25,-105 55,-45 85,0 Z" stroke-width="2"/>
      <path d="M-66,0 C-42,-38 -18,-86 0,-142 C18,-86 42,-38 66,0 Z" stroke-width="1.6"/>
      <path d="M-44,0 C-26,-28 -12,-62 0,-102 C12,-62 26,-28 44,0 Z" stroke-width="1.4"/>
      <circle cx="0" cy="-184" r="5" fill="#C29446"/>
      <path d="M-12,-165 C-22,-175 -14,-188 -4,-182 M12,-165 C22,-175 14,-188 4,-182" stroke-width="1.4"/>
      <circle cx="0" cy="-42" r="16" stroke-width="1.5"/><circle cx="0" cy="-42" r="7" stroke-width="1.3"/>
      <circle cx="-38" cy="-26" r="11" stroke-width="1.4"/><circle cx="38" cy="-26" r="11" stroke-width="1.4"/>
      <circle cx="0" cy="-84" r="10" stroke-width="1.4"/><circle cx="0" cy="-115" r="6" stroke-width="1.3"/>
      <path d="M-76,-4 Q-58,-22 -40,-4 Q-20,-22 0,-4 Q20,-22 40,-4 Q58,-22 76,-4" stroke-width="1.5"/>
    </g>
    <g id="pucuk-rebung-bottom-2" transform="translate(1195,1528) scale(0.75)" fill="none" stroke="#C29446" opacity="0.72">
      <path d="M-85,0 C-55,-45 -25,-105 0,-175 C25,-105 55,-45 85,0 Z" stroke-width="2"/>
      <path d="M-66,0 C-42,-38 -18,-86 0,-142 C18,-86 42,-38 66,0 Z" stroke-width="1.6"/>
      <path d="M-44,0 C-26,-28 -12,-62 0,-102 C12,-62 26,-28 44,0 Z" stroke-width="1.4"/>
      <circle cx="0" cy="-184" r="5" fill="#C29446"/>
      <path d="M-12,-165 C-22,-175 -14,-188 -4,-182 M12,-165 C22,-175 14,-188 4,-182" stroke-width="1.4"/>
      <circle cx="0" cy="-42" r="16" stroke-width="1.5"/><circle cx="0" cy="-42" r="7" stroke-width="1.3"/>
      <circle cx="-38" cy="-26" r="11" stroke-width="1.4"/><circle cx="38" cy="-26" r="11" stroke-width="1.4"/>
      <circle cx="0" cy="-84" r="10" stroke-width="1.4"/><circle cx="0" cy="-115" r="6" stroke-width="1.3"/>
      <path d="M-76,-4 Q-58,-22 -40,-4 Q-20,-22 0,-4 Q20,-22 40,-4 Q58,-22 76,-4" stroke-width="1.5"/>
    </g>

    <g id="awan-larat-scroll" transform="translate(2335, 690)" fill="url(#gold-soft-v3)" stroke="#9C732C" stroke-width="1.5" opacity="0.82">
      <path d="M0,90 C-35,60 -45,10 -15,-25 C10,-55 50,-45 45,-15 C40,10 10,15 5,-5 C2,-18 18,-25 22,-12 C12,-15 8,-5 15,2 C28,12 52,-5 55,-32 C58,-68 15,-85 -22,-55 C-62,-22 -55,48 -15,95 Z"/>
      <path d="M-12,35 C-45,25 -75,45 -85,75 C-60,65 -35,65 -15,78 Z"/>
      <path d="M-20,-15 C-55,-35 -75,-75 -65,-110 C-45,-85 -25,-65 -12,-35 Z"/>
      <path d="M15,-55 C15,-95 45,-125 75,-135 C55,-105 45,-80 35,-50 Z"/>
    </g>
  </g></g></g>

  <g class="parallax-skyline"><g class="anim-skyline"><g id="layer-petronas-towers">
    <g id="petronas-tower-left" transform="translate(1735,645)">
<line x1="0" y1="0" x2="0" y2="75" stroke="#B78C40" stroke-width="4"/>
<circle cx="0" cy="40" r="5" fill="#B78C40"/>
<polygon points="-8,75 8,75 12,115 -12,115" fill="url(#gold-soft-v3)" stroke="#FFF5DE" stroke-width="1.5"/>
<rect x="-18" y="115" width="36" height="45" fill="url(#gold-soft-v3)" stroke="#FFF5DE" stroke-width="1.6"/>
<line x1="-15" y1="125" x2="15" y2="125" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-10" y1="121" x2="-10" y2="129" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="0" y1="121" x2="0" y2="129" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="10" y1="121" x2="10" y2="129" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-15" y1="137" x2="15" y2="137" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-10" y1="133" x2="-10" y2="141" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="0" y1="133" x2="0" y2="141" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="10" y1="133" x2="10" y2="141" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-15" y1="149" x2="15" y2="149" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-10" y1="145" x2="-10" y2="153" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="0" y1="145" x2="0" y2="153" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="10" y1="145" x2="10" y2="153" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<rect x="-26" y="160" width="52" height="55" fill="url(#gold-soft-v3)" stroke="#FFF5DE" stroke-width="1.6"/>
<line x1="-23" y1="170" x2="23" y2="170" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-18" y1="166" x2="-18" y2="174" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-8" y1="166" x2="-8" y2="174" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="2" y1="166" x2="2" y2="174" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="12" y1="166" x2="12" y2="174" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-23" y1="182" x2="23" y2="182" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-18" y1="178" x2="-18" y2="186" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-8" y1="178" x2="-8" y2="186" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="2" y1="178" x2="2" y2="186" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="12" y1="178" x2="12" y2="186" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-23" y1="194" x2="23" y2="194" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-18" y1="190" x2="-18" y2="198" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-8" y1="190" x2="-8" y2="198" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="2" y1="190" x2="2" y2="198" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="12" y1="190" x2="12" y2="198" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-23" y1="206" x2="23" y2="206" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-18" y1="202" x2="-18" y2="210" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-8" y1="202" x2="-8" y2="210" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="2" y1="202" x2="2" y2="210" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="12" y1="202" x2="12" y2="210" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<rect x="-34" y="215" width="68" height="75" fill="url(#gold-soft-v3)" stroke="#FFF5DE" stroke-width="1.6"/>
<line x1="-31" y1="225" x2="31" y2="225" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-26" y1="221" x2="-26" y2="229" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-16" y1="221" x2="-16" y2="229" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-6" y1="221" x2="-6" y2="229" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="4" y1="221" x2="4" y2="229" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="14" y1="221" x2="14" y2="229" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="24" y1="221" x2="24" y2="229" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-31" y1="237" x2="31" y2="237" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-26" y1="233" x2="-26" y2="241" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-16" y1="233" x2="-16" y2="241" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-6" y1="233" x2="-6" y2="241" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="4" y1="233" x2="4" y2="241" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="14" y1="233" x2="14" y2="241" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="24" y1="233" x2="24" y2="241" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-31" y1="249" x2="31" y2="249" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-26" y1="245" x2="-26" y2="253" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-16" y1="245" x2="-16" y2="253" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-6" y1="245" x2="-6" y2="253" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="4" y1="245" x2="4" y2="253" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="14" y1="245" x2="14" y2="253" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="24" y1="245" x2="24" y2="253" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-31" y1="261" x2="31" y2="261" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-26" y1="257" x2="-26" y2="265" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-16" y1="257" x2="-16" y2="265" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-6" y1="257" x2="-6" y2="265" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="4" y1="257" x2="4" y2="265" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="14" y1="257" x2="14" y2="265" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="24" y1="257" x2="24" y2="265" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-31" y1="273" x2="31" y2="273" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-26" y1="269" x2="-26" y2="277" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-16" y1="269" x2="-16" y2="277" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-6" y1="269" x2="-6" y2="277" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="4" y1="269" x2="4" y2="277" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="14" y1="269" x2="14" y2="277" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="24" y1="269" x2="24" y2="277" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-31" y1="285" x2="31" y2="285" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-26" y1="281" x2="-26" y2="289" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-16" y1="281" x2="-16" y2="289" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-6" y1="281" x2="-6" y2="289" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="4" y1="281" x2="4" y2="289" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="14" y1="281" x2="14" y2="289" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="24" y1="281" x2="24" y2="289" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<rect x="-42" y="290" width="84" height="190" fill="url(#gold-soft-v3)" stroke="#FFF5DE" stroke-width="1.6"/>
<line x1="-39" y1="300" x2="39" y2="300" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-34" y1="296" x2="-34" y2="304" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-24" y1="296" x2="-24" y2="304" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-14" y1="296" x2="-14" y2="304" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-4" y1="296" x2="-4" y2="304" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="6" y1="296" x2="6" y2="304" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="16" y1="296" x2="16" y2="304" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="26" y1="296" x2="26" y2="304" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-39" y1="312" x2="39" y2="312" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-34" y1="308" x2="-34" y2="316" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-24" y1="308" x2="-24" y2="316" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-14" y1="308" x2="-14" y2="316" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-4" y1="308" x2="-4" y2="316" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="6" y1="308" x2="6" y2="316" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="16" y1="308" x2="16" y2="316" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="26" y1="308" x2="26" y2="316" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-39" y1="324" x2="39" y2="324" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-34" y1="320" x2="-34" y2="328" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-24" y1="320" x2="-24" y2="328" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-14" y1="320" x2="-14" y2="328" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-4" y1="320" x2="-4" y2="328" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="6" y1="320" x2="6" y2="328" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="16" y1="320" x2="16" y2="328" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="26" y1="320" x2="26" y2="328" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-39" y1="336" x2="39" y2="336" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-34" y1="332" x2="-34" y2="340" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-24" y1="332" x2="-24" y2="340" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-14" y1="332" x2="-14" y2="340" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-4" y1="332" x2="-4" y2="340" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="6" y1="332" x2="6" y2="340" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="16" y1="332" x2="16" y2="340" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="26" y1="332" x2="26" y2="340" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-39" y1="348" x2="39" y2="348" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-34" y1="344" x2="-34" y2="352" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-24" y1="344" x2="-24" y2="352" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-14" y1="344" x2="-14" y2="352" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-4" y1="344" x2="-4" y2="352" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="6" y1="344" x2="6" y2="352" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="16" y1="344" x2="16" y2="352" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="26" y1="344" x2="26" y2="352" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-39" y1="360" x2="39" y2="360" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-34" y1="356" x2="-34" y2="364" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-24" y1="356" x2="-24" y2="364" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-14" y1="356" x2="-14" y2="364" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-4" y1="356" x2="-4" y2="364" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="6" y1="356" x2="6" y2="364" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="16" y1="356" x2="16" y2="364" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="26" y1="356" x2="26" y2="364" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-39" y1="372" x2="39" y2="372" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-34" y1="368" x2="-34" y2="376" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-24" y1="368" x2="-24" y2="376" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-14" y1="368" x2="-14" y2="376" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-4" y1="368" x2="-4" y2="376" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="6" y1="368" x2="6" y2="376" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="16" y1="368" x2="16" y2="376" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="26" y1="368" x2="26" y2="376" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-39" y1="384" x2="39" y2="384" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-34" y1="380" x2="-34" y2="388" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-24" y1="380" x2="-24" y2="388" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-14" y1="380" x2="-14" y2="388" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-4" y1="380" x2="-4" y2="388" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="6" y1="380" x2="6" y2="388" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="16" y1="380" x2="16" y2="388" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="26" y1="380" x2="26" y2="388" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-39" y1="396" x2="39" y2="396" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-34" y1="392" x2="-34" y2="400" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-24" y1="392" x2="-24" y2="400" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-14" y1="392" x2="-14" y2="400" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-4" y1="392" x2="-4" y2="400" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="6" y1="392" x2="6" y2="400" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="16" y1="392" x2="16" y2="400" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="26" y1="392" x2="26" y2="400" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-39" y1="408" x2="39" y2="408" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-34" y1="404" x2="-34" y2="412" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-24" y1="404" x2="-24" y2="412" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-14" y1="404" x2="-14" y2="412" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-4" y1="404" x2="-4" y2="412" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="6" y1="404" x2="6" y2="412" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="16" y1="404" x2="16" y2="412" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="26" y1="404" x2="26" y2="412" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-39" y1="420" x2="39" y2="420" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-34" y1="416" x2="-34" y2="424" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-24" y1="416" x2="-24" y2="424" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-14" y1="416" x2="-14" y2="424" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-4" y1="416" x2="-4" y2="424" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="6" y1="416" x2="6" y2="424" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="16" y1="416" x2="16" y2="424" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="26" y1="416" x2="26" y2="424" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-39" y1="432" x2="39" y2="432" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-34" y1="428" x2="-34" y2="436" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-24" y1="428" x2="-24" y2="436" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-14" y1="428" x2="-14" y2="436" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-4" y1="428" x2="-4" y2="436" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="6" y1="428" x2="6" y2="436" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="16" y1="428" x2="16" y2="436" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="26" y1="428" x2="26" y2="436" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-39" y1="444" x2="39" y2="444" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-34" y1="440" x2="-34" y2="448" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-24" y1="440" x2="-24" y2="448" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-14" y1="440" x2="-14" y2="448" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-4" y1="440" x2="-4" y2="448" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="6" y1="440" x2="6" y2="448" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="16" y1="440" x2="16" y2="448" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="26" y1="440" x2="26" y2="448" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-39" y1="456" x2="39" y2="456" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-34" y1="452" x2="-34" y2="460" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-24" y1="452" x2="-24" y2="460" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-14" y1="452" x2="-14" y2="460" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-4" y1="452" x2="-4" y2="460" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="6" y1="452" x2="6" y2="460" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="16" y1="452" x2="16" y2="460" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="26" y1="452" x2="26" y2="460" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-39" y1="468" x2="39" y2="468" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-34" y1="464" x2="-34" y2="472" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-24" y1="464" x2="-24" y2="472" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-14" y1="464" x2="-14" y2="472" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-4" y1="464" x2="-4" y2="472" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="6" y1="464" x2="6" y2="472" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="16" y1="464" x2="16" y2="472" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="26" y1="464" x2="26" y2="472" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<rect x="-50" y="480" width="100" height="405" fill="url(#gold-soft-v3)" stroke="#FFF5DE" stroke-width="1.6"/>
<line x1="-47" y1="490" x2="47" y2="490" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="486" x2="-42" y2="494" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="486" x2="-32" y2="494" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="486" x2="-22" y2="494" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="486" x2="-12" y2="494" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="486" x2="-2" y2="494" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="486" x2="8" y2="494" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="486" x2="18" y2="494" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="486" x2="28" y2="494" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="486" x2="38" y2="494" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="502" x2="47" y2="502" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="498" x2="-42" y2="506" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="498" x2="-32" y2="506" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="498" x2="-22" y2="506" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="498" x2="-12" y2="506" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="498" x2="-2" y2="506" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="498" x2="8" y2="506" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="498" x2="18" y2="506" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="498" x2="28" y2="506" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="498" x2="38" y2="506" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="514" x2="47" y2="514" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="510" x2="-42" y2="518" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="510" x2="-32" y2="518" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="510" x2="-22" y2="518" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="510" x2="-12" y2="518" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="510" x2="-2" y2="518" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="510" x2="8" y2="518" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="510" x2="18" y2="518" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="510" x2="28" y2="518" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="510" x2="38" y2="518" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="526" x2="47" y2="526" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="522" x2="-42" y2="530" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="522" x2="-32" y2="530" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="522" x2="-22" y2="530" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="522" x2="-12" y2="530" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="522" x2="-2" y2="530" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="522" x2="8" y2="530" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="522" x2="18" y2="530" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="522" x2="28" y2="530" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="522" x2="38" y2="530" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="538" x2="47" y2="538" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="534" x2="-42" y2="542" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="534" x2="-32" y2="542" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="534" x2="-22" y2="542" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="534" x2="-12" y2="542" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="534" x2="-2" y2="542" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="534" x2="8" y2="542" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="534" x2="18" y2="542" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="534" x2="28" y2="542" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="534" x2="38" y2="542" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="550" x2="47" y2="550" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="546" x2="-42" y2="554" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="546" x2="-32" y2="554" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="546" x2="-22" y2="554" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="546" x2="-12" y2="554" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="546" x2="-2" y2="554" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="546" x2="8" y2="554" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="546" x2="18" y2="554" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="546" x2="28" y2="554" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="546" x2="38" y2="554" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="562" x2="47" y2="562" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="558" x2="-42" y2="566" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="558" x2="-32" y2="566" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="558" x2="-22" y2="566" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="558" x2="-12" y2="566" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="558" x2="-2" y2="566" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="558" x2="8" y2="566" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="558" x2="18" y2="566" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="558" x2="28" y2="566" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="558" x2="38" y2="566" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="574" x2="47" y2="574" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="570" x2="-42" y2="578" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="570" x2="-32" y2="578" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="570" x2="-22" y2="578" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="570" x2="-12" y2="578" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="570" x2="-2" y2="578" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="570" x2="8" y2="578" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="570" x2="18" y2="578" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="570" x2="28" y2="578" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="570" x2="38" y2="578" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="586" x2="47" y2="586" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="582" x2="-42" y2="590" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="582" x2="-32" y2="590" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="582" x2="-22" y2="590" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="582" x2="-12" y2="590" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="582" x2="-2" y2="590" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="582" x2="8" y2="590" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="582" x2="18" y2="590" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="582" x2="28" y2="590" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="582" x2="38" y2="590" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="598" x2="47" y2="598" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="594" x2="-42" y2="602" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="594" x2="-32" y2="602" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="594" x2="-22" y2="602" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="594" x2="-12" y2="602" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="594" x2="-2" y2="602" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="594" x2="8" y2="602" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="594" x2="18" y2="602" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="594" x2="28" y2="602" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="594" x2="38" y2="602" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="610" x2="47" y2="610" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="606" x2="-42" y2="614" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="606" x2="-32" y2="614" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="606" x2="-22" y2="614" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="606" x2="-12" y2="614" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="606" x2="-2" y2="614" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="606" x2="8" y2="614" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="606" x2="18" y2="614" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="606" x2="28" y2="614" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="606" x2="38" y2="614" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="622" x2="47" y2="622" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="618" x2="-42" y2="626" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="618" x2="-32" y2="626" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="618" x2="-22" y2="626" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="618" x2="-12" y2="626" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="618" x2="-2" y2="626" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="618" x2="8" y2="626" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="618" x2="18" y2="626" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="618" x2="28" y2="626" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="618" x2="38" y2="626" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="634" x2="47" y2="634" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="630" x2="-42" y2="638" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="630" x2="-32" y2="638" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="630" x2="-22" y2="638" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="630" x2="-12" y2="638" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="630" x2="-2" y2="638" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="630" x2="8" y2="638" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="630" x2="18" y2="638" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="630" x2="28" y2="638" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="630" x2="38" y2="638" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="646" x2="47" y2="646" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="642" x2="-42" y2="650" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="642" x2="-32" y2="650" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="642" x2="-22" y2="650" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="642" x2="-12" y2="650" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="642" x2="-2" y2="650" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="642" x2="8" y2="650" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="642" x2="18" y2="650" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="642" x2="28" y2="650" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="642" x2="38" y2="650" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="658" x2="47" y2="658" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="654" x2="-42" y2="662" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="654" x2="-32" y2="662" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="654" x2="-22" y2="662" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="654" x2="-12" y2="662" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="654" x2="-2" y2="662" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="654" x2="8" y2="662" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="654" x2="18" y2="662" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="654" x2="28" y2="662" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="654" x2="38" y2="662" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="670" x2="47" y2="670" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="666" x2="-42" y2="674" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="666" x2="-32" y2="674" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="666" x2="-22" y2="674" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="666" x2="-12" y2="674" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="666" x2="-2" y2="674" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="666" x2="8" y2="674" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="666" x2="18" y2="674" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="666" x2="28" y2="674" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="666" x2="38" y2="674" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="682" x2="47" y2="682" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="678" x2="-42" y2="686" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="678" x2="-32" y2="686" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="678" x2="-22" y2="686" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="678" x2="-12" y2="686" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="678" x2="-2" y2="686" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="678" x2="8" y2="686" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="678" x2="18" y2="686" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="678" x2="28" y2="686" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="678" x2="38" y2="686" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="694" x2="47" y2="694" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="690" x2="-42" y2="698" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="690" x2="-32" y2="698" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="690" x2="-22" y2="698" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="690" x2="-12" y2="698" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="690" x2="-2" y2="698" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="690" x2="8" y2="698" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="690" x2="18" y2="698" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="690" x2="28" y2="698" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="690" x2="38" y2="698" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="706" x2="47" y2="706" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="702" x2="-42" y2="710" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="702" x2="-32" y2="710" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="702" x2="-22" y2="710" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="702" x2="-12" y2="710" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="702" x2="-2" y2="710" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="702" x2="8" y2="710" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="702" x2="18" y2="710" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="702" x2="28" y2="710" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="702" x2="38" y2="710" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="718" x2="47" y2="718" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="714" x2="-42" y2="722" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="714" x2="-32" y2="722" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="714" x2="-22" y2="722" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="714" x2="-12" y2="722" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="714" x2="-2" y2="722" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="714" x2="8" y2="722" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="714" x2="18" y2="722" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="714" x2="28" y2="722" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="714" x2="38" y2="722" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="730" x2="47" y2="730" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="726" x2="-42" y2="734" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="726" x2="-32" y2="734" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="726" x2="-22" y2="734" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="726" x2="-12" y2="734" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="726" x2="-2" y2="734" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="726" x2="8" y2="734" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="726" x2="18" y2="734" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="726" x2="28" y2="734" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="726" x2="38" y2="734" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="742" x2="47" y2="742" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="738" x2="-42" y2="746" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="738" x2="-32" y2="746" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="738" x2="-22" y2="746" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="738" x2="-12" y2="746" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="738" x2="-2" y2="746" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="738" x2="8" y2="746" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="738" x2="18" y2="746" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="738" x2="28" y2="746" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="738" x2="38" y2="746" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="754" x2="47" y2="754" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="750" x2="-42" y2="758" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="750" x2="-32" y2="758" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="750" x2="-22" y2="758" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="750" x2="-12" y2="758" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="750" x2="-2" y2="758" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="750" x2="8" y2="758" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="750" x2="18" y2="758" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="750" x2="28" y2="758" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="750" x2="38" y2="758" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="766" x2="47" y2="766" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="762" x2="-42" y2="770" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="762" x2="-32" y2="770" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="762" x2="-22" y2="770" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="762" x2="-12" y2="770" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="762" x2="-2" y2="770" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="762" x2="8" y2="770" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="762" x2="18" y2="770" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="762" x2="28" y2="770" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="762" x2="38" y2="770" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="778" x2="47" y2="778" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="774" x2="-42" y2="782" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="774" x2="-32" y2="782" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="774" x2="-22" y2="782" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="774" x2="-12" y2="782" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="774" x2="-2" y2="782" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="774" x2="8" y2="782" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="774" x2="18" y2="782" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="774" x2="28" y2="782" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="774" x2="38" y2="782" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="790" x2="47" y2="790" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="786" x2="-42" y2="794" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="786" x2="-32" y2="794" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="786" x2="-22" y2="794" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="786" x2="-12" y2="794" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="786" x2="-2" y2="794" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="786" x2="8" y2="794" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="786" x2="18" y2="794" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="786" x2="28" y2="794" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="786" x2="38" y2="794" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="802" x2="47" y2="802" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="798" x2="-42" y2="806" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="798" x2="-32" y2="806" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="798" x2="-22" y2="806" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="798" x2="-12" y2="806" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="798" x2="-2" y2="806" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="798" x2="8" y2="806" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="798" x2="18" y2="806" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="798" x2="28" y2="806" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="798" x2="38" y2="806" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="814" x2="47" y2="814" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="810" x2="-42" y2="818" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="810" x2="-32" y2="818" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="810" x2="-22" y2="818" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="810" x2="-12" y2="818" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="810" x2="-2" y2="818" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="810" x2="8" y2="818" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="810" x2="18" y2="818" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="810" x2="28" y2="818" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="810" x2="38" y2="818" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="826" x2="47" y2="826" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="822" x2="-42" y2="830" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="822" x2="-32" y2="830" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="822" x2="-22" y2="830" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="822" x2="-12" y2="830" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="822" x2="-2" y2="830" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="822" x2="8" y2="830" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="822" x2="18" y2="830" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="822" x2="28" y2="830" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="822" x2="38" y2="830" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="838" x2="47" y2="838" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="834" x2="-42" y2="842" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="834" x2="-32" y2="842" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="834" x2="-22" y2="842" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="834" x2="-12" y2="842" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="834" x2="-2" y2="842" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="834" x2="8" y2="842" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="834" x2="18" y2="842" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="834" x2="28" y2="842" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="834" x2="38" y2="842" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="850" x2="47" y2="850" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="846" x2="-42" y2="854" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="846" x2="-32" y2="854" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="846" x2="-22" y2="854" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="846" x2="-12" y2="854" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="846" x2="-2" y2="854" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="846" x2="8" y2="854" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="846" x2="18" y2="854" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="846" x2="28" y2="854" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="846" x2="38" y2="854" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="862" x2="47" y2="862" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="858" x2="-42" y2="866" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="858" x2="-32" y2="866" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="858" x2="-22" y2="866" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="858" x2="-12" y2="866" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="858" x2="-2" y2="866" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="858" x2="8" y2="866" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="858" x2="18" y2="866" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="858" x2="28" y2="866" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="858" x2="38" y2="866" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="874" x2="47" y2="874" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="870" x2="-42" y2="878" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="870" x2="-32" y2="878" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="870" x2="-22" y2="878" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="870" x2="-12" y2="878" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="870" x2="-2" y2="878" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="870" x2="8" y2="878" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="870" x2="18" y2="878" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="870" x2="28" y2="878" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="870" x2="38" y2="878" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<g stroke="#FFF5DE" stroke-width="1.5" opacity="0.9">
<line x1="-15" y1="215" x2="-15" y2="885"/><line x1="15" y1="215" x2="15" y2="885"/>
<line x1="-32" y1="480" x2="-32" y2="885"/><line x1="32" y1="480" x2="32" y2="885"/>
</g></g>
    <g id="petronas-skybridge" transform="translate(1840, 1115)">
      <rect x="-55" y="0" width="110" height="16" fill="#7D9677" stroke="#FFF5DE" stroke-width="1.6"/>
      <line x1="-55" y1="52" x2="-12" y2="16" stroke="#8C9A76" stroke-width="5.5"/>
      <line x1="55" y1="52" x2="12" y2="16" stroke="#4D7E73" stroke-width="5.5"/>
      <line x1="-55" y1="52" x2="-12" y2="16" stroke="#FFF5DE" stroke-width="1.2"/>
      <line x1="55" y1="52" x2="12" y2="16" stroke="#FFF5DE" stroke-width="1.2"/>
    </g>
    <g id="petronas-tower-right" transform="translate(1945,645)">
<line x1="0" y1="0" x2="0" y2="75" stroke="#266158" stroke-width="4"/>
<circle cx="0" cy="40" r="5" fill="#266158"/>
<polygon points="-8,75 8,75 12,115 -12,115" fill="url(#teal-grad-v3)" stroke="#FFF5DE" stroke-width="1.5"/>
<rect x="-18" y="115" width="36" height="45" fill="url(#teal-grad-v3)" stroke="#FFF5DE" stroke-width="1.6"/>
<line x1="-15" y1="125" x2="15" y2="125" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-10" y1="121" x2="-10" y2="129" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="0" y1="121" x2="0" y2="129" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="10" y1="121" x2="10" y2="129" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-15" y1="137" x2="15" y2="137" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-10" y1="133" x2="-10" y2="141" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="0" y1="133" x2="0" y2="141" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="10" y1="133" x2="10" y2="141" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-15" y1="149" x2="15" y2="149" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-10" y1="145" x2="-10" y2="153" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="0" y1="145" x2="0" y2="153" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="10" y1="145" x2="10" y2="153" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<rect x="-26" y="160" width="52" height="55" fill="url(#teal-grad-v3)" stroke="#FFF5DE" stroke-width="1.6"/>
<line x1="-23" y1="170" x2="23" y2="170" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-18" y1="166" x2="-18" y2="174" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-8" y1="166" x2="-8" y2="174" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="2" y1="166" x2="2" y2="174" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="12" y1="166" x2="12" y2="174" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-23" y1="182" x2="23" y2="182" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-18" y1="178" x2="-18" y2="186" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-8" y1="178" x2="-8" y2="186" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="2" y1="178" x2="2" y2="186" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="12" y1="178" x2="12" y2="186" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-23" y1="194" x2="23" y2="194" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-18" y1="190" x2="-18" y2="198" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-8" y1="190" x2="-8" y2="198" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="2" y1="190" x2="2" y2="198" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="12" y1="190" x2="12" y2="198" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-23" y1="206" x2="23" y2="206" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-18" y1="202" x2="-18" y2="210" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-8" y1="202" x2="-8" y2="210" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="2" y1="202" x2="2" y2="210" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="12" y1="202" x2="12" y2="210" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<rect x="-34" y="215" width="68" height="75" fill="url(#teal-grad-v3)" stroke="#FFF5DE" stroke-width="1.6"/>
<line x1="-31" y1="225" x2="31" y2="225" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-26" y1="221" x2="-26" y2="229" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-16" y1="221" x2="-16" y2="229" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-6" y1="221" x2="-6" y2="229" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="4" y1="221" x2="4" y2="229" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="14" y1="221" x2="14" y2="229" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="24" y1="221" x2="24" y2="229" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-31" y1="237" x2="31" y2="237" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-26" y1="233" x2="-26" y2="241" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-16" y1="233" x2="-16" y2="241" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-6" y1="233" x2="-6" y2="241" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="4" y1="233" x2="4" y2="241" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="14" y1="233" x2="14" y2="241" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="24" y1="233" x2="24" y2="241" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-31" y1="249" x2="31" y2="249" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-26" y1="245" x2="-26" y2="253" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-16" y1="245" x2="-16" y2="253" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-6" y1="245" x2="-6" y2="253" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="4" y1="245" x2="4" y2="253" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="14" y1="245" x2="14" y2="253" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="24" y1="245" x2="24" y2="253" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-31" y1="261" x2="31" y2="261" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-26" y1="257" x2="-26" y2="265" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-16" y1="257" x2="-16" y2="265" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-6" y1="257" x2="-6" y2="265" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="4" y1="257" x2="4" y2="265" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="14" y1="257" x2="14" y2="265" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="24" y1="257" x2="24" y2="265" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-31" y1="273" x2="31" y2="273" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-26" y1="269" x2="-26" y2="277" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-16" y1="269" x2="-16" y2="277" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-6" y1="269" x2="-6" y2="277" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="4" y1="269" x2="4" y2="277" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="14" y1="269" x2="14" y2="277" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="24" y1="269" x2="24" y2="277" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-31" y1="285" x2="31" y2="285" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-26" y1="281" x2="-26" y2="289" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-16" y1="281" x2="-16" y2="289" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-6" y1="281" x2="-6" y2="289" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="4" y1="281" x2="4" y2="289" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="14" y1="281" x2="14" y2="289" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="24" y1="281" x2="24" y2="289" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<rect x="-42" y="290" width="84" height="190" fill="url(#teal-grad-v3)" stroke="#FFF5DE" stroke-width="1.6"/>
<line x1="-39" y1="300" x2="39" y2="300" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-34" y1="296" x2="-34" y2="304" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-24" y1="296" x2="-24" y2="304" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-14" y1="296" x2="-14" y2="304" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-4" y1="296" x2="-4" y2="304" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="6" y1="296" x2="6" y2="304" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="16" y1="296" x2="16" y2="304" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="26" y1="296" x2="26" y2="304" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-39" y1="312" x2="39" y2="312" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-34" y1="308" x2="-34" y2="316" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-24" y1="308" x2="-24" y2="316" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-14" y1="308" x2="-14" y2="316" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-4" y1="308" x2="-4" y2="316" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="6" y1="308" x2="6" y2="316" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="16" y1="308" x2="16" y2="316" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="26" y1="308" x2="26" y2="316" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-39" y1="324" x2="39" y2="324" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-34" y1="320" x2="-34" y2="328" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-24" y1="320" x2="-24" y2="328" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-14" y1="320" x2="-14" y2="328" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-4" y1="320" x2="-4" y2="328" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="6" y1="320" x2="6" y2="328" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="16" y1="320" x2="16" y2="328" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="26" y1="320" x2="26" y2="328" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-39" y1="336" x2="39" y2="336" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-34" y1="332" x2="-34" y2="340" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-24" y1="332" x2="-24" y2="340" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-14" y1="332" x2="-14" y2="340" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-4" y1="332" x2="-4" y2="340" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="6" y1="332" x2="6" y2="340" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="16" y1="332" x2="16" y2="340" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="26" y1="332" x2="26" y2="340" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-39" y1="348" x2="39" y2="348" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-34" y1="344" x2="-34" y2="352" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-24" y1="344" x2="-24" y2="352" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-14" y1="344" x2="-14" y2="352" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-4" y1="344" x2="-4" y2="352" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="6" y1="344" x2="6" y2="352" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="16" y1="344" x2="16" y2="352" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="26" y1="344" x2="26" y2="352" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-39" y1="360" x2="39" y2="360" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-34" y1="356" x2="-34" y2="364" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-24" y1="356" x2="-24" y2="364" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-14" y1="356" x2="-14" y2="364" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-4" y1="356" x2="-4" y2="364" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="6" y1="356" x2="6" y2="364" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="16" y1="356" x2="16" y2="364" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="26" y1="356" x2="26" y2="364" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-39" y1="372" x2="39" y2="372" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-34" y1="368" x2="-34" y2="376" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-24" y1="368" x2="-24" y2="376" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-14" y1="368" x2="-14" y2="376" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-4" y1="368" x2="-4" y2="376" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="6" y1="368" x2="6" y2="376" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="16" y1="368" x2="16" y2="376" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="26" y1="368" x2="26" y2="376" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-39" y1="384" x2="39" y2="384" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-34" y1="380" x2="-34" y2="388" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-24" y1="380" x2="-24" y2="388" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-14" y1="380" x2="-14" y2="388" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-4" y1="380" x2="-4" y2="388" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="6" y1="380" x2="6" y2="388" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="16" y1="380" x2="16" y2="388" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="26" y1="380" x2="26" y2="388" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-39" y1="396" x2="39" y2="396" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-34" y1="392" x2="-34" y2="400" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-24" y1="392" x2="-24" y2="400" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-14" y1="392" x2="-14" y2="400" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-4" y1="392" x2="-4" y2="400" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="6" y1="392" x2="6" y2="400" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="16" y1="392" x2="16" y2="400" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="26" y1="392" x2="26" y2="400" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-39" y1="408" x2="39" y2="408" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-34" y1="404" x2="-34" y2="412" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-24" y1="404" x2="-24" y2="412" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-14" y1="404" x2="-14" y2="412" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-4" y1="404" x2="-4" y2="412" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="6" y1="404" x2="6" y2="412" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="16" y1="404" x2="16" y2="412" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="26" y1="404" x2="26" y2="412" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-39" y1="420" x2="39" y2="420" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-34" y1="416" x2="-34" y2="424" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-24" y1="416" x2="-24" y2="424" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-14" y1="416" x2="-14" y2="424" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-4" y1="416" x2="-4" y2="424" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="6" y1="416" x2="6" y2="424" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="16" y1="416" x2="16" y2="424" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="26" y1="416" x2="26" y2="424" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-39" y1="432" x2="39" y2="432" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-34" y1="428" x2="-34" y2="436" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-24" y1="428" x2="-24" y2="436" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-14" y1="428" x2="-14" y2="436" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-4" y1="428" x2="-4" y2="436" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="6" y1="428" x2="6" y2="436" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="16" y1="428" x2="16" y2="436" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="26" y1="428" x2="26" y2="436" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-39" y1="444" x2="39" y2="444" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-34" y1="440" x2="-34" y2="448" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-24" y1="440" x2="-24" y2="448" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-14" y1="440" x2="-14" y2="448" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-4" y1="440" x2="-4" y2="448" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="6" y1="440" x2="6" y2="448" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="16" y1="440" x2="16" y2="448" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="26" y1="440" x2="26" y2="448" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-39" y1="456" x2="39" y2="456" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-34" y1="452" x2="-34" y2="460" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-24" y1="452" x2="-24" y2="460" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-14" y1="452" x2="-14" y2="460" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-4" y1="452" x2="-4" y2="460" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="6" y1="452" x2="6" y2="460" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="16" y1="452" x2="16" y2="460" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="26" y1="452" x2="26" y2="460" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-39" y1="468" x2="39" y2="468" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-34" y1="464" x2="-34" y2="472" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-24" y1="464" x2="-24" y2="472" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-14" y1="464" x2="-14" y2="472" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-4" y1="464" x2="-4" y2="472" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="6" y1="464" x2="6" y2="472" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="16" y1="464" x2="16" y2="472" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="26" y1="464" x2="26" y2="472" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<rect x="-50" y="480" width="100" height="405" fill="url(#teal-grad-v3)" stroke="#FFF5DE" stroke-width="1.6"/>
<line x1="-47" y1="490" x2="47" y2="490" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="486" x2="-42" y2="494" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="486" x2="-32" y2="494" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="486" x2="-22" y2="494" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="486" x2="-12" y2="494" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="486" x2="-2" y2="494" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="486" x2="8" y2="494" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="486" x2="18" y2="494" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="486" x2="28" y2="494" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="486" x2="38" y2="494" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="502" x2="47" y2="502" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="498" x2="-42" y2="506" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="498" x2="-32" y2="506" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="498" x2="-22" y2="506" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="498" x2="-12" y2="506" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="498" x2="-2" y2="506" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="498" x2="8" y2="506" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="498" x2="18" y2="506" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="498" x2="28" y2="506" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="498" x2="38" y2="506" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="514" x2="47" y2="514" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="510" x2="-42" y2="518" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="510" x2="-32" y2="518" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="510" x2="-22" y2="518" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="510" x2="-12" y2="518" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="510" x2="-2" y2="518" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="510" x2="8" y2="518" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="510" x2="18" y2="518" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="510" x2="28" y2="518" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="510" x2="38" y2="518" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="526" x2="47" y2="526" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="522" x2="-42" y2="530" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="522" x2="-32" y2="530" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="522" x2="-22" y2="530" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="522" x2="-12" y2="530" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="522" x2="-2" y2="530" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="522" x2="8" y2="530" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="522" x2="18" y2="530" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="522" x2="28" y2="530" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="522" x2="38" y2="530" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="538" x2="47" y2="538" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="534" x2="-42" y2="542" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="534" x2="-32" y2="542" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="534" x2="-22" y2="542" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="534" x2="-12" y2="542" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="534" x2="-2" y2="542" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="534" x2="8" y2="542" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="534" x2="18" y2="542" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="534" x2="28" y2="542" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="534" x2="38" y2="542" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="550" x2="47" y2="550" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="546" x2="-42" y2="554" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="546" x2="-32" y2="554" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="546" x2="-22" y2="554" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="546" x2="-12" y2="554" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="546" x2="-2" y2="554" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="546" x2="8" y2="554" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="546" x2="18" y2="554" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="546" x2="28" y2="554" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="546" x2="38" y2="554" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="562" x2="47" y2="562" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="558" x2="-42" y2="566" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="558" x2="-32" y2="566" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="558" x2="-22" y2="566" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="558" x2="-12" y2="566" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="558" x2="-2" y2="566" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="558" x2="8" y2="566" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="558" x2="18" y2="566" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="558" x2="28" y2="566" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="558" x2="38" y2="566" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="574" x2="47" y2="574" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="570" x2="-42" y2="578" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="570" x2="-32" y2="578" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="570" x2="-22" y2="578" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="570" x2="-12" y2="578" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="570" x2="-2" y2="578" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="570" x2="8" y2="578" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="570" x2="18" y2="578" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="570" x2="28" y2="578" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="570" x2="38" y2="578" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="586" x2="47" y2="586" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="582" x2="-42" y2="590" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="582" x2="-32" y2="590" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="582" x2="-22" y2="590" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="582" x2="-12" y2="590" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="582" x2="-2" y2="590" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="582" x2="8" y2="590" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="582" x2="18" y2="590" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="582" x2="28" y2="590" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="582" x2="38" y2="590" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="598" x2="47" y2="598" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="594" x2="-42" y2="602" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="594" x2="-32" y2="602" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="594" x2="-22" y2="602" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="594" x2="-12" y2="602" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="594" x2="-2" y2="602" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="594" x2="8" y2="602" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="594" x2="18" y2="602" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="594" x2="28" y2="602" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="594" x2="38" y2="602" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="610" x2="47" y2="610" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="606" x2="-42" y2="614" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="606" x2="-32" y2="614" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="606" x2="-22" y2="614" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="606" x2="-12" y2="614" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="606" x2="-2" y2="614" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="606" x2="8" y2="614" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="606" x2="18" y2="614" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="606" x2="28" y2="614" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="606" x2="38" y2="614" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="622" x2="47" y2="622" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="618" x2="-42" y2="626" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="618" x2="-32" y2="626" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="618" x2="-22" y2="626" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="618" x2="-12" y2="626" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="618" x2="-2" y2="626" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="618" x2="8" y2="626" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="618" x2="18" y2="626" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="618" x2="28" y2="626" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="618" x2="38" y2="626" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="634" x2="47" y2="634" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="630" x2="-42" y2="638" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="630" x2="-32" y2="638" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="630" x2="-22" y2="638" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="630" x2="-12" y2="638" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="630" x2="-2" y2="638" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="630" x2="8" y2="638" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="630" x2="18" y2="638" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="630" x2="28" y2="638" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="630" x2="38" y2="638" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="646" x2="47" y2="646" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="642" x2="-42" y2="650" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="642" x2="-32" y2="650" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="642" x2="-22" y2="650" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="642" x2="-12" y2="650" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="642" x2="-2" y2="650" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="642" x2="8" y2="650" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="642" x2="18" y2="650" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="642" x2="28" y2="650" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="642" x2="38" y2="650" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="658" x2="47" y2="658" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="654" x2="-42" y2="662" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="654" x2="-32" y2="662" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="654" x2="-22" y2="662" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="654" x2="-12" y2="662" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="654" x2="-2" y2="662" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="654" x2="8" y2="662" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="654" x2="18" y2="662" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="654" x2="28" y2="662" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="654" x2="38" y2="662" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="670" x2="47" y2="670" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="666" x2="-42" y2="674" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="666" x2="-32" y2="674" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="666" x2="-22" y2="674" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="666" x2="-12" y2="674" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="666" x2="-2" y2="674" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="666" x2="8" y2="674" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="666" x2="18" y2="674" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="666" x2="28" y2="674" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="666" x2="38" y2="674" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="682" x2="47" y2="682" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="678" x2="-42" y2="686" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="678" x2="-32" y2="686" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="678" x2="-22" y2="686" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="678" x2="-12" y2="686" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="678" x2="-2" y2="686" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="678" x2="8" y2="686" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="678" x2="18" y2="686" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="678" x2="28" y2="686" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="678" x2="38" y2="686" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="694" x2="47" y2="694" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="690" x2="-42" y2="698" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="690" x2="-32" y2="698" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="690" x2="-22" y2="698" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="690" x2="-12" y2="698" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="690" x2="-2" y2="698" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="690" x2="8" y2="698" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="690" x2="18" y2="698" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="690" x2="28" y2="698" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="690" x2="38" y2="698" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="706" x2="47" y2="706" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="702" x2="-42" y2="710" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="702" x2="-32" y2="710" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="702" x2="-22" y2="710" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="702" x2="-12" y2="710" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="702" x2="-2" y2="710" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="702" x2="8" y2="710" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="702" x2="18" y2="710" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="702" x2="28" y2="710" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="702" x2="38" y2="710" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="718" x2="47" y2="718" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="714" x2="-42" y2="722" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="714" x2="-32" y2="722" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="714" x2="-22" y2="722" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="714" x2="-12" y2="722" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="714" x2="-2" y2="722" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="714" x2="8" y2="722" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="714" x2="18" y2="722" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="714" x2="28" y2="722" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="714" x2="38" y2="722" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="730" x2="47" y2="730" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="726" x2="-42" y2="734" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="726" x2="-32" y2="734" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="726" x2="-22" y2="734" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="726" x2="-12" y2="734" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="726" x2="-2" y2="734" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="726" x2="8" y2="734" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="726" x2="18" y2="734" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="726" x2="28" y2="734" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="726" x2="38" y2="734" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="742" x2="47" y2="742" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="738" x2="-42" y2="746" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="738" x2="-32" y2="746" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="738" x2="-22" y2="746" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="738" x2="-12" y2="746" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="738" x2="-2" y2="746" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="738" x2="8" y2="746" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="738" x2="18" y2="746" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="738" x2="28" y2="746" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="738" x2="38" y2="746" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="754" x2="47" y2="754" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="750" x2="-42" y2="758" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="750" x2="-32" y2="758" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="750" x2="-22" y2="758" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="750" x2="-12" y2="758" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="750" x2="-2" y2="758" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="750" x2="8" y2="758" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="750" x2="18" y2="758" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="750" x2="28" y2="758" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="750" x2="38" y2="758" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="766" x2="47" y2="766" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="762" x2="-42" y2="770" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="762" x2="-32" y2="770" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="762" x2="-22" y2="770" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="762" x2="-12" y2="770" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="762" x2="-2" y2="770" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="762" x2="8" y2="770" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="762" x2="18" y2="770" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="762" x2="28" y2="770" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="762" x2="38" y2="770" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="778" x2="47" y2="778" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="774" x2="-42" y2="782" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="774" x2="-32" y2="782" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="774" x2="-22" y2="782" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="774" x2="-12" y2="782" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="774" x2="-2" y2="782" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="774" x2="8" y2="782" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="774" x2="18" y2="782" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="774" x2="28" y2="782" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="774" x2="38" y2="782" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="790" x2="47" y2="790" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="786" x2="-42" y2="794" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="786" x2="-32" y2="794" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="786" x2="-22" y2="794" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="786" x2="-12" y2="794" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="786" x2="-2" y2="794" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="786" x2="8" y2="794" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="786" x2="18" y2="794" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="786" x2="28" y2="794" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="786" x2="38" y2="794" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="802" x2="47" y2="802" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="798" x2="-42" y2="806" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="798" x2="-32" y2="806" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="798" x2="-22" y2="806" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="798" x2="-12" y2="806" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="798" x2="-2" y2="806" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="798" x2="8" y2="806" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="798" x2="18" y2="806" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="798" x2="28" y2="806" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="798" x2="38" y2="806" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="814" x2="47" y2="814" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="810" x2="-42" y2="818" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="810" x2="-32" y2="818" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="810" x2="-22" y2="818" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="810" x2="-12" y2="818" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="810" x2="-2" y2="818" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="810" x2="8" y2="818" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="810" x2="18" y2="818" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="810" x2="28" y2="818" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="810" x2="38" y2="818" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="826" x2="47" y2="826" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="822" x2="-42" y2="830" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="822" x2="-32" y2="830" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="822" x2="-22" y2="830" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="822" x2="-12" y2="830" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="822" x2="-2" y2="830" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="822" x2="8" y2="830" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="822" x2="18" y2="830" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="822" x2="28" y2="830" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="822" x2="38" y2="830" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="838" x2="47" y2="838" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="834" x2="-42" y2="842" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="834" x2="-32" y2="842" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="834" x2="-22" y2="842" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="834" x2="-12" y2="842" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="834" x2="-2" y2="842" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="834" x2="8" y2="842" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="834" x2="18" y2="842" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="834" x2="28" y2="842" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="834" x2="38" y2="842" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="850" x2="47" y2="850" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="846" x2="-42" y2="854" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="846" x2="-32" y2="854" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="846" x2="-22" y2="854" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="846" x2="-12" y2="854" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="846" x2="-2" y2="854" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="846" x2="8" y2="854" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="846" x2="18" y2="854" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="846" x2="28" y2="854" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="846" x2="38" y2="854" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="862" x2="47" y2="862" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="858" x2="-42" y2="866" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="858" x2="-32" y2="866" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="858" x2="-22" y2="866" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="858" x2="-12" y2="866" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="858" x2="-2" y2="866" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="858" x2="8" y2="866" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="858" x2="18" y2="866" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="858" x2="28" y2="866" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="858" x2="38" y2="866" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-47" y1="874" x2="47" y2="874" stroke="#FFF5DE" stroke-width="1.15" opacity="0.88"/>
<line x1="-42" y1="870" x2="-42" y2="878" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-32" y1="870" x2="-32" y2="878" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-22" y1="870" x2="-22" y2="878" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-12" y1="870" x2="-12" y2="878" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="-2" y1="870" x2="-2" y2="878" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="8" y1="870" x2="8" y2="878" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="18" y1="870" x2="18" y2="878" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="28" y1="870" x2="28" y2="878" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<line x1="38" y1="870" x2="38" y2="878" stroke="#FFF5DE" stroke-width="0.9" opacity="0.72"/>
<g stroke="#FFF5DE" stroke-width="1.5" opacity="0.9">
<line x1="-15" y1="215" x2="-15" y2="885"/><line x1="15" y1="215" x2="15" y2="885"/>
<line x1="-32" y1="480" x2="-32" y2="885"/><line x1="32" y1="480" x2="32" y2="885"/>
</g></g>
    <g id="klcc-podium-base" transform="translate(1840, 1385)" fill="#DFC793" stroke="#B68F48" stroke-width="2">
      <path d="M-65,15 Q0,-10 65,15 L75,145 H-75 Z"/>
      <rect x="-55" y="35" width="110" height="110" fill="none" stroke="#B68F48" stroke-width="1.5"/>
      <line x1="-20" y1="35" x2="-20" y2="145"/><line x1="20" y1="35" x2="20" y2="145"/>
    </g>
  </g></g></g>

  <g class="parallax-houses"><g class="anim-houses"><g id="layer-kampung-houses">
    <g id="kampung-house-left" transform="translate(1355, 1135)">
      <g fill="#B38942" stroke="#FFF5DE" stroke-width="1.6">
        <rect x="40" y="295" width="14" height="100"/><rect x="135" y="295" width="14" height="100"/>
        <rect x="230" y="295" width="14" height="100"/><rect x="365" y="295" width="14" height="100"/>
      </g>
      <rect x="35" y="195" width="350" height="102" fill="#C49A51" stroke="#FFF5DE" stroke-width="2"/>
      <rect x="125" y="185" width="175" height="112" fill="#CFA65C" stroke="#FFF5DE" stroke-width="2"/>
      <polygon points="20,195 140,120 385,120 415,195" fill="#B5893E" stroke="#FFF5DE" stroke-width="2.5"/>
      <polygon points="105,195 212,60 320,195" fill="#C2964B" stroke="#FFF5DE" stroke-width="2.5"/>
      <polygon points="122,190 212,78 302,190" fill="#B0843B" stroke="#FFF5DE" stroke-width="1.5"/>
      <line x1="212" y1="42" x2="212" y2="62" stroke="#B0843B" stroke-width="4"/><circle cx="212" cy="42" r="4" fill="#B0843B"/>
      <g fill="#A87D36" stroke="#FFF5DE" stroke-width="1.8">
        <rect x="65" y="220" width="38" height="45"/><line x1="84" y1="220" x2="84" y2="265"/>
        <rect x="155" y="205" width="44" height="65"/><line x1="177" y1="205" x2="177" y2="270"/>
        <path d="M159,252 V268 M166,252 V268 M173,252 V268 M181,252 V268 M188,252 V268 M195,252 V268"/>
        <rect x="225" y="205" width="44" height="65"/><line x1="247" y1="205" x2="247" y2="270"/>
        <path d="M229,252 V268 M236,252 V268 M243,252 V268 M251,252 V268 M258,252 V268 M265,252 V268"/>
      </g>
      <g fill="#C49A51" stroke="#FFF5DE" stroke-width="1.8">
        <polygon points="300,295 345,295 365,395 320,395"/>
        <line x1="304" y1="315" x2="349" y2="315"/><line x1="308" y1="335" x2="353" y2="335"/>
        <line x1="312" y1="355" x2="357" y2="355"/><line x1="316" y1="375" x2="361" y2="375"/>
      </g>
    </g>

    <g id="kampung-house-right" transform="translate(1875, 1030)">
      <g fill="#225B52" stroke="#FFF5DE" stroke-width="1.6">
        <rect x="45" y="340" width="16" height="160"/><rect x="175" y="340" width="16" height="160"/>
        <rect x="335" y="340" width="16" height="160"/><rect x="455" y="340" width="16" height="160"/>
      </g>
      <rect x="40" y="220" width="435" height="122" fill="url(#teal-grad-v3)" stroke="#FFF5DE" stroke-width="2"/>
      <rect x="48" y="232" width="118" height="98" fill="#FFF5DE" opacity="0.25"/>
      <g stroke="#FFF5DE" stroke-width="2">
        <line x1="48" y1="285" x2="166" y2="285"/>
        <path d="M60,285 V330 M75,285 V330 M90,285 V330 M105,285 V330 M120,285 V330 M135,285 V330 M150,285 V330"/>
      </g>
      <polygon points="0,220 255,140 510,220" fill="#28685E" stroke="#FFF5DE" stroke-width="2.5"/>
      <polygon points="145,220 255,45 365,220" fill="#1E574E" stroke="#FFF5DE" stroke-width="2.5"/>
      <polygon points="165,212 255,68 345,212" fill="#2D7267" stroke="#FFF5DE" stroke-width="1.5"/>
      <g stroke="#FFF5DE" stroke-width="1.5" opacity="0.9">
        <line x1="255" y1="212" x2="255" y2="75"/>
        <line x1="255" y1="212" x2="225" y2="115"/><line x1="255" y1="212" x2="285" y2="115"/>
        <line x1="255" y1="212" x2="195" y2="155"/><line x1="255" y1="212" x2="315" y2="155"/>
        <line x1="255" y1="212" x2="175" y2="190"/><line x1="255" y1="212" x2="335" y2="190"/>
      </g>
      <path d="M165,222 Q175,232 185,222 Q195,232 205,222 Q215,232 225,222 Q235,232 245,222 Q255,232 265,222 Q275,232 285,222 Q295,232 305,222 Q315,232 325,222 Q335,232 345,222" fill="none" stroke="#FFF5DE" stroke-width="2"/>
      <g fill="#194B43" stroke="#FFF5DE" stroke-width="2">
        <rect x="190" y="238" width="52" height="85"/><line x1="216" y1="238" x2="216" y2="323"/>
        <line x1="190" y1="262" x2="242" y2="262"/><line x1="190" y1="298" x2="242" y2="298"/>
        <path d="M195,242 L212,258 M212,242 L195,258 M220,242 L238,258 M238,242 L220,258" stroke-width="1.2"/>
        <rect x="268" y="238" width="52" height="85"/><line x1="294" y1="238" x2="294" y2="323"/>
        <line x1="268" y1="262" x2="320" y2="262"/><line x1="268" y1="298" x2="320" y2="298"/>
        <path d="M273,242 L290,258 M290,242 L273,258 M298,242 L316,258 M316,242 L298,258" stroke-width="1.2"/>
      </g>
    </g>
    <path id="house-foliage-base" d="M1800,1530 C1810,1470 1860,1455 1895,1475 C1925,1430 1995,1425 2025,1460 C2065,1435 2135,1455 2150,1530 Z" fill="#185C50"/>
  </g></g></g>

  <g class="parallax-foliage"><g class="anim-foliage"><g id="layer-foliage">
    <g id="palm-frond-top" transform="translate(2480, 200) rotate(-155)" fill="#237D6B" stroke="#FFF5DE" stroke-width="1.6">
      <path d="M0,0 Q180,-35 360,-20" fill="none" stroke="#237D6B" stroke-width="5.5"/>
      <path d="M35,-5 C75,-45 125,-65 175,-60 C130,-35 85,-18 45,-5 Z"/>
      <path d="M70,-12 C115,-55 168,-75 220,-70 C172,-45 125,-25 80,-12 Z"/>
      <path d="M105,-18 C155,-60 210,-80 265,-75 C215,-50 165,-30 118,-18 Z"/>
      <path d="M145,-22 C195,-62 250,-80 305,-74 C255,-50 205,-32 158,-22 Z"/>
      <path d="M185,-24 C235,-60 288,-76 340,-68 C292,-46 245,-30 198,-24 Z"/>
      <path d="M225,-24 C272,-54 320,-66 368,-56 C324,-38 280,-26 238,-24 Z"/>
      <path d="M40,0 C75,38 122,58 170,55 C128,32 85,14 50,0 Z"/>
      <path d="M80,-4 C118,36 168,58 218,55 C172,30 128,12 90,-4 Z"/>
      <path d="M120,-8 C160,32 212,54 262,50 C215,26 170,8 130,-8 Z"/>
      <path d="M160,-12 C202,26 252,46 302,42 C256,20 212,4 172,-12 Z"/>
      <path d="M200,-15 C242,20 290,38 338,34 C295,14 252,-2 212,-15 Z"/>
    </g>

    <g id="monstera-mid-right" transform="translate(2545,760) rotate(165) scale(1.15)">
      <path d="M0,0 C-10,-55 20,-125 65,-145 C110,-125 130,-55 110,10 C85,45 35,45 0,0 Z" fill="#1C705F" stroke="#FFF5DE" stroke-width="2.2"/>
      <path d="M55,-138 L55,22" fill="none" stroke="#FFF5DE" stroke-width="2" stroke-linecap="round"/>
      <path d="M55,-95 L18,-102 M55,-65 L10,-72 M55,-35 L6,-42 M55,-5 L10,-10" stroke="#FFF5DE" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M55,-95 L95,-102 M55,-65 L105,-72 M55,-35 L108,-42 M55,-5 L102,-10" stroke="#FFF5DE" stroke-width="1.5" stroke-linecap="round"/>
    </g>
    <g id="monstera-lower-right" transform="translate(2630,1460) rotate(15) scale(1.25)">
      <path d="M0,0 C-10,-55 20,-125 65,-145 C110,-125 130,-55 110,10 C85,45 35,45 0,0 Z" fill="#1C705F" stroke="#FFF5DE" stroke-width="2.2"/>
      <path d="M55,-138 L55,22" fill="none" stroke="#FFF5DE" stroke-width="2" stroke-linecap="round"/>
      <path d="M55,-95 L18,-102 M55,-65 L10,-72 M55,-35 L6,-42 M55,-5 L10,-10" stroke="#FFF5DE" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M55,-95 L95,-102 M55,-65 L105,-72 M55,-35 L108,-42 M55,-5 L102,-10" stroke="#FFF5DE" stroke-width="1.5" stroke-linecap="round"/>
    </g>

    <g id="leaf-right-1" transform="translate(2630,120) rotate(-110) scale(1.38)">
<path d="M0,0 C32,-48 105,-72 195,-58 C165,12 95,48 0,0 Z" fill="url(#leaf-teal-v3)" stroke="#FFF5DE" stroke-width="2.5"/>
<path d="M2,0 Q98,-26 192,-57" fill="none" stroke="#FFF5DE" stroke-width="2.3" stroke-linecap="round"/>
<g stroke="#FFF5DE" stroke-width="1.3" opacity="0.82" stroke-linecap="round">
<line x1="26" y1="-6" x2="46" y2="-34"/>
<line x1="30" y1="-5" x2="54" y2="12"/>
<line x1="48" y1="-12" x2="70" y2="-42"/>
<line x1="56" y1="-12" x2="82" y2="6"/>
<line x1="72" y1="-18" x2="96" y2="-48"/>
<line x1="84" y1="-20" x2="110" y2="-2"/>
<line x1="98" y1="-25" x2="122" y2="-52"/>
<line x1="112" y1="-28" x2="136" y2="-12"/>
<line x1="124" y1="-33" x2="146" y2="-55"/>
<line x1="140" y1="-38" x2="160" y2="-24"/>
<line x1="150" y1="-42" x2="168" y2="-57"/>
<line x1="162" y1="-46" x2="178" y2="-34"/>
</g></g>
    <g id="leaf-right-2" transform="translate(2560,290) rotate(-145) scale(1.42)">
<path d="M0,0 C32,-48 105,-72 195,-58 C165,12 95,48 0,0 Z" fill="url(#leaf-teal-v3)" stroke="#FFF5DE" stroke-width="2.5"/>
<path d="M2,0 Q98,-26 192,-57" fill="none" stroke="#FFF5DE" stroke-width="2.3" stroke-linecap="round"/>
<g stroke="#FFF5DE" stroke-width="1.3" opacity="0.82" stroke-linecap="round">
<line x1="26" y1="-6" x2="46" y2="-34"/>
<line x1="30" y1="-5" x2="54" y2="12"/>
<line x1="48" y1="-12" x2="70" y2="-42"/>
<line x1="56" y1="-12" x2="82" y2="6"/>
<line x1="72" y1="-18" x2="96" y2="-48"/>
<line x1="84" y1="-20" x2="110" y2="-2"/>
<line x1="98" y1="-25" x2="122" y2="-52"/>
<line x1="112" y1="-28" x2="136" y2="-12"/>
<line x1="124" y1="-33" x2="146" y2="-55"/>
<line x1="140" y1="-38" x2="160" y2="-24"/>
<line x1="150" y1="-42" x2="168" y2="-57"/>
<line x1="162" y1="-46" x2="178" y2="-34"/>
</g></g>
    <g id="leaf-right-3" transform="translate(2510,480) rotate(172) scale(1.68)">
<path d="M0,0 C32,-48 105,-72 195,-58 C165,12 95,48 0,0 Z" fill="url(#leaf-teal-v3)" stroke="#FFF5DE" stroke-width="2.5"/>
<path d="M2,0 Q98,-26 192,-57" fill="none" stroke="#FFF5DE" stroke-width="2.3" stroke-linecap="round"/>
<g stroke="#FFF5DE" stroke-width="1.3" opacity="0.82" stroke-linecap="round">
<line x1="26" y1="-6" x2="46" y2="-34"/>
<line x1="30" y1="-5" x2="54" y2="12"/>
<line x1="48" y1="-12" x2="70" y2="-42"/>
<line x1="56" y1="-12" x2="82" y2="6"/>
<line x1="72" y1="-18" x2="96" y2="-48"/>
<line x1="84" y1="-20" x2="110" y2="-2"/>
<line x1="98" y1="-25" x2="122" y2="-52"/>
<line x1="112" y1="-28" x2="136" y2="-12"/>
<line x1="124" y1="-33" x2="146" y2="-55"/>
<line x1="140" y1="-38" x2="160" y2="-24"/>
<line x1="150" y1="-42" x2="168" y2="-57"/>
<line x1="162" y1="-46" x2="178" y2="-34"/>
</g></g>
    <g id="leaf-right-4" transform="translate(2590,810) rotate(-75) scale(1.48)">
<path d="M0,0 C32,-48 105,-72 195,-58 C165,12 95,48 0,0 Z" fill="url(#leaf-teal-v3)" stroke="#FFF5DE" stroke-width="2.5"/>
<path d="M2,0 Q98,-26 192,-57" fill="none" stroke="#FFF5DE" stroke-width="2.3" stroke-linecap="round"/>
<g stroke="#FFF5DE" stroke-width="1.3" opacity="0.82" stroke-linecap="round">
<line x1="26" y1="-6" x2="46" y2="-34"/>
<line x1="30" y1="-5" x2="54" y2="12"/>
<line x1="48" y1="-12" x2="70" y2="-42"/>
<line x1="56" y1="-12" x2="82" y2="6"/>
<line x1="72" y1="-18" x2="96" y2="-48"/>
<line x1="84" y1="-20" x2="110" y2="-2"/>
<line x1="98" y1="-25" x2="122" y2="-52"/>
<line x1="112" y1="-28" x2="136" y2="-12"/>
<line x1="124" y1="-33" x2="146" y2="-55"/>
<line x1="140" y1="-38" x2="160" y2="-24"/>
<line x1="150" y1="-42" x2="168" y2="-57"/>
<line x1="162" y1="-46" x2="178" y2="-34"/>
</g></g>
    <g id="leaf-right-5" transform="translate(2480,1180) rotate(178) scale(1.52)">
<path d="M0,0 C32,-48 105,-72 195,-58 C165,12 95,48 0,0 Z" fill="url(#leaf-teal-v3)" stroke="#FFF5DE" stroke-width="2.5"/>
<path d="M2,0 Q98,-26 192,-57" fill="none" stroke="#FFF5DE" stroke-width="2.3" stroke-linecap="round"/>
<g stroke="#FFF5DE" stroke-width="1.3" opacity="0.82" stroke-linecap="round">
<line x1="26" y1="-6" x2="46" y2="-34"/>
<line x1="30" y1="-5" x2="54" y2="12"/>
<line x1="48" y1="-12" x2="70" y2="-42"/>
<line x1="56" y1="-12" x2="82" y2="6"/>
<line x1="72" y1="-18" x2="96" y2="-48"/>
<line x1="84" y1="-20" x2="110" y2="-2"/>
<line x1="98" y1="-25" x2="122" y2="-52"/>
<line x1="112" y1="-28" x2="136" y2="-12"/>
<line x1="124" y1="-33" x2="146" y2="-55"/>
<line x1="140" y1="-38" x2="160" y2="-24"/>
<line x1="150" y1="-42" x2="168" y2="-57"/>
<line x1="162" y1="-46" x2="178" y2="-34"/>
</g></g>
    <g id="leaf-bottom-1" transform="translate(2160,1525) rotate(-152) scale(1.48)">
<path d="M0,0 C32,-48 105,-72 195,-58 C165,12 95,48 0,0 Z" fill="url(#leaf-teal-v3)" stroke="#FFF5DE" stroke-width="2.5"/>
<path d="M2,0 Q98,-26 192,-57" fill="none" stroke="#FFF5DE" stroke-width="2.3" stroke-linecap="round"/>
<g stroke="#FFF5DE" stroke-width="1.3" opacity="0.82" stroke-linecap="round">
<line x1="26" y1="-6" x2="46" y2="-34"/>
<line x1="30" y1="-5" x2="54" y2="12"/>
<line x1="48" y1="-12" x2="70" y2="-42"/>
<line x1="56" y1="-12" x2="82" y2="6"/>
<line x1="72" y1="-18" x2="96" y2="-48"/>
<line x1="84" y1="-20" x2="110" y2="-2"/>
<line x1="98" y1="-25" x2="122" y2="-52"/>
<line x1="112" y1="-28" x2="136" y2="-12"/>
<line x1="124" y1="-33" x2="146" y2="-55"/>
<line x1="140" y1="-38" x2="160" y2="-24"/>
<line x1="150" y1="-42" x2="168" y2="-57"/>
<line x1="162" y1="-46" x2="178" y2="-34"/>
</g></g>
    <g id="leaf-bottom-2" transform="translate(2540,1450) rotate(-70) scale(1.32)">
<path d="M0,0 C32,-48 105,-72 195,-58 C165,12 95,48 0,0 Z" fill="url(#leaf-teal-v3)" stroke="#FFF5DE" stroke-width="2.5"/>
<path d="M2,0 Q98,-26 192,-57" fill="none" stroke="#FFF5DE" stroke-width="2.3" stroke-linecap="round"/>
<g stroke="#FFF5DE" stroke-width="1.3" opacity="0.82" stroke-linecap="round">
<line x1="26" y1="-6" x2="46" y2="-34"/>
<line x1="30" y1="-5" x2="54" y2="12"/>
<line x1="48" y1="-12" x2="70" y2="-42"/>
<line x1="56" y1="-12" x2="82" y2="6"/>
<line x1="72" y1="-18" x2="96" y2="-48"/>
<line x1="84" y1="-20" x2="110" y2="-2"/>
<line x1="98" y1="-25" x2="122" y2="-52"/>
<line x1="112" y1="-28" x2="136" y2="-12"/>
<line x1="124" y1="-33" x2="146" y2="-55"/>
<line x1="140" y1="-38" x2="160" y2="-24"/>
<line x1="150" y1="-42" x2="168" y2="-57"/>
<line x1="162" y1="-46" x2="178" y2="-34"/>
</g></g>
  </g></g></g>

  <g class="parallax-hibiscus"><g class="anim-hibiscus"><g id="layer-hibiscus-flowers">
    <g id="hibiscus-upper-red" transform="translate(2115,220) rotate(-15) scale(0.58,0.58)">
<g transform="rotate(0)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-red-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#B82420" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<g transform="rotate(72)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-red-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#B82420" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<g transform="rotate(144)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-red-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#B82420" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<g transform="rotate(216)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-red-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#B82420" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<g transform="rotate(288)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-red-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#B82420" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<circle cx="0" cy="0" r="25" fill="#7A121B"/>
<path d="M-16,-6 C-22,-19 -8,-27 0,-18 C8,-27 22,-19 16,-6 C22,7 10,19 0,12 C-10,19 -22,7 -16,-6 Z" fill="#590A12"/>
<path d="M0,0 Q-22,78 -68,148" fill="none" stroke="#F8C67A" stroke-width="9" stroke-linecap="round"/>
<path d="M0,0 Q-22,78 -68,148" fill="none" stroke="#FFF8EA" stroke-width="3.2" stroke-linecap="round"/>
<circle cx="-73" cy="152" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-64" cy="158" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-77" cy="143" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-61" cy="146" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-69" cy="139" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-42" cy="112" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-52" cy="116" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-36" cy="124" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-48" cy="128" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-60" cy="126" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-44" cy="138" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-56" cy="139" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-66" cy="134" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-52" cy="148" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-62" cy="149" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
</g>
    <g id="hibiscus-bud-1" transform="translate(2365,435) rotate(28) scale(0.95)">
      <path d="M0,0 C-18,-22 -24,-54 0,-82 C24,-54 18,-22 0,0 Z" fill="url(#hibiscus-red-v3)" stroke="#FFF5DE" stroke-width="2.2"/>
      <path d="M0,0 C-10,-14 -14,-34 0,-54 C14,-34 10,-14 0,0 Z" fill="#F8A84B" opacity="0.45"/>
      <path d="M-16,-4 C-22,12 -14,24 0,28 C14,24 22,12 16,-4 C8,4 -8,4 -16,-4 Z" fill="#1F7A68" stroke="#FFF5DE" stroke-width="1.8"/>
    </g>
    <g id="hibiscus-mini-orange" transform="translate(2475,585) rotate(18) scale(0.42,0.42)">
<g transform="rotate(0)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-orange-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#CC4A20" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<g transform="rotate(72)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-orange-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#CC4A20" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<g transform="rotate(144)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-orange-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#CC4A20" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<g transform="rotate(216)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-orange-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#CC4A20" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<g transform="rotate(288)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-orange-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#CC4A20" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<circle cx="0" cy="0" r="25" fill="#8C1B22"/>
<path d="M-16,-6 C-22,-19 -8,-27 0,-18 C8,-27 22,-19 16,-6 C22,7 10,19 0,12 C-10,19 -22,7 -16,-6 Z" fill="#590A12"/>
<path d="M0,0 Q-22,78 -68,148" fill="none" stroke="#F8C67A" stroke-width="9" stroke-linecap="round"/>
<path d="M0,0 Q-22,78 -68,148" fill="none" stroke="#FFF8EA" stroke-width="3.2" stroke-linecap="round"/>
<circle cx="-73" cy="152" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-64" cy="158" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-77" cy="143" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-61" cy="146" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-69" cy="139" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-42" cy="112" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-52" cy="116" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-36" cy="124" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-48" cy="128" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-60" cy="126" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-44" cy="138" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-56" cy="139" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-66" cy="134" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-52" cy="148" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-62" cy="149" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
</g>
    <g id="hibiscus-small-red-mid" transform="translate(2245,825) rotate(-20) scale(0.48,0.48)">
<g transform="rotate(0)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-red-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#B82420" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<g transform="rotate(72)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-red-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#B82420" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<g transform="rotate(144)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-red-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#B82420" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<g transform="rotate(216)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-red-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#B82420" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<g transform="rotate(288)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-red-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#B82420" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<circle cx="0" cy="0" r="25" fill="#7A121B"/>
<path d="M-16,-6 C-22,-19 -8,-27 0,-18 C8,-27 22,-19 16,-6 C22,7 10,19 0,12 C-10,19 -22,7 -16,-6 Z" fill="#590A12"/>
<path d="M0,0 Q-22,78 -68,148" fill="none" stroke="#F8C67A" stroke-width="9" stroke-linecap="round"/>
<path d="M0,0 Q-22,78 -68,148" fill="none" stroke="#FFF8EA" stroke-width="3.2" stroke-linecap="round"/>
<circle cx="-73" cy="152" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-64" cy="158" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-77" cy="143" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-61" cy="146" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-69" cy="139" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-42" cy="112" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-52" cy="116" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-36" cy="124" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-48" cy="128" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-60" cy="126" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-44" cy="138" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-56" cy="139" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-66" cy="134" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-52" cy="148" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-62" cy="149" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
</g>
    <g id="hibiscus-small-pink" transform="translate(2315,1025) rotate(-25) scale(-0.56,0.56)">
<g transform="rotate(0)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-pink-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#B0252A" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<g transform="rotate(72)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-pink-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#B0252A" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<g transform="rotate(144)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-pink-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#B0252A" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<g transform="rotate(216)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-pink-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#B0252A" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<g transform="rotate(288)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-pink-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#B0252A" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<circle cx="0" cy="0" r="25" fill="#7A121B"/>
<path d="M-16,-6 C-22,-19 -8,-27 0,-18 C8,-27 22,-19 16,-6 C22,7 10,19 0,12 C-10,19 -22,7 -16,-6 Z" fill="#590A12"/>
<path d="M0,0 Q-22,78 -68,148" fill="none" stroke="#F8C67A" stroke-width="9" stroke-linecap="round"/>
<path d="M0,0 Q-22,78 -68,148" fill="none" stroke="#FFF8EA" stroke-width="3.2" stroke-linecap="round"/>
<circle cx="-73" cy="152" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-64" cy="158" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-77" cy="143" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-61" cy="146" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-69" cy="139" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-42" cy="112" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-52" cy="116" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-36" cy="124" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-48" cy="128" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-60" cy="126" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-44" cy="138" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-56" cy="139" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-66" cy="134" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-52" cy="148" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-62" cy="149" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
</g>
    <g id="hibiscus-mid-yellow" transform="translate(2485,865) rotate(-40) scale(0.78,0.78)">
<g transform="rotate(0)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-orange-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#CC4A20" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<g transform="rotate(72)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-orange-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#CC4A20" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<g transform="rotate(144)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-orange-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#CC4A20" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<g transform="rotate(216)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-orange-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#CC4A20" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<g transform="rotate(288)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-orange-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#CC4A20" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<circle cx="0" cy="0" r="25" fill="#8C1B22"/>
<path d="M-16,-6 C-22,-19 -8,-27 0,-18 C8,-27 22,-19 16,-6 C22,7 10,19 0,12 C-10,19 -22,7 -16,-6 Z" fill="#590A12"/>
<path d="M0,0 Q-22,78 -68,148" fill="none" stroke="#F8C67A" stroke-width="9" stroke-linecap="round"/>
<path d="M0,0 Q-22,78 -68,148" fill="none" stroke="#FFF8EA" stroke-width="3.2" stroke-linecap="round"/>
<circle cx="-73" cy="152" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-64" cy="158" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-77" cy="143" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-61" cy="146" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-69" cy="139" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-42" cy="112" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-52" cy="116" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-36" cy="124" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-48" cy="128" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-60" cy="126" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-44" cy="138" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-56" cy="139" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-66" cy="134" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-52" cy="148" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-62" cy="149" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
</g>
    <g id="hibiscus-hero-top" transform="translate(2675,365) rotate(42) scale(1.42,1.42)">
<g transform="rotate(0)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-red-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#B82420" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<g transform="rotate(72)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-red-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#B82420" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<g transform="rotate(144)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-red-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#B82420" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<g transform="rotate(216)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-red-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#B82420" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<g transform="rotate(288)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-red-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#B82420" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<circle cx="0" cy="0" r="25" fill="#7A121B"/>
<path d="M-16,-6 C-22,-19 -8,-27 0,-18 C8,-27 22,-19 16,-6 C22,7 10,19 0,12 C-10,19 -22,7 -16,-6 Z" fill="#590A12"/>
<path d="M0,0 Q-22,78 -68,148" fill="none" stroke="#F8C67A" stroke-width="9" stroke-linecap="round"/>
<path d="M0,0 Q-22,78 -68,148" fill="none" stroke="#FFF8EA" stroke-width="3.2" stroke-linecap="round"/>
<circle cx="-73" cy="152" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-64" cy="158" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-77" cy="143" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-61" cy="146" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-69" cy="139" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-42" cy="112" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-52" cy="116" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-36" cy="124" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-48" cy="128" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-60" cy="126" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-44" cy="138" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-56" cy="139" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-66" cy="134" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-52" cy="148" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-62" cy="149" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
</g>
    <g id="hibiscus-hero-mid" transform="translate(2675,1105) rotate(42) scale(1.42,1.42)">
<g transform="rotate(0)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-red-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#B82420" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<g transform="rotate(72)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-red-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#B82420" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<g transform="rotate(144)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-red-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#B82420" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<g transform="rotate(216)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-red-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#B82420" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<g transform="rotate(288)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-red-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#B82420" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<circle cx="0" cy="0" r="25" fill="#7A121B"/>
<path d="M-16,-6 C-22,-19 -8,-27 0,-18 C8,-27 22,-19 16,-6 C22,7 10,19 0,12 C-10,19 -22,7 -16,-6 Z" fill="#590A12"/>
<path d="M0,0 Q-22,78 -68,148" fill="none" stroke="#F8C67A" stroke-width="9" stroke-linecap="round"/>
<path d="M0,0 Q-22,78 -68,148" fill="none" stroke="#FFF8EA" stroke-width="3.2" stroke-linecap="round"/>
<circle cx="-73" cy="152" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-64" cy="158" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-77" cy="143" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-61" cy="146" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-69" cy="139" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-42" cy="112" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-52" cy="116" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-36" cy="124" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-48" cy="128" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-60" cy="126" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-44" cy="138" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-56" cy="139" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-66" cy="134" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-52" cy="148" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-62" cy="149" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
</g>
    <g id="hibiscus-hero-bottom" transform="translate(2295,1480) rotate(118) scale(-1.08,1.08)">
<g transform="rotate(0)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-pink-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#B0252A" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<g transform="rotate(72)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-pink-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#B0252A" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<g transform="rotate(144)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-pink-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#B0252A" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<g transform="rotate(216)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-pink-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#B0252A" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<g transform="rotate(288)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-pink-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#B0252A" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<circle cx="0" cy="0" r="25" fill="#7A121B"/>
<path d="M-16,-6 C-22,-19 -8,-27 0,-18 C8,-27 22,-19 16,-6 C22,7 10,19 0,12 C-10,19 -22,7 -16,-6 Z" fill="#590A12"/>
<path d="M0,0 Q-22,78 -68,148" fill="none" stroke="#F8C67A" stroke-width="9" stroke-linecap="round"/>
<path d="M0,0 Q-22,78 -68,148" fill="none" stroke="#FFF8EA" stroke-width="3.2" stroke-linecap="round"/>
<circle cx="-73" cy="152" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-64" cy="158" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-77" cy="143" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-61" cy="146" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-69" cy="139" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-42" cy="112" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-52" cy="116" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-36" cy="124" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-48" cy="128" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-60" cy="126" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-44" cy="138" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-56" cy="139" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-66" cy="134" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-52" cy="148" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-62" cy="149" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
</g>
    <g id="hibiscus-corner-accent" transform="translate(2515,1515) rotate(15) scale(0.8,0.8)">
<g transform="rotate(0)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-orange-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#CC4A20" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<g transform="rotate(72)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-orange-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#CC4A20" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<g transform="rotate(144)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-orange-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#CC4A20" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<g transform="rotate(216)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-orange-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#CC4A20" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<g transform="rotate(288)">
<path d="M0,0 C-26,-36 -76,-96 -68,-154 C-64,-176 -50,-186 -36,-182 C-26,-195 -12,-197 0,-191 C12,-197 26,-195 36,-182 C50,-186 64,-176 68,-154 C76,-96 26,-36 0,0 Z" fill="url(#hibiscus-orange-v3)" stroke="#FFF5DE" stroke-width="2.4"/>
<path d="M0,0 C-18,-24 -44,-58 -34,-90 C-16,-78 16,-78 34,-90 C44,-58 18,-24 0,0 Z" fill="#CC4A20" opacity="0.42"/>
<path d="M-8.6,-22 Q-36.0,-105.0 -48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-6.1,-22 Q-25.5,-105.0 -34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-3.6,-22 Q-15.0,-105.0 -20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M-1.6,-22 Q-6.8,-105.0 -9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M0.0,-22 Q0.0,-105.0 0.0,-178.0" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M1.6,-22 Q6.8,-105.0 9.0,-173.7" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M3.6,-22 Q15.0,-105.0 20.0,-168.5" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M6.1,-22 Q25.5,-105.0 34.0,-161.9" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
<path d="M8.6,-22 Q36.0,-105.0 48.0,-155.3" fill="none" stroke="#FFF5DE" stroke-width="1.1" opacity="0.65" stroke-linecap="round"/>
</g>
<circle cx="0" cy="0" r="25" fill="#8C1B22"/>
<path d="M-16,-6 C-22,-19 -8,-27 0,-18 C8,-27 22,-19 16,-6 C22,7 10,19 0,12 C-10,19 -22,7 -16,-6 Z" fill="#590A12"/>
<path d="M0,0 Q-22,78 -68,148" fill="none" stroke="#F8C67A" stroke-width="9" stroke-linecap="round"/>
<path d="M0,0 Q-22,78 -68,148" fill="none" stroke="#FFF8EA" stroke-width="3.2" stroke-linecap="round"/>
<circle cx="-73" cy="152" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-64" cy="158" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-77" cy="143" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-61" cy="146" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-69" cy="139" r="4.2" fill="#A81B23" stroke="#FFF5DE" stroke-width="0.8"/>
<circle cx="-42" cy="112" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-52" cy="116" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-36" cy="124" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-48" cy="128" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-60" cy="126" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-44" cy="138" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-56" cy="139" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-66" cy="134" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-52" cy="148" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
<circle cx="-62" cy="149" r="4.8" fill="#FAD038" stroke="#D9781E" stroke-width="1"/>
</g>
  </g></g></g>
</svg>
</template>

<style scoped>
.hero-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  user-select: none;
  z-index: 0;
  --hero-shift: 0;
}

.parallax-ornaments,
.parallax-foliage,
.parallax-hibiscus {
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
}

.parallax-ornaments {
  transform: translate3d(calc(var(--hero-shift, 0) * -22px), 0, 0);
}
.parallax-foliage {
  transform: translate3d(calc(var(--hero-shift, 0) * 34px), 0, 0);
}
.parallax-hibiscus {
  transform: translate3d(calc(var(--hero-shift, 0) * 44px), 0, 0);
}

@media (prefers-reduced-motion: no-preference) {
  .anim-ornaments {
    animation: ornament-drift 11s ease-in-out infinite;
  }

  .anim-foliage {
    animation: foliage-sway 5.4s ease-in-out infinite;
    transform-origin: 2720px 760px;
  }

  .anim-hibiscus {
    animation: hibiscus-sway 5.8s ease-in-out infinite, hero-bloom 0.9s 0.1s ease-out backwards;
    transform-origin: 2680px 900px;
  }

  @keyframes ornament-drift {
    0%,
    100% {
      transform: translate3d(-12px, 0, 0);
    }
    50% {
      transform: translate3d(12px, -6px, 0);
    }
  }

  @keyframes foliage-sway {
    0%,
    100% {
      transform: translate3d(-14px, 0, 0) rotate(-1.4deg);
    }
    50% {
      transform: translate3d(16px, 0, 0) rotate(1.6deg);
    }
  }

  @keyframes hibiscus-sway {
    0%,
    100% {
      transform: translate3d(-10px, 0, 0) rotate(-1.1deg);
    }
    50% {
      transform: translate3d(14px, 0, 0) rotate(1.2deg);
    }
  }

  @keyframes hero-bloom {
    from {
      opacity: 0.7;
      transform: scale(0.95);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
}
</style>
