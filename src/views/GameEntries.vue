<script setup>
import WindowFrame from '@/components/WindowFrame.vue'

import slenderman from '@/assets/images/slenderman.jpg'
import chica from '@/assets/images/chica.jpg'
</script>

<template>

  <WindowFrame title="game_entry_01">
    <div class="video-row">
      <img :src="slenderman"
           alt="Screenshot from Slender: The Eight Pages"
           class="video-thumb"
      />

      <div class="video-text">
        <h3>Slender: The Eight Pages</h3>
        <p>
          A free first-person horror game made by Mark J. Hadley in 2012. You walk through a
          dark forest with a flashlight, collecting eight pages while Slender Man hunts you. It
          spread through Let's Play videos on YouTube, and PewDiePie's video helped make it go
          viral.
        </p>

        <p class="source">
          Watch:
          <a href="https://youtu.be/agqLu2vuO4I?si=2tsdPcoGXqlccKC-" target="_blank" rel="noopener">Slender: The Eight Pages Jumpscare</a>
        </p>
      </div>
    </div>
  </WindowFrame>

  <WindowFrame title="game_entry_02">
    <div class="video-row">
      <img :src="chica"
           alt="Chica from Five Nights at Freddy's"
           class="video-thumb"
      />

      <div class="video-text">
        <h3>Five Nights at Freddy's</h3>
        <p>
          A point-and-click horror game made by Scott Cawthon and released in August 2014. You
          play a night security guard at a pizzeria and have to keep the animatronics out of
          your office, or you get a jumpscare. Cawthon got the idea after players said the
          character in his earlier game looked like a scary animatronic animal.
        </p>

        <p class="source">
          Watch:
          <a href="https://youtu.be/RP4UTOek0-Y?si=qOSw6EufaAB_M4gZ" target="_blank" rel="noopener">Five Nights at Freddy's Trailer</a>
        </p>
      </div>
    </div>
  </WindowFrame>
</template>

<style scoped>
.category {
  font-family: var(--font-pixel);
  font-size: 1.1rem;
  color: var(--red);
  margin: 0;
}

.thumb {
  display: block;
  width: 100%;
  max-width: 420px;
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

.memory {
  padding: 0.5rem 0.75rem;
  background: #fffaf0;
  border: 2px dashed var(--ink);
}

.memory-label {
  font-family: var(--font-pixel);
  font-size: 1.2rem;
  color: var(--teal-dark);
  margin-right: 0.4rem;
}

.source {
  font-size: 0.85rem;
  margin-top: 1rem;
  padding-top: 0.5rem;
  border-top: 2px dashed var(--ink);
}

.video-row {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.video-thumb {
  float: left;
  width: 60%;
  margin: 0 1rem 0.5rem 0;
}

@media (min-width: 600px) {
  .video-row {
    display: block;
  }
  .video-thumb {
    float: left;
    width: 60%;
    margin: 0 1rem 0.5rem 0;
  }
  .video-row .source {
    clear: both;
  }
}
</style>