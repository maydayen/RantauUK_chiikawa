<script setup>
import { ref, computed, defineAsyncComponent } from "vue";
import data from "../contents.json";
const { about: a, flagship_event: f, contact } = data;
const menu = ref(false);
const pages = import.meta.glob("./pages/*.vue");
const active =
  location.pathname.split("/")[1].replace("index.html", "") || "home";
const pageName = active.charAt(0).toUpperCase() + active.slice(1);
const page = defineAsyncComponent(
  pages["./pages/" + pageName + ".vue"] ?? pages["./pages/Home.vue"],
);
const nav = {
  home: "Home",
  about: "About us",
  history: "History",
  mission: "Our mission",
  committee: "Committee",
  festival: "Festival 2027",
};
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
  <div class="notice">Demo content — fictional organisation</div>
  <div class="decor-lights" aria-hidden="true"></div>
  <div class="decor-bunga" aria-hidden="true"></div>
  <header @keydown.esc="menu = false">
    <div class="wrap row">
      <a class="brand" href="/" @click="menu = false"
        ><img src="/mark.svg" alt="" />Rantau UK</a
      >
      <nav :class="{ open: menu }" @click="menu = false">
        <a
          v-for="(name, id) in nav"
          :key="id"
          :href="id === 'home' ? '/' : '/' + id + '/'"
          :aria-current="active === id ? 'page' : null"
          >{{ name }}</a
        >
      </nav>
      <a
        class="btn"
        href="/festival/#tickets"
        :aria-current="active === 'join' ? 'page' : null"
        @click="menu = false"
        >Join us <span>→</span></a
      >
      <button
        class="burger"
        :aria-expanded="menu"
        aria-label="Toggle navigation"
        @click="menu = !menu"
      >
        {{ menu ? "×" : "☰" }}
      </button>
    </div>
  </header>
  <main @click="menu = false">
    <component :is="page" @show="show" />
  </main>
  <footer class="dark">
    <div class="wrap">
      <div class="split">
        <div>
          <a class="brand" href="/"><img src="/mark.svg" alt="" />Rantau UK</a>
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
  <dialog ref="dialog" :class="{ 'ticket-dialog': isTickets || isVolunteer || isStall }" aria-labelledby="title">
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
      <small class="ticket-kicker">GOTONG-ROYONG</small>
      <h3 id="title" class="ticket-title">Volunteer with Rantau UK</h3>
      <p class="ticket-sub">
        Join the 120-strong festival crew, mentor a new student, or help on the
        helpline rota.
      </p>
      <template v-if="done" role="status">
        <b>Demo complete</b>
        <p>{{ choice }}</p>
        No signup was sent. No personal details were stored.
      </template>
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
      <small class="ticket-kicker stall-kicker">JALAN MAKAN &amp; CRAFT ROW</small>
      <h3 id="title" class="ticket-title">Apply for a festival stall</h3>
      <p class="ticket-sub">
        60 stalls planned for Festival Rantau 2027 — food from all 13 states,
        batik, books and crafts.
      </p>
      <template v-if="done" role="status">
        <b>Demo complete</b>
        <p>{{ choice }}</p>
        No application was sent. No personal details were stored.
      </template>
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
    </template>
  </dialog>
</template>
