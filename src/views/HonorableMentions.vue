<script setup>
import WindowFrame from '@/components/WindowFrame.vue'

import bendrowned from '@/assets/images/bendrowned.png'
import petscop from '@/assets/images/petscop.png'
import pt from '@/assets/images/pt.jpg'
import yearwalk from '@/assets/images/yearwalk.jpg'
</script>

<template>
  <WindowFrame title="honorable_mentions">
    <h3>Honorable Mentions</h3>
    <p>
      These didn't get a full entry but I still think worth mentioning since I remember seeing these around a lot
    </p>
  </WindowFrame>

  <div class="cards">
    <WindowFrame title="1" class="card">
      <img :src="bendrowned"
           alt="Ben Drowned"
           class="thumb"
      />

      <h3>Ben Drowned</h3>
      <p>A haunted Majora's Mask cartridge story from 2010.</p>

    </WindowFrame>

    <WindowFrame title="2" class="card">
      <img :src="petscop"
           alt="Petscop"
           class="thumb"
      />

      <h3>Petscop</h3>
      <p>A Let's Play of a strange PlayStation game that never existed.</p>

    </WindowFrame>

    <WindowFrame title="3" class="card">
      <img :src="pt"
           alt="P.T."
           class="thumb"
      />

      <h3>P.T.</h3>
      <p>A free horror demo that secretly teased Silent Hills.</p>

    </WindowFrame>

    <WindowFrame title="4" class="card">
      <img :src="yearwalk"
           alt="yearwalk"
           class="thumb"
      />

      <h3>Year Walk</h3>
      <p>A 2013 folklore horror game from Simogo, based on a real Swedish tradition called Årsgång.</p>
    </WindowFrame>
  </div>
</template>

<style scoped>
.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 0 1.5rem;
}

.card {
  width: 100%;
}

.thumb {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border: 2px solid var(--ink);
  margin-bottom: 0.75rem;
}

.placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg);
  font-family: var(--font-pixel);
  font-size: 1.1rem;
}

@media (min-width: 600px) {
  .card {
    width: calc(50% - 0.75rem);
  }
}
</style>