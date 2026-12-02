<script setup>
import { ref, computed } from 'vue'
import WindowFrame from '../components/WindowFrame.vue'
import VideoCard from '../components/VideoCard.vue'

import fantastic from '../assets/thumbs/fantastic.png'
import slenderman from '../assets/thumbs/slenderman.jpg'
import dhmis from '../assets/thumbs/dhmis.jpg'

const videos = [
  {
    title: 'I Feel Fantastic',
    category: 'Accidental Horror',
    image: fantastic,
    alt: 'Screenshot from I Feel Fantastic',
    link: 'https://www.youtube.com/watch?v=6VVyVXz-drQ',
  },
  {
    title: 'Slender Man',
    category: 'Intentional Horror',
    image: slenderman,
    alt: 'Slender Man image',
    link: 'https://youtu.be/agqLu2vuO4I?si=2tsdPcoGXqlccKC-',
  },
  {
    title: "Don't Hug Me I'm Scared",
    category: 'Unsettling',
    image: dhmis,
    alt: "Screenshot from Don't Hug Me I'm Scared",
    link: 'https://youtu.be/9C_HReR_McQ?si=9S8jGYNMJsK0VhNE',
  },
]

const index = ref(0)
const current = computed(() => videos[index.value])

function next() {
  index.value = (index.value + 1) % videos.length
}
function prev() {
  index.value = (index.value - 1 + videos.length) % videos.length
}
</script>

<template>
  <div class="home-layout">
    <WindowFrame title="welcome.txt">
      <h2>Welcome to my website!</h2>
      <p>
        When I was a kid, I was obsessed with the creepy videos that floated around the internet. Some were made by people who just wanted to scare you, and some were just regular videos that somehow turned into something else once everyone started talking about them. I knew I should probably click away, but I never did.
      </p>
      <p>
        I was fascinated and scared at the same time, and honestly, I still get creeped out by some videos from back then. So this is my little archive of the strange side of early YouTube: the videos that were creepy by accident, the ones made to disturb on purpose, and the mysteries that grew around them.
      </p>
      <p>Any videos you remember being scared of or creeped out by?</p>
    </WindowFrame>

    <WindowFrame title="featured_videos">
      <VideoCard
          :key="index"
          :title="current.title"
          :category="current.category"
          :image="current.image"
          :alt="current.alt"
          :link="current.link"
      />

      <div class="controls">
        <button @click="prev" aria-label="Previous video">&laquo; prev</button>
        <span class="count">{{ index + 1 }} / {{ videos.length }}</span>
        <button @click="next" aria-label="Next video">next &raquo;</button>
      </div>
    </WindowFrame>
  </div>
</template>

<style scoped>
.home-layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0 1.5rem;
  align-items: start;
}

.controls {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 0.75rem;
}

.count {
  font-family: var(--font-pixel);
  font-size: 1.25rem;
}

button {
  font-family: var(--font-pixel);
  font-size: 1.2rem;
  padding: 0.1rem 0.8rem;
  background: var(--cream);
  color: var(--ink);
  border: 2px solid var(--ink);
  box-shadow: 3px 3px 0 var(--ink);
  cursor: pointer;
}
button:hover {
  background: var(--cream);
}
button:active {
  box-shadow: none;
  transform: translate(3px, 3px);
}

@media (min-width: 700px) {
  .home-layout {
    grid-template-columns: 1.6fr 1fr;
  }
}
</style>