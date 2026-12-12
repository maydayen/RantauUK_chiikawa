<template>
  <img
    src="/hero/landscape-base.svg"
    srcset="/hero/landscape-base-mobile.webp 1280w, /hero/landscape-base.svg 2720w"
    sizes="(max-width: 760px) 100vw, 2720px"
    width="2720"
    height="1530"
    fetchpriority="high"
    decoding="async"
    alt=""
    class="hero-layer"
    aria-hidden="true"
  />
  <img
    src="/hero/ornaments.svg"
    width="2720"
    height="1530"
    decoding="async"
    alt=""
    class="hero-layer anim-ornaments"
    aria-hidden="true"
  />
  <img
    src="/hero/foliage.svg"
    width="2720"
    height="1530"
    decoding="async"
    alt=""
    class="hero-layer anim-foliage"
    aria-hidden="true"
  />
  <img
    src="/hero/hibiscus.svg"
    srcset="/hero/hibiscus-mobile.webp 1280w, /hero/hibiscus.svg 2720w"
    sizes="(max-width: 760px) 100vw, 2720px"
    width="2720"
    height="1530"
    decoding="async"
    alt=""
    class="hero-layer anim-hibiscus"
    aria-hidden="true"
  />
</template>

<style scoped>
.hero-layer {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: right center;
  pointer-events: none;
  user-select: none;
  z-index: 0;
}

@media (prefers-reduced-motion: no-preference) {
  .anim-ornaments {
    animation: ornament-drift 11s ease-in-out infinite;
    will-change: transform;
  }

  .anim-foliage {
    animation: foliage-sway 5.4s ease-in-out infinite;
    transform-origin: 100% 50%;
    will-change: transform;
  }

  .anim-hibiscus {
    animation: hibiscus-sway 5.8s ease-in-out infinite;
    transform-origin: 98% 58%;
    will-change: transform;
  }

  @keyframes ornament-drift {
    0%,
    100% {
      transform: translate3d(-6px, 0, 0);
    }
    50% {
      transform: translate3d(6px, -3px, 0);
    }
  }

  @keyframes foliage-sway {
    0%,
    100% {
      transform: translate3d(-6px, 0, 0) rotate(-1deg);
    }
    50% {
      transform: translate3d(7px, 0, 0) rotate(1.1deg);
    }
  }

  @keyframes hibiscus-sway {
    0%,
    100% {
      transform: translate3d(-5px, 0, 0) rotate(-0.8deg);
    }
    50% {
      transform: translate3d(6px, 0, 0) rotate(0.9deg);
    }
  }
}
</style>
