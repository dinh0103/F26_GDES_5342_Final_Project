<script setup>
defineProps({
  title: { type: String, required: true },
  category: { type: String, default: '' },
  link: { type: String, default: '' },
  image: { type: String, default: '' },
  alt: { type: String, default: '' },
})
</script>

<template>
  <article class="card">
    <p class="category">{{ category }}</p>
    <h3>{{ title }}</h3>

    <component
        :is="link ? 'a' : 'div'"
        :href="link || undefined"
        :target="link ? '_blank' : undefined"
        :rel="link ? 'noopener' : undefined"
        class="thumb-link"
    >
      <img v-if="image" :src="image" :alt="alt" class="thumb" />
      <div v-else class="thumb placeholder">no thumbnail yet</div>
    </component>

    <a v-if="link" :href="link" target="_blank" rel="noopener" class="more">
      watch on youtube &raquo;
    </a>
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
  color: var(--red);
  margin: 0;
}
h3 {
  margin: 0.2rem 0 0.5rem;
}
.thumb-link {
  display: block;
}
.thumb {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border: 2px solid var(--ink);
  margin-bottom: 0.5rem;
}
.placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg);
  font-family: var(--font-pixel);
  font-size: 1.1rem;
}
.more {
  display: block;
  font-family: var(--font-pixel);
  font-size: 1.2rem;
}
</style>