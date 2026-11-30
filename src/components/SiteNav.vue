<script setup>
const links = [
  { to: '/', label: 'Home' },
  { to: '/beginning', label: 'The Beginning' },
  { to: '/videos', label: 'The Videos' },
  { to: '/mysteries', label: 'The Mysteries' },
  { to: '/legacy', label: 'The Legacy' },
]
</script>

<template>
  <nav class="site-nav" aria-label="Main">
    <RouterLink v-for="link in links" :key="link.to" :to="link.to">
      {{ link.label }}
    </RouterLink>
  </nav>
</template>

<style scoped>
.site-nav {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5rem;
  margin: 1rem 0 1.5rem;
}
a {
  font-family: var(--font-pixel);
  font-size: 1.3rem;
  padding: 0.15rem 0.9rem;
  background: var(--cream);
  color: var(--ink);
  text-decoration: none;
  border: 2px solid var(--ink);
  box-shadow: 3px 3px 0 var(--ink);
}
a:hover {
  background: var(--pink);
}
a.router-link-exact-active {
  background: var(--teal);
  color: var(--cream);
  box-shadow: none;
  transform: translate(3px, 3px);
}
</style>