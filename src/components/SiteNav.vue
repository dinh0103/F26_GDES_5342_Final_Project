<script setup>
import WindowFrame from './WindowFrame.vue'

const links = [
  { to: '/', label: 'Home' },
  { to: '/beginning', label: 'Beginning' },
  { to: '/video-entries', label: 'YouTube' },
  { to: '/game-entries', label: 'Games' },
  { to: '/legacy', label: 'Legacy' },
  { to: '/honorable-mentions', label: 'Honorable Mentions' },
  { to: '/modern-horror', label: 'Modern Horror' },
  { to: '/memories', label: 'Your Memories' },
  { to: '/sources', label: 'Sources' },
]
</script>

<template>
  <nav class="site-nav" aria-label="Main">
    <WindowFrame title="menu">
      <RouterLink v-for="link in links" :key="link.to" :to="link.to">
        <span class="label">{{ link.label }}</span>
      </RouterLink>
    </WindowFrame>
  </nav>
</template>

<style scoped>
.site-nav :deep(.content) {
  padding: 0.5rem;
}
a {
  display: flex;
  align-items: flex-start;
  gap: 0.4rem;
  font-family: var(--font-pixel);
  font-size: 1.3rem;
  line-height: 1.2;
  padding: 0.25rem 0.4rem;
  color: var(--ink);
  text-decoration: none;
}
.icon {
  flex-shrink: 0;
}
a:hover {
  background: var(--pink);
}
a.router-link-exact-active {
  background: var(--teal);
  color: var(--cream);
}
</style>