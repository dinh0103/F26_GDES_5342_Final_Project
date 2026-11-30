<script setup>
import WindowFrame from '@/components/WindowFrame.vue'
import VideoCard from '@/components/VideoCard.vue'
import fantastic from '@/assets/thumbs/fantastic.png'
import slenderman from '@/assets/thumbs/slenderman.jpg'
import dhmis from '@/assets/thumbs/dhmis.jpg'
</script>

<template>
  <div class="home-layout">
    <WindowFrame title="welcome.txt">
      <h2>Welcome to my website!!</h2>
      <p>
        When I was a kid, I was obsessed with the creepy videos that floated around the internet. Some were made by people who just wanted to scare you, and some were just regular videos that somehow turned into something else once everyone started talking about them. I knew I should probably click away, but I never did.
      </p>
      <p>
        I was fascinated and scared at the same time, and honestly, I still get creeped out by some videos from back then. So this is my little archive of the strange side of early YouTube: the videos that were creepy by accident, the ones made to disturb on purpose, and the mysteries that grew around them.
      </p>
      <p>Any videos you remember being scared of or creeped out by?</p>
    </WindowFrame>

    <WindowFrame title="featured_videos">
      <div class="grid">

        <VideoCard
            title="I Feel Fantastic"
            category="Accidental Horror"
            :image="fantastic"
            alt="Screenshot from I Feel Fantastic">
        </VideoCard>

        <VideoCard
            title="Slender Man / Marble Hornets"
            category="Intentional Horror"
            :image="slenderman"
            alt="Slenderman">
        </VideoCard>

        <VideoCard
            title="Don't Hug Me I'm Scared"
            category="Rabbit Hole"
            :image="showscreenshot"
            alt="Don't Hug Me I'm Scared">
        </VideoCard>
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

.grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media (min-width: 700px) {
  .home-layout {
    grid-template-columns: 1.6fr 1fr;
  }
}
</style>