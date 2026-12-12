<script setup>
import data from "../../contents.json";
const extra = data.optional_extras;
const emit = defineEmits(["show"]);
</script>
<template>
  <section id="join" class="mint">
    <div class="wrap">
      <small>Get involved</small>
      <h1>Join Rantau UK</h1>
      <div class="cards">
        <button
          v-for="item in extra.get_involved"
          :key="item.title"
          @click="emit('show', item.title)"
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
</template>
