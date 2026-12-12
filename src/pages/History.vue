<script setup>
import data from "../../contents.json";
import { ref, computed } from "vue";
const history = data.history;
const year = ref(0);
const milestone = computed(() => history.milestones[year.value]);
</script>
<template>
  <section id="history" class="mint">
    <div class="wrap">
      <small>Our history</small>
      <h1>{{ history.intro }}</h1>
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
</template>
