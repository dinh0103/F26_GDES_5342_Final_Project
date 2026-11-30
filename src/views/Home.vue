<script setup>
import WindowFrame from '../components/WindowFrame.vue'
import SpoilerBox from '../components/SpoilerBox.vue'
</script>

<template>
  <WindowFrame title="welcome.txt">
    <h2>Welcome to my website!</h2>

    <p>
      When I was a kid, I was obsessed with the creepy videos that floated around the internet. Some were made by people who just wanted to scare you, and some were just regular videos that somehow turned into something else once everyone started talking about them. I knew I should probably click away, but I never did.
    </p>

    <p>
      I was fascinated and scared at the same time, and honestly, I still get creeped out by some videos from back then. So this is my little archive of the strange side of early YouTube: the videos that were creepy by accident, the ones made to disturb on purpose, and the mysteries that grew around them.
    </p>

    <p>What videos do you remember being scared of or creeped out by?</p>

    <SpoilerBox label="click if you want idk lol">
      <p>This is where a hidden theory or extra detail will go.</p>
    </SpoilerBox>

  </WindowFrame>
</template>