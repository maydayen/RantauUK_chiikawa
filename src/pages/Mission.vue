<script setup>
import data from "../../contents.json";
const v = data.vision_mission;
</script>
<template>
  <section id="mission" class="wrap">
    <div class="split">
      <div>
        <small>Our vision</small>
        <h1>{{ v.vision }}</h1>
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
</template>
