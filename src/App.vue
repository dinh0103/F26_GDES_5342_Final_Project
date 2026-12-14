<script setup>
import SiteNav from './components/SiteNav.vue'
</script>

<template>
  <div class="page">
    <header class="site-header">
      <h1>Nostalgic Early Creepy Things on the Web</h1>
      <p class="tagline">a mini archive of creepy things that stuck to me growing up</p>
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