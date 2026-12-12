<script setup>
import { useRoute, useRouter } from "vue-router";
import { ref, computed, onMounted, onUnmounted, watch, nextTick } from "vue";
import data from "../contents.json";
const { about: a, flagship_event: f, contact } = data;
const menu = ref(false);
const route = useRoute();
const router = useRouter();
const links = router.options.routes.filter(
  (r) => !r.aliasOf && r.name !== "join",
);
const trigger = ref(),
  nav = ref(),
  main = ref();
function dismiss(event) {
  if (
    !nav.value.contains(event.target) &&
    !trigger.value.contains(event.target)
  )
    menu.value = false;
}
function close() {
  if (menu.value) {
    menu.value = false;
    trigger.value.focus();
  }
}
function align() {
  if (window.innerWidth >= 940) menu.value = false;
  const link = nav.value.querySelector("[aria-current]");
  const x = link?.offsetLeft || 0;
  const width = link?.offsetWidth || 0;
  const el = nav.value.style;
  el.setProperty("--x", x + "px");
  el.setProperty("--w", width + "px");
}
function openMenu() {
  menu.value = !menu.value;
  if (menu.value) nextTick(() => nav.value.querySelector("a").focus());
}
watch(
  () => route.path,
  () => {
    menu.value = false;
    dialog.value?.close();
    nextTick(() => {
      align();
      main.value.focus({ preventScroll: true });
    });
  },
);
onMounted(() => {
  align();
  window.addEventListener("resize", align);
  document.addEventListener("pointerdown", dismiss);
  document.addEventListener("focusin", dismiss);
});
onUnmounted(() => {
  window.removeEventListener("resize", align);
  document.removeEventListener("pointerdown", dismiss);
  document.removeEventListener("focusin", dismiss);
});
const dialog = ref(null),
  member = ref(null),
  action = ref(""),
  choice = ref(""),
  done = ref(false);
