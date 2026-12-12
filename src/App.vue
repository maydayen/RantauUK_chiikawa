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
  <div class="notice">Demo content — fictional organisation</div>
  <header @keydown.esc="menu = false">
    <div class="wrap row">
      <a class="brand" href="/" @click="menu = false"
        ><img src="/mark.svg" width="45" height="45" alt="" />Rantau UK</a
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
        href="/join/"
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
          <a class="brand" href="/"
            ><img src="/mark.svg" width="45" height="45" alt="" />Rantau UK</a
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
