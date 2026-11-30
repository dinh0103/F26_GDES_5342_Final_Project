<script setup>
defineProps({
  title: { type: String, required: true },
  category: { type: String, default: '' },
  link: { type: String, default: '' },
})
</script>

<template>
  <article class="card">
    <p class="category">{{ category }}</p>
    <h3>{{ title }}</h3>
    <p><slot /></p>
    <a v-if="link" :href="link" target="_blank" rel="noopener">watch / read more &raquo;</a>
  </article>
</template>

<style scoped>
.card {
  border: 2px solid var(--ink);
  background: #fffaf0;
  padding: 0.75rem;
}
.category {
  font-family: var(--font-pixel);
  font-size: 1.1rem;
  color: var(--teal-dark);
  margin: 0;
}
h3 {
  margin: 0.2rem 0 0.5rem;
}
</style>