<script setup>
import SiteNav from './components/SiteNav.vue'
</script>

<template>
  <div class="page">
    <header class="site-header">
      <h1>Early Strange Side of Youtube</h1>
      <p class="tagline">description of something about early creepy youtube</p>
    </header>

    <SiteNav />

    <main>
      <RouterView />
    </main>

    <footer class="site-footer">
      <p>Not affiliated with YouTube</p>
    </footer>
  </div>
</template>

<script scoped>

</script>