<script setup>
import WindowFrame from '@/components/WindowFrame.vue'

import fantastic from '@/assets/thumbs/fantastic.png'
import slenderman from '@/assets/thumbs/slenderman.jpg'
import dhmis from '@/assets/thumbs/dhmis.jpg'
</script>

<template>

  <WindowFrame title="i_feel_fantastic">
    <div class="video-row">
      <img :src="fantastic"
           alt="Screenshot from I Feel Fantastic"
           class="video-thumb" />

      <div class="video-text">
        <h3 id="i-feel-fantastic">I Feel Fantastic</h3>

        <p>
          "A short video of an animatronic mannequin named Tara the
          Android, who sings a repeating line about feeling fantastic while her arms jerk and
          her head turns stiffly. It was created by John Bergeron, an android enthusiast and
          musician, as a music video in 2004. He presented Tara as an attempt at the first pop
          star android, and it was not meant to be a horror video.
        </p>

        <p>
          In 2009, five years after it was made, a YouTube user named Creepyblog re-uploaded
          part of it with no explanation under the title "I Feel Fantastic." The longer original
          had already disappeared from the internet, so viewers had almost nothing to go on.
          They began asking who made it and why, and the video became popular in the early
          2010s.
        </p>

        <p class="source">
          Watch:
          <a href="https://www.youtube.com/watch?v=6VVyVXz-drQ" target="_blank" rel="noopener">I Feel Fantastic on YouTube</a>
        </p>
      </div>
    </div>
  </WindowFrame>

  <WindowFrame title="dont_hug_me_im_scared">
    <div class="video-row">
      <img :src="dhmis"
           alt="Screenshot from Don't Hug Me I'm Scared"
           class="video-thumb" />

      <div class="video-text">
        <h3 id="dhmis">Don't Hug Me I'm Scared</h3>

        <p>
          A British puppet web series created by Becky Sloan and
          Joseph Pelling, who met at Kingston University. They made the first episode in their
          free time with no budget, and six short episodes were posted on YouTube between July
          2011 and June 2016.
        </p>

        <p>
          Each episode starts like a children's show, with colorful puppets similar to the ones
          on Sesame Street or the Muppets. Three main characters, Red Guy, Yellow Guy, and Duck,
          are taught a lesson on a topic like time or computers by a friendly talking object. As
          the lesson goes on, it turns dark and surreal. The later episodes connect to each
          other and build a larger story in the background, which is part of why fans analyzed
          them so closely.
        </p>

        <p class="source">
          Watch:
          <a href="https://youtu.be/9C_HReR_McQ?si=9S8jGYNMJsK0VhNE" target="_blank" rel="noopener">Don't Hug Me I'm Scared on YouTube</a>
        </p>

      </div>
    </div>
  </WindowFrame>

  <WindowFrame title="comparison">
    <h3>Accident vs. Intentional</h3>

    <p>
      We usually think about how scary something feels to us, but it's easy to forget that
      some media started out with a completely different intention and was only
      reinterpreted later. Bergeron made Tara hoping to entertain future generations, and as
      technology advances, it raises questions we haven't asked before about things like
      androids. Nobody involved in the original music video was trying to scare anyone.
    </p>

    <p>
      Slender Man and Don't Hug Me I'm Scared are the opposite. Both were made to unsettle
      people, so their creators decided what the audience would see and how it would feel.
      Slender Man started as a made-up story told through edited photos, and Don't Hug Me
      I'm Scared used bright, friendly puppets to make the dark moments hit harder. The scary
      part depended on how well each one was executed.
    </p>

    <p>
      The accidental videos work differently. Tara only became creepy after the video lost
      its context, so the unsettling feeling came from the viewers and not from the creator.
      That also explains why accidental horror often feels creepy for understandable
      reasons, like missing context or something that looks almost human. In the end, the
      internet decides what counts as scary, whether the creator meant it or not.
    </p>
  </WindowFrame>

  <windowFrame title="guess">So which ones were unintentional?</windowFrame>
</template>

<style scoped>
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
  display: block;
  width: 40%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border: 2px solid var(--ink);
}

@media (min-width: 600px) {
  .video-row {
    display: block;
  }
  .video-thumb {
    float: left;
    width: 50%;
    margin: 0 1rem 0.5rem 0;
  }
  .video-row .source {
    clear: both;
  }
}
</style>