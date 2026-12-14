<script setup>
import { ref, computed } from 'vue'
import WindowFrame from '@/components/WindowFrame.vue'
import VideoCard from '@/components/VideoCard.vue'

import fantastic from '@/assets/images/fantastic.png'
import slenderman from '@/assets/images/slenderman.jpg'
import dhmis from '@/assets/images/dhmis.jpg'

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
    category: 'Video Game',
    image: slenderman,
    alt: 'Slender Man image',
    link: 'https://youtu.be/agqLu2vuO4I?si=2tsdPcoGXqlccKC-',
  },
  {
    title: "Don't Hug Me I'm Scared",
    category: 'Short Series',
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
      <h2>Hello!</h2>
      <p>
        When I was a kid I watched a lot of creepy stuff online.
        Weird videos, strange games, the kind of thing people would pass around and talk about.
        Some of it was made to be scary, and some of it was just normal stuff that got weird once people started making up stories about it.
      </p>

      <p>
        I watched way more of it than I probably should have,
        and some of it still creeps me out a little. I didn't really think about it much after that.
      </p>

      <p>
        Then a while ago I was talking with some friends about old internet stuff,
        and we started bringing up the videos and games we used to be scared of.
        Half of them I'd completely forgotten about, and some of them we couldn't even find anymore.
        It was fun trying to remember the details and figure out what was real and what was just something people said.
      </p>

      <p>
        That's where the idea for this site came from. I wanted somewhere to keep track of a good chunk of it:
        the videos, the games, and the stories that came with them, before more of it gets lost.
      </p>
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
  display: flex;
  flex-direction: column;
}

@media (min-width: 600px) {
  .home-layout {
    flex-direction: row;
    align-items: flex-start;
    gap: 1.5rem;
  }
  .home-layout > :first-child {
    width: 60%;
  }
  .home-layout > :last-child {
    width: 38%;
  }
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
  background: var(--pink);
}
button:active {
  box-shadow: none;
  transform: translate(3px, 3px);
}
</style>