const social = Object.entries(contact.social).filter(
  ([key]) => !key.startsWith("_"),
);
const options = computed(() => {
  if (action.value === "Festival tickets")
    return f.tickets.map((t) => t.type + " · " + t.price);
  if (action.value === "Apply for a stall") return ["Food", "Crafts"];
  if (action.value === "Partner with us")
    return ["Festival sponsorship", "Community programme"];
  if (action.value.startsWith("Volunteer"))
    return action.value === "Volunteer"
      ? ["Festival", "Arrival Buddy", "Helpline"]
      : f.programme.map((d) => d.day);
  return a.chapters;
});
function show(title, person = null, selected = null) {
  menu.value = false;
  action.value = title;
  member.value = person;
  choice.value = selected ?? options.value[0];
  done.value = false;
  dialog.value.showModal();
}
</script>
<template>
  <div class="notice" role="region" aria-label="Demo disclaimer">
    <span class="dot" aria-hidden="true"></span>
    Demo content — fictional organisation
  </div>
  <a href="#content" class="skip" @click.prevent="main.focus()"
    >Skip to content</a
  >
  <header class="dock" @keydown.esc="close">
    <div class="wrap row">
      <RouterLink class="brand" to="/" @click="menu = false"
        ><svg
          class="blossom"
          width="38"
          height="38"
          viewBox="-53 -53 106 106"
          aria-hidden="true"
        >
          <g v-for="n in 5" :key="n" :transform="'rotate(' + n * 72 + ')'">
            <path
              :style="{ transitionDelay: n * 24 + 'ms' }"
              d="M0 0C-37-21-17-52 0-45C20-52 35-20 0 0"
              fill="#df402e"
            />
          </g>
          <circle r="13" fill="#fdc448" />
          <path d="M0 0L21-22" stroke="#ffcf46" stroke-width="6" />
          <circle cx="21" cy="-22" r="5" fill="#ffcf46" /></svg
        >Rantau UK</RouterLink
      >
      <nav
        ref="nav"
        id="navigation"
        aria-label="Main"
        :class="{ open: menu }"
        @click="menu = false"
      >
        <RouterLink v-for="link in links" :key="link.name" :to="link.path">{{
          link.meta.title
        }}</RouterLink>
      </nav>
      <RouterLink class="btn" to="/join/" @click="menu = false"
        >Join us <span>→</span></RouterLink
      >
      <button
        ref="trigger"
        class="burger"
        :aria-expanded="menu"
        aria-controls="navigation"
        aria-label="Toggle navigation"
        @click="openMenu"
      >
        <svg
          viewBox="0 0 24 24"
          width="22"
          height="22"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
        >
          <path
            :d="menu ? 'M5 5L19 19M5 19L19 5' : 'M3 6H21M3 12H21M3 18H21'"
          />
        </svg>
      </button>
    </div>
  </header>

  <main id="content" ref="main" tabindex="-1">
    <RouterView v-slot="{ Component }"
      ><Transition name="turn"
        ><div :key="route.path" class="sheet">
          <component :is="Component" @show="show" /></div></Transition
    ></RouterView>
  </main>
  <footer class="dark">
    <div class="wrap">
      <div class="split">
        <div>
          <RouterLink class="brand" to="/"
            ><img width="38" height="38" src="/mark.svg" alt="" />Rantau
            UK</RouterLink
          >
          <p>{{ a.based_in }}</p>
          {{ contact.address }}
        </div>
        <div>
          General enquiries · {{ contact.email }}<br />Festival ·
          {{ contact.festival_email }}<br />Helpline · {{ contact.helpline }}
          <div class="tags">
            <a
              v-for="[key, value] in social"
              :key="key"
              href="#"
              @click.prevent="show('Social media')"
              >{{ key }} · {{ value }}</a
            >
          </div>
        </div>
      </div>
      <p>{{ data.footer.text }}</p>
    </div>
  </footer>
  <dialog ref="dialog" aria-labelledby="title">
    <button aria-label="Close" class="close" @click="dialog.close()">×</button>
    <small>Rantau UK · Demo</small>
    <h3 id="title">{{ action }}</h3>
    <template v-if="member"
      ><b>{{ member.role }}</b>
      <p>{{ member.hometown }} → {{ member.uk_base }}</p>
      <p>{{ member.bio }}</p>
      <blockquote>“{{ member.quote }}”</blockquote></template
    >
    <p v-else-if="action === 'Social media'">
      These fictional handles are for the hackathon demo only.
    </p>
    <div v-else-if="done" role="status">
      <b>Demo complete</b>
      <p>{{ choice }}</p>
      No booking or application was sent. No payment was taken.
    </div>
    <form v-else @submit.prevent="done = true">
      <label
        >{{ options === a.chapters ? "Your chapter" : "Choose an option"
        }}<select v-model="choice">
          <option v-for="o in options" :key="o">{{ o }}</option>
        </select></label
      >
      <p>Preview only. No personal details or payment needed.</p>
      <button class="btn">Confirm demo →</button>
    </form>
  </dialog>
</template>

<style scoped>
.skip {
  position: fixed;
  z-index: 30;
  top: 36px;
  left: 12px;
  background: var(--ink);
  color: white;
  padding: 12px 20px;
  border-radius: 24px;
  transform: translateY(-200%);
}
.skip:focus {
  transform: none;
}

.blossom {
  flex: none;
  overflow: visible;
}
@media (max-width: 510px) {
  .blossom {
    width: 28px;
  }
}
@media (prefers-reduced-motion: no-preference) {
  .blossom g path {
    transform-origin: 0 -12px;
    transform: scale(0.93);
    transition: transform 0.36s cubic-bezier(0.2, 1.55, 0.46, 1);
  }
  /* a slow, subtle bloom: petals breathe open, staggered around the flower */
  .blossom g path {
    animation: bloom 5.2s ease-in-out infinite;
  }
  .brand:is(:hover, :focus-visible) .blossom g path {
    animation: none;
    transform: rotate(15deg) scale(1.12);
  }
  .brand:active .blossom g path {
    transform: scale(0.82);
  }
  @keyframes bloom {
    0%,
    68%,
    100% {
      transform: scale(0.96);
    }
    40% {
      transform: scale(1.03);
    }
  }
}
</style>
