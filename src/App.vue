<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";
import Skyline from "./Skyline.vue";
import data from "../contents.json";

const {
  about: a,
  history,
  vision_mission: v,
  committee: c,
  flagship_event: f,
  optional_extras: extra,
  contact,
} = data;
const nav = {
  home: "Home",
  about: "About us",
  history: "History",
  mission: "Our mission",
  committee: "Committee",
  festival: "Festival 2027",
};
const active = ref("home"),
  menu = ref(false),
  year = ref(0),
  day = ref(0);
const milestone = computed(() => history.milestones[year.value]);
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
function show(title, person = null) {
  menu.value = false;
  action.value = title;
  member.value = person;
  choice.value = options.value[0];
  done.value = false;
  dialog.value.showModal();
}
function position() {
  active.value =
    Object.keys(nav)
      .reverse()
      .find(
        (id) => document.getElementById(id).getBoundingClientRect().top < 150,
      ) || "home";
}
onMounted(() => {
  position();
  window.addEventListener("scroll", position, { passive: true });
});
onUnmounted(() => window.removeEventListener("scroll", position));
</script>
<template>
  <div class="notice">Demo content — fictional organisation</div>
  <header @keydown.esc="menu = false">
    <div class="wrap row">
      <a class="brand" href="#home" @click="menu = false"
        ><img src="/mark.svg" alt="" />Rantau UK</a
      >
      <nav :class="{ open: menu }" @click="menu = false">
        <a
          v-for="(name, id) in nav"
          :key="id"
          :href="'#' + id"
          :aria-current="active === id ? 'location' : null"
          >{{ name }}</a
        >
      </nav>
      <a class="btn" href="#join" @click="menu = false"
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
    <section id="home" class="wrap hero">
      <div>
        <small><i></i>{{ a.full_name }}</small>
        <h1>Far from home,<br /><em>close at heart.</em></h1>
        <p>{{ a.summary }}</p>
        <div class="actions">
          <a class="btn red" :href="a.hero_cta_primary.href"
            >{{ a.hero_cta_primary.label }} <span>→</span></a
          >
          <a class="link" href="#join">{{ a.hero_cta_secondary.label }}</a>
        </div>
      </div>
      <Skyline class="art" />
    </section>
    <div class="dark">
      <div class="wrap stats">
        <div v-for="fact in a.key_facts" :key="fact.label">
          <b>{{ fact.value }}</b
          >{{ fact.label }}
        </div>
      </div>
    </div>
    <section class="wrap split" id="about">
      <div>
        <small>About Rantau UK</small>
        <h2>{{ a.full_name_malay }}</h2>
        <p>{{ a.name_meaning }}</p>
      </div>
      <div>
        <p>{{ a.description }}</p>
        <h3>Our seven chapters</h3>
        <div class="tags">
          <span v-for="chapter in a.chapters" :key="chapter">{{
            chapter
          }}</span>
        </div>
      </div>
    </section>
    <section id="history" class="mint">
      <div class="wrap">
        <small>Our history</small>
        <h2>{{ history.intro }}</h2>
        <div class="years">
          <button
            v-for="(item, i) in history.milestones"
            :key="item.year"
            :aria-pressed="year === i"
            @click="year = i"
          >
            {{ item.year }}
          </button>
        </div>
        <div class="story" aria-live="polite">
          <em>{{ milestone.year }}</em>
          <div>
            <h3>{{ milestone.title }}</h3>
            <p>{{ milestone.body }}</p>
          </div>
        </div>
      </div>
    </section>
    <section id="mission" class="wrap">
      <div class="split">
        <div>
          <small>Our vision</small>
          <h2>{{ v.vision }}</h2>
        </div>
        <div>
          <small>Our mission</small>
          <p class="lead">{{ v.mission }}</p>
        </div>
      </div>
      <div class="cards">
        <article v-for="item in v.commitments" :key="item.title">
          <h3>{{ item.title }}</h3>
          {{ item.body }}
        </article>
      </div>
      <h3>Our values</h3>
      <details v-for="item in v.values" :key="item.name">
        <summary>{{ item.name }}</summary>
        <p>{{ item.meaning }}</p>
      </details>
    </section>
    <section id="committee" class="mint">
      <div class="wrap">
        <small>Committee · {{ c.term }}</small>
        <h2>Meet our volunteers</h2>
        <p>{{ c.intro }}</p>
        <div class="cards">
          <button
            v-for="person in c.members"
            :key="person.name"
            @click="show(person.name, person)"
          >
            <span class="avatar">{{
              person.name
                .split(" ")
                .slice(0, 2)
                .map((n) => n[0])
                .join("")
            }}</span><b>{{ person.name }} →</b>{{ person.role }}
          </button>
        </div>
      </div>
    </section>
    <section id="festival" class="dark">
      <div class="wrap">
        <small>{{ f.edition }} · {{ f.dates.display }}</small>
        <h2>{{ f.name }}</h2>
        <div class="split">
          <div>
            <h3>{{ f.tagline }}</h3>
            <p>{{ f.description }}</p>
          </div>
          <div>
            <h3>{{ f.venue }}</h3>
            <p>{{ f.hours }} · UK time</p>
            <div class="actions">
              <button class="btn gold" @click="show('Festival tickets')">
                {{ f.ctas[0].label }} →
              </button>
              <button
                v-for="cta in f.ctas.slice(1)"
                :key="cta.href"
                class="link"
                @click="show(cta.label)"
              >
                {{ cta.label }}
              </button>
            </div>
          </div>
        </div>
        <div class="stats">
          <div v-for="fact in f.last_year" :key="fact.label">
            <b>{{ fact.value }}</b
            >{{ fact.label }}
          </div>
        </div>
      </div>
    </section>
    <section class="wrap split programme">
      <div>
        <small>Festival highlights</small>
        <h2>Across the field</h2>
        <details
          v-for="(item, i) in f.highlights"
          :key="item.title"
          :open="i === 0"
        >
          <summary>{{ item.title }}</summary>
          <p>{{ item.body }}</p>
        </details>
      </div>
      <div>
        <small>Programme · UK time</small>
        <h2>Plan your day</h2>
        <div class="days">
          <button
            v-for="(d, i) in f.programme"
            :key="d.day"
            :aria-pressed="day === i"
            @click="day = i"
          >
            {{ d.day }}
          </button>
        </div>
        <div
          class="line"
          v-for="item in f.programme[day].items"
          :key="item.time"
        >
          <b>{{ item.time }}</b
          >{{ item.title }}
        </div>
      </div>
    </section>
    <div class="wrap tickets" id="tickets">
      <h3>Festival tickets</h3>
      <button
        class="line"
        v-for="t in f.tickets"
        :key="t.type"
        @click="
          show('Festival tickets');
          choice = t.type + ' · ' + t.price;
        "
      >
        {{ t.type }}<b>{{ t.price }} →</b>
      </button>
    </div>
    <section id="join" class="mint">
      <div class="wrap">
        <small>Get involved</small>
        <h2>Join Rantau UK</h2>
        <div class="cards">
          <button
            v-for="item in extra.get_involved"
            :key="item.title"
            @click="show(item.title)"
          >
            <b>{{ item.title }} →</b>{{ item.body }}
          </button>
        </div>
        <div class="split">
          <blockquote v-for="t in extra.testimonials" :key="t.name">
            “{{ t.quote }}”<cite>{{ t.name }} · {{ t.context }}</cite>
          </blockquote>
        </div>
      </div>
    </section>
  </main>
  <footer class="dark">
    <div class="wrap">
      <div class="split">
        <div>
          <a class="brand" href="#home"
            ><img src="/mark.svg" alt="" />Rantau UK</a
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
