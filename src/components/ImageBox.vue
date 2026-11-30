<script setup>
defineProps({
  image: { type: String, default: '' },
  alt: { type: String, default: '' },
  caption: { type: String, default: '' },
})
</script>

<template>
  <figure class="image-box">
    <img v-if="image" :src="image" :alt="alt" />
    <div v-else class="placeholder">no image yet</div>
    <figcaption v-if="caption">{{ caption }}</figcaption>
  </figure>
</template>

<style scoped>
.image-box {
  max-width: 320px;
  margin: 1rem auto;
  padding: 0.5rem;
  background: var(--cream);
  border: 2px solid var(--ink);
  box-shadow: 4px 4px 0 var(--ink);
}
img,
.placeholder {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border: 2px solid var(--ink);
}
.placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg);
  font-family: var(--font-pixel);
  font-size: 1.2rem;
}
figcaption {
  margin-top: 0.4rem;
  font-family: var(--font-pixel);
  font-size: 1.1rem;
  text-align: center;
}
</style>