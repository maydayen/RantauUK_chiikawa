<script setup>
import data from "../../contents.json";
const a = data.about;
</script>
<template>
  <section class="wrap split" id="about">
    <div>
      <small>About Rantau UK</small>
      <h1>{{ a.full_name_malay }}</h1>
      <p>{{ a.name_meaning }}</p>
    </div>
    <div>
      <p>{{ a.description }}</p>
      <h3>Our seven chapters</h3>
      <div class="tags">
        <span v-for="chapter in a.chapters" :key="chapter">{{ chapter }}</span>
      </div>
    </div>
  </section>
</template>
