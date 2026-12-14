<script setup>
import WindowFrame from '@/components/WindowFrame.vue'
import ImageBox from '@/components/ImageBox.vue'
import SpoilerBox from '@/components/SpoilerBox.vue'

import uncanny from '@/assets/images/uncanny.jpg'
import scary1 from '@/assets/images/scary1.jpg'
</script>

<template>

  <WindowFrame title="the_beginning">
    <h3>The Early YouTube Era</h3>
    <p>
      YouTube started in 2005, created by three former PayPal employees. The first video
      uploaded to the site was "Me at the zoo," a clip under 20 seconds long of co-founder
      Jawed Karim standing in front of the elephants at the San Diego Zoo. It's an ordinary
      video, but it set the tone for what the site would become: regular people sharing
      whatever they felt like.
    </p>
    <p>
      The site grew quickly. In September 2005, a Nike ad became the first video to reach a
      million views, and in October 2006, Google bought YouTube for $1.65 billion. That
      happened only about a year and a half after the first upload.
    </p>
    <p>
      Even as the site got bigger, much of what people uploaded in those early years came
      from ordinary users with webcams and cheap cameras. Not many people were trying to
      become famous yet, which is a big part of why the strange videos from this time feel
      so different from what we see today.
    </p>
    <p>
      The internet itself felt different too. Videos were blurry, short, and rarely edited,
      and you usually found them through a link from a friend or a forum instead of a
      recommendation feed. Because there was so little context, a strange video could sit
      there with no explanation, and people had to decide for themselves what it meant.
    </p>
  </WindowFrame>

  <WindowFrame title="why_does_it_feel_creepy">
    <h3>Why Does It Feel Creepy?</h3>
    <p>
      A big part of the answer is the uncanny valley, an idea from Japanese roboticist
      Masahiro Mori in 1970. It says that the more something looks like a human, the more
      we like it, until it gets very close but not quite right. At that point, the small
      differences start to feel wrong instead of charming.
    </p>

    <div class="image-row">
      <div class="row-item">
        <ImageBox
            :image="uncanny"
            alt="Chart of the uncanny valley"
            caption="Uncanny Valley Chart"
        />
      </div>

      <div class="row-item">
        <SpoilerBox label="Example">
          <img :src="scary1" alt="uncanny doll" class="spoiler-img" />
        </SpoilerBox>
      </div>
    </div>

    <p>
      That is why dolls, puppets, toys, and mechanical movements can be so unsettling.
      They have faces and bodies that look alive, but the stiff motion, the blank stare,
      or a voice that sounds slightly distorted tells us something is off. Low-quality
      video makes it even stronger, because the blur and static hide details and leave
      our imagination to fill in the rest.
    </p>
    <p>
      This is also how ordinary things become frightening. Nothing in these videos has to
      be scary on its own. A cheerful voice, a smiling toy, or a normal home video can
      feel creepy once something about it doesn't match what we expect.
    </p>
  </WindowFrame>

</template>

<style scoped>
.image-row {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.row-item :deep(.spoiler-body) {
  padding: 0;
}

.spoiler-img {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
}

@media (min-width: 700px) {
  .image-row {
    flex-direction: row;
    align-items: flex-start;
  }
  .row-item {
    width: 50%;
  }
}
</style>