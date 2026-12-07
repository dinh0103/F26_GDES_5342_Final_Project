<script setup>
defineProps({
  title: { type: String, default: 'untitled' },
})
</script>

<template>

  <section class="window">

    <div class="titlebar">
      <span>{{ title }}</span>
    </div>

    <div class="content">
      <slot />
    </div>

  </section>

</template>

<style scoped>
.window {
  background: var(--cream);
  border: 2px solid var(--ink);
  box-shadow: 5px 5px 0 var(--ink);
  margin-bottom: 1.5rem;
}

.titlebar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: var(--teal);
  color: var(--cream);
  border-bottom: 2px solid var(--ink);
  padding: 0.1rem 0.6rem;
  font-family: var(--font-pixel);
  font-size: 1.25rem;
}

.content {
  padding: 1rem 1.25rem;
}
</style>