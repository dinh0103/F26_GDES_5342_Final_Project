<script setup>
defineProps({
  label: { type: String, default: 'click to reveal' },
})
</script>

<template>
  <details class="spoiler">
    <summary>▶ {{ label }}</summary>
    <div class="spoiler-body">
      <slot />
    </div>
  </details>
</template>

<style scoped>
.spoiler {
  border: 2px solid var(--ink);
  background: var(--cream);
  margin: 1rem 0;
}
summary {
  cursor: pointer;
  padding: 0.2rem 0.75rem;
  background: var(--pink);
  font-family: var(--font-pixel);
  font-size: 1.25rem;
  list-style: none;
}
summary::-webkit-details-marker {
  display: none;
}
summary:hover {
  background: var(--teal);
  color: var(--cream);
}
.spoiler-body {
  padding: 0.75rem 1rem;
  border-top: 2px dashed var(--ink);
}
</style>