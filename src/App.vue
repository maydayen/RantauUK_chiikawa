<script setup>
import { useRoute, useRouter } from "vue-router";
import { ref, computed, onMounted, onUnmounted, watch, nextTick } from "vue";
import data from "./app-shell.json";
const { about: a, flagship_event: f, contact } = data;
const menu = ref(false);
const navigated = ref(false);
const route = useRoute();
const router = useRouter();
const links = router.options.routes.filter(
  (r) => !r.aliasOf && r.name !== "join",
);
const trigger = ref(),
  nav = ref(),
  main = ref();
// Start the existing lazy import on intent. Navigation still owns error handling.
function preparePage(event) {
  const anchor = event.target.closest("a");
  if (!anchor || anchor.contains(event.relatedTarget) || navigator.connection?.saveData) return;
  const target = router.options.routes.find((item) => item.path === anchor.pathname);
  if (target && target.name !== route.name) target.component().catch(() => {});
}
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
  if (!matchMedia("(min-width: 940px)").matches) return;
  menu.value = false;
  requestAnimationFrame(() => {
    if (!nav.value) return;
    const link = nav.value.querySelector("[aria-current]");
    const x = link?.offsetLeft || 0;
    const width = link?.offsetWidth || 0;
    const el = nav.value.style;
    el.setProperty("--x", x + "px");
    el.setProperty("--w", width + "px");
  });
}
function openMenu() {
  menu.value = !menu.value;
  if (menu.value) nextTick(() => nav.value.querySelector("a").focus());
}
watch(
  () => route.path,
  () => {
    navigated.value = true;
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
// Ticket reservation modal state
const isTickets = ref(false);
const isVolunteer = ref(false);
const isStall = ref(false);
const qty = ref(1);
const ticketDays = [
  "Saturday 12 June 2027",
  "Sunday 13 June 2027",
];
const ticketDay = ref(ticketDays[0]);
// Volunteer modal state
const volName = ref("");
const volRegion = ref("London & South East");
const volRole = ref("Festival Rantau 2027 crew");
// Stall modal state
const stallName = ref("");
const stallCategory = ref("Hot food (Jalan Makan)");
const stallDesc = ref("");
const social = Object.entries(contact.social).filter(
  ([key]) => !key.startsWith("_"),
);
const options = computed(() => {
  if (
    action.value === "Festival tickets" ||
    action.value === "Get early-bird tickets"
  )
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
  // Ticket reservation gets its own rich modal UI
  isTickets.value =
    title === "Festival tickets" || title === "Get early-bird tickets";
  isVolunteer.value = title === "Volunteer at the festival";
  isStall.value = title === "Apply for a stall";
  if (isTickets.value && selected) {
    // Preselect the tier the user clicked in the ticket sheet
    const idx = f.tickets.findIndex(
      (t) => t.type + " · " + t.price === selected,
    );
    choice.value = f.tickets[idx >= 0 ? idx : 0].type;
    qty.value = 1;
    ticketDay.value = ticketDays[0];
  } else if (isTickets.value) {
    choice.value = f.tickets[0].type;
    qty.value = 1;
    ticketDay.value = ticketDays[0];
  } else if (isVolunteer.value) {
    volName.value = "";
    volRegion.value = "London & South East";
    volRole.value = "Festival Rantau 2027 crew";
    done.value = false;
  } else if (isStall.value) {
    stallName.value = "";
    stallCategory.value = "Hot food (Jalan Makan)";
    stallDesc.value = "";
    done.value = false;
  }
  dialog.value.showModal();
}
function confirmTickets() {
  const t = f.tickets.find((x) => x.type === choice.value) ?? f.tickets[0];
  choice.value =
    t.type + " · " + t.price + " × " + qty.value + " · " + ticketDay.value;
  done.value = true;
}
function confirmVolunteer() {
  const role =
    volRole.value === "Festival Rantau 2027 crew"
      ? "Festival crew"
      : volRole.value === "Arrival Buddy"
        ? "Arrival Buddy"
        : "Helpline rota";
  choice.value =
    (volName.value || "Anonymous") + " · " + volRegion.value + " · " + role;
  done.value = true;
}
function confirmStall() {
  choice.value =
    (stallName.value || "Untitled stall") +
    " · " +
    stallCategory.value +
    (stallDesc.value ? " · " + stallDesc.value : "");
  done.value = true;
}
// Parse "£8" / "Free" into a number for the total price row.
const tierCost = computed(() => {
  const t = f.tickets.find((x) => x.type === choice.value) ?? f.tickets[0];
  const n = parseFloat(t.price.replace(/[^0-9.]/g, ""));
  return isNaN(n) ? 0 : n;
});
const total = computed(() => tierCost.value * qty.value);
const totalLabel = computed(() =>
  total.value === 0 ? "Free" : "£" + total.value,
);
</script>
<template>
  <div class="notice" role="region" aria-label="Demo disclaimer">
    <span class="dot" aria-hidden="true"></span>
    Demo content — fictional organisation
  </div>
  <a href="#content" class="skip" @click.prevent="main.focus()"
    >Skip to content</a
  >
  <header
    class="dock"
    @keydown.esc="close"
    @pointerover="preparePage"
    @focusin="preparePage"
  >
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
    <RouterView v-slot="{ Component }">
      <div :key="route.path" class="sheet" :class="{ navigated }">
        <component :is="Component" @show="show" />
      </div>
    </RouterView>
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
  <dialog ref="dialog" class="ticket-dialog" aria-labelledby="title">
    <!-- Ticket reservation modal -->
    <template v-if="isTickets">
      <button aria-label="Close" class="close ticket-close" @click="dialog.close()">×</button>
      <div class="ticket-bunting" aria-hidden="true"></div>
      <small class="ticket-kicker">FESTIVAL RANTAU 2027 · SAT 12 – SUN 13 JUNE</small>
      <h3 id="title" class="ticket-title">{{ action }}</h3>
      <p class="ticket-sub">Pick a pass for Riverside Fields, London (fictional venue).</p>
      <template v-if="done" role="status">
        <b>Demo complete</b>
        <p>{{ choice }}</p>
        No booking or application was sent. No payment was taken.
      </template>
      <form v-else @submit.prevent="confirmTickets">
        <b class="field-label">Pass type</b>
        <div class="tier-list" role="radiogroup" aria-label="Pass type">
          <label
            v-for="t in f.tickets"
            :key="t.type"
            class="tier-card"
            :class="{ selected: choice === t.type }"
          >
            <input
              type="radio"
              name="tier"
              :value="t.type"
              v-model="choice"
            />
            <span class="tier-name">{{ t.type }}</span>
            <b class="tier-price">{{ t.price }}</b>
          </label>
        </div>
        <b class="field-label">Which day?</b>
        <select v-model="ticketDay" aria-label="Which day">
          <option v-for="d in ticketDays" :key="d">{{ d }}</option>
        </select>
        <div class="qty-row">
          <b class="field-label">Quantity</b>
          <div class="stepper" role="group" aria-label="Quantity">
            <button type="button" :disabled="qty <= 1" aria-label="Decrease quantity" @click="qty--">–</button>
            <span aria-live="polite">{{ qty }}</span>
            <button type="button" :disabled="qty >= 10" aria-label="Increase quantity" @click="qty++">+</button>
          </div>
        </div>
        <div class="total-row">
          <span class="total-label">Total · {{ qty }} {{ qty > 1 ? "passes" : "pass" }} · {{ ticketDay.replace(" 2027", "") }}</span>
          <b class="total-price" aria-live="polite">{{ totalLabel }}</b>
        </div>
        <p class="ticket-note">Preview only. No personal details or payment needed.</p>
        <button class="btn">Confirm demo →</button>
      </form>
    </template>
    <!-- Volunteer modal -->
    <template v-else-if="isVolunteer">
      <button aria-label="Close" class="close ticket-close" @click="dialog.close()">×</button>
      <div class="ticket-bunting" aria-hidden="true"></div>
      <small class="ticket-kicker">GOTONG-ROYONG</small>
      <h3 id="title" class="ticket-title">Volunteer with Rantau UK</h3>
      <p class="ticket-sub">
        Join the 120-strong festival crew, mentor a new student, or help on the
        helpline rota.
      </p>
      <div v-if="done" role="status" class="demo-done-card">
        <b>Demo complete</b>
        <p>{{ choice }}</p>
        <span>No signup was sent. No personal details were stored.</span>
      </div>
      <form v-else @submit.prevent="confirmVolunteer">
        <b class="field-label">Your name</b>
        <input
          type="text"
          v-model="volName"
          placeholder="e.g. Hakim"
          aria-label="Your name"
        />
        <b class="field-label">Region</b>
        <select v-model="volRegion" aria-label="Region">
          <option>London &amp; South East</option>
          <option>Midlands</option>
          <option>North West</option>
          <option>Yorkshire &amp; North East</option>
          <option>Scotland</option>
          <option>Wales</option>
          <option>South West</option>
          <option>Northern Ireland</option>
        </select>
        <b class="field-label">Where would you like to help?</b>
        <select v-model="volRole" aria-label="Where would you like to help">
          <option>Festival Rantau 2027 crew</option>
          <option>Arrival Buddy</option>
          <option>Helpline rota</option>
        </select>
        <div class="demo-alert">
          <span aria-hidden="true">✦</span>
          <span><b>Demo form only:</b> Rantau UK is a fictional organisation. Nothing you type here is sent or stored.</span>
        </div>
        <button class="btn">Send demo interest →</button>
      </form>
    </template>
    <!-- Stall application modal -->
    <template v-else-if="isStall">
      <button aria-label="Close" class="close ticket-close" @click="dialog.close()">×</button>
      <div class="ticket-bunting" aria-hidden="true"></div>
      <small class="ticket-kicker stall-kicker">JALAN MAKAN &amp; CRAFT ROW</small>
      <h3 id="title" class="ticket-title">Apply for a festival stall</h3>
      <p class="ticket-sub">
        60 stalls planned for Festival Rantau 2027 — food from all 13 states,
        batik, books and crafts.
      </p>
      <div v-if="done" role="status" class="demo-done-card">
        <b>Demo complete</b>
        <p>{{ choice }}</p>
        <span>No application was sent. No personal details were stored.</span>
      </div>
      <form v-else @submit.prevent="confirmStall">
        <b class="field-label">Stall or kitchen name</b>
        <input
          type="text"
          v-model="stallName"
          placeholder="e.g. Dapur Kuching"
          aria-label="Stall or kitchen name"
        />
        <b class="field-label">Category</b>
        <select v-model="stallCategory" aria-label="Category">
          <option>Hot food (Jalan Makan)</option>
          <option>Drinks &amp; desserts</option>
          <option>Batik &amp; crafts</option>
          <option>Books &amp; community</option>
        </select>
        <b class="field-label">What are you bringing?</b>
        <textarea
          v-model="stallDesc"
          rows="3"
          placeholder="e.g. Laksa Sarawak, kek lapis and teh C peng"
          aria-label="What are you bringing"
        ></textarea>
        <div class="demo-alert">
          <span aria-hidden="true">✦</span>
          <span><b>Demo form only:</b> Rantau UK is a fictional organisation. Nothing you type here is sent or stored.</span>
        </div>
        <button class="btn">Submit demo stall pitch →</button>
      </form>
    </template>
    <template v-else>
      <button aria-label="Close" class="close ticket-close" @click="dialog.close()">×</button>
      <div class="ticket-bunting" aria-hidden="true"></div>
      <small class="ticket-kicker">Rantau UK · Demo</small>
      <h3 id="title" class="ticket-title">{{ action }}</h3>
      <template v-if="member"
        ><b>{{ member.role }}</b>
        <p>{{ member.hometown }} → {{ member.uk_base }}</p>
        <p>{{ member.bio }}</p>
        <blockquote>“{{ member.quote }}”</blockquote></template
      >
      <p v-else-if="action === 'Social media'" class="ticket-sub">
        These fictional handles are for the hackathon demo only.
      </p>
      <div v-else-if="done" role="status" class="demo-done-card">
        <b>Demo complete</b>
        <p>{{ choice }}</p>
        <span>No booking or application was sent. No payment was taken.</span>
      </div>
      <form v-else @submit.prevent="done = true">
        <p class="ticket-sub">
          Free network access across 7 UK chapters, event updates, and welfare support.
        </p>
        <b class="field-label">{{
          options === a.chapters ? "Your chapter" : "Choose an option"
        }}</b>
        <select
          v-model="choice"
          :aria-label="options === a.chapters ? 'Your chapter' : 'Choose an option'"
        >
          <option v-for="o in options" :key="o">{{ o }}</option>
        </select>
        <p class="ticket-note">Preview only. No personal details or payment needed.</p>
        <button class="btn">Confirm demo →</button>
      </form>
    </template>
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

.notice {
  font-size: clamp(12px, 1.2vw, 14px);
  letter-spacing: 0.02em;
  padding-block: 6px;
}
.notice .dot {
  background: #b4182d;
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
  .brand:is(:hover, :focus-visible) .blossom g path {
    transform: rotate(9deg) scale(1.09);
  }
  .brand:active .blossom g path {
    transform: scale(0.82);
  }
}

/* Festival tickets, Volunteer & Stall reservation modal */
.ticket-dialog {
  width: min(94vw, 500px);
  max-height: 90dvh;
  overflow-y: auto;
  padding: 28px 26px 24px;
  border-radius: 22px;
  background: #fffdf8;
  border: 1.5px solid rgba(16, 46, 71, 0.16);
  box-shadow: 0 24px 60px rgba(16, 46, 71, 0.28);
  color: var(--ink);
}

.ticket-dialog::backdrop {
  background: rgba(12, 26, 44, 0.62);
  backdrop-filter: blur(5px);
}

.ticket-dialog :deep(.demo-alert) {
  background: #f6ead0;
  border: 1px dashed rgba(16, 46, 71, 0.24);
  margin: 14px 0 10px;
}

.ticket-bunting {
  height: 6px;
  margin: -28px -26px 18px;
  background: repeating-linear-gradient(
    90deg,
    #102e47 0 24px,
    #c73624 24px 48px,
    #ffc753 48px 72px,
    #0d6973 72px 96px
  );
}

.ticket-close {
  position: absolute;
  top: 14px;
  right: 14px;
  width: 34px;
  height: 34px;
  padding: 0;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: rgba(16, 46, 71, 0.08);
  color: var(--ink);
  font: 700 20px / 1 Arial, sans-serif;
  border: none;
  cursor: pointer;
}

.ticket-close:hover {
  background: rgba(199, 54, 36, 0.14);
  color: var(--red);
}

.ticket-kicker {
  display: block;
  font: 700 11px / 1.25 Arial, sans-serif;
  letter-spacing: 1.6px;
  text-transform: uppercase;
  color: var(--red);
  margin: 0 36px 6px 0;
}

.ticket-title {
  font: 700 clamp(22px, 3vw, 28px) / 1.15 Georgia, serif;
  color: var(--ink);
  margin: 0 0 6px;
}

.ticket-sub {
  font: 14px / 1.45 Arial, sans-serif;
  color: rgba(16, 46, 71, 0.74);
  margin: 0 0 18px;
}

.field-label {
  display: block;
  font: 700 11.5px / 1.2 Arial, sans-serif;
  letter-spacing: 0.7px;
  text-transform: uppercase;
  color: var(--ink);
  margin: 14px 0 8px;
}

.tier-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.tier-card {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 11px 14px;
  border-radius: 12px;
  border: 1.5px solid rgba(16, 46, 71, 0.16);
  background: white;
  cursor: pointer;
  transition: border-color 0.18s ease, background 0.18s ease;
}

.tier-card:hover {
  border-color: rgba(16, 46, 71, 0.35);
}

.tier-card.selected {
  border-color: var(--red);
  background: #fff6ea;
  box-shadow: 0 0 0 2px rgba(199, 54, 36, 0.12);
}

.tier-card input[type="radio"] {
  accent-color: var(--red);
  margin: 0;
  flex-shrink: 0;
  width: 16px;
  height: 16px;
}

.tier-name {
  flex: 1;
  font: 600 14px / 1.3 Arial, sans-serif;
  color: var(--ink);
}

.tier-price {
  font: 800 15px / 1 Georgia, serif;
  color: var(--red);
  white-space: nowrap;
}

.ticket-dialog select {
  display: block;
  width: 100%;
  background: white;
  border: 1.5px solid #d9d2bd;
  border-radius: 12px;
  padding: 10px 14px;
  font: 0.92rem / 1.4 Arial, sans-serif;
  color: var(--ink);
}

.qty-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 16px 0 14px;
}

.qty-row .field-label {
  margin: 0;
}

.stepper {
  display: inline-flex;
  align-items: center;
  border: 1.5px solid rgba(16, 46, 71, 0.2);
  border-radius: 999px;
  background: white;
  overflow: hidden;
}

.stepper button {
  width: 34px;
  height: 32px;
  padding: 0;
  display: grid;
  place-items: center;
  font: 700 16px / 1 Arial, sans-serif;
  color: var(--ink);
  background: transparent;
  border: none;
  cursor: pointer;
}

.stepper button:hover:not(:disabled) {
  background: rgba(16, 46, 71, 0.06);
}

.stepper button:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.stepper span {
  min-width: 28px;
  text-align: center;
  font: 700 14px / 1 Arial, sans-serif;
  color: var(--ink);
}

.total-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 13px 16px;
  border-radius: 12px;
  background: #f6ead0;
  border: 1px dashed rgba(16, 46, 71, 0.25);
  margin-bottom: 10px;
}

.total-label {
  font: 600 13px / 1.3 Arial, sans-serif;
  color: var(--ink);
}

.total-price {
  font: 800 20px / 1 Georgia, serif;
  color: var(--red);
  white-space: nowrap;
}

.ticket-note {
  font: 12px / 1.4 Arial, sans-serif;
  color: rgba(16, 46, 71, 0.65);
  margin: 14px 0 12px;
  text-align: center;
}

.demo-done-card {
  padding: 16px 18px;
  border-radius: 14px;
  background: #f6ead0;
  border: 1px dashed rgba(16, 46, 71, 0.25);
  font: 14px / 1.5 Arial, sans-serif;
}

.demo-done-card b {
  display: block;
  color: var(--ink);
  font-size: 16px;
  margin-bottom: 4px;
}

.demo-done-card p {
  margin: 0 0 6px;
  font-weight: 700;
  color: var(--red);
}

.ticket-dialog form .btn {
  width: 100%;
  justify-content: center;
}
</style>
