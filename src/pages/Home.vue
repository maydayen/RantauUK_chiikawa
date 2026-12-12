<script setup>
import data from "../../contents.json";
import Skyline from "../Skyline.vue";
const a = data.about;
</script>
<template>
  <section id="home" class="wrap hero">
    <div>
      <small><i></i>{{ a.full_name }}</small>
      <h1>Far from home,<br /><em>close at heart.</em></h1>
      <p>{{ a.summary }}</p>
      <div class="actions">
        <a class="btn red" href="/festival/"
          >{{ a.hero_cta_primary.label }} <span>→</span></a
        >
        <a class="link" href="/join/">{{ a.hero_cta_secondary.label }}</a>
      </div>
    </div>
    <Skyline class="art" />
  </section>
  <div class="dark">
    <div class="wrap stats">
      <div v-for="fact in a.key_facts" :key="fact.label">
        <b>{{ fact.value }}</b>{{ fact.label }}
      </div>
    </div>
  </div>
</template>
