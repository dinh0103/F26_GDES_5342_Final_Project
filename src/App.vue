<script setup>
import SiteNav from './components/SiteNav.vue'
</script>

<template>
  <div class="page">
    <header class="site-header">
      <h1>Nostalgic Early Creepy Things</h1>
      <p class="tagline">a mini archive of fun stuff</p>
    </header>

    <div class="layout">
      <SiteNav />
      <main>
        <RouterView />
      </main>
    </div>

    <footer class="site-footer">
      <p></p>
    </footer>
  </div>
</template>