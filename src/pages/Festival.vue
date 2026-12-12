<script setup>
import data from "../../contents.json";
import { ref } from "vue";
const day = ref(0);
const f = data.flagship_event;
const emit = defineEmits(["show"]);
</script>
<template>
  <section id="festival" class="dark">
    <div class="wrap">
      <small>{{ f.edition }} · {{ f.dates.display }}</small>
      <h1>{{ f.name }}</h1>
      <div class="split">
        <div>
          <h3>{{ f.tagline }}</h3>
          <p>{{ f.description }}</p>
        </div>
        <div>
          <h3>{{ f.venue }}</h3>
          <p>{{ f.hours }} · UK time</p>
          <div class="actions">
            <button class="btn gold" @click="emit('show', 'Festival tickets')">
              {{ f.ctas[0].label }} →
            </button>
            <button
              v-for="cta in f.ctas.slice(1)"
              :key="cta.href"
              class="link"
              @click="emit('show', cta.label)"
            >
              {{ cta.label }}
            </button>
          </div>
        </div>
      </div>
      <div class="stats">
        <div v-for="fact in f.last_year" :key="fact.label">
          <b>{{ fact.value }}</b>{{ fact.label }}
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
      <div class="line" v-for="item in f.programme[day].items" :key="item.time">
        <b>{{ item.time }}</b>{{ item.title }}
      </div>
    </div>
  </section>
  <div class="wrap tickets" id="tickets">
    <h3>Festival tickets</h3>
    <button
      class="line"
      v-for="t in f.tickets"
      :key="t.type"
      @click="emit('show', 'Festival tickets', null, t.type + ' · ' + t.price)"
    >
      {{ t.type }}<b>{{ t.price }} →</b>
    </button>
  </div>
</template>
