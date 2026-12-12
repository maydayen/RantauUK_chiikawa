<script setup>
import data from "../../contents.json";
const c = data.committee;
const emit = defineEmits(["show"]);
</script>
<template>
  <section id="committee" class="mint">
    <div class="wrap">
      <small>Committee · {{ c.term }}</small>
      <h1>Meet our volunteers</h1>
      <p>{{ c.intro }}</p>
      <div class="cards">
        <button
          v-for="person in c.members"
          :key="person.name"
          @click="emit('show', person.name, person)"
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
</template>
