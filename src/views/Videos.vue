<script setup>
import WindowFrame from '@/components/WindowFrame.vue'
import slenderman1 from "@/assets/slenderman1.png";
import ImageBox from "@/components/ImageBox.vue";
</script>

<template>

  <WindowFrame title="accidental_horror.txt">
    <h3>Accidental Horror</h3>

    <p>
      Not every creepy video was made to scare anyone. Some were made as jokes, art
      projects, or just something to share, and the creepy part came later from the way
      viewers saw them. Poor video quality, missing context, and one strange detail can be
      enough to change how a whole video feels.
    </p>

  </WindowFrame>

  <WindowFrame title="case_study1.txt">
    <h3 id="i-feel-fantastic">Case Study: I Feel Fantastic</h3>

    <p>
      "I Feel Fantastic" is a short video of an animatronic mannequin named Tara the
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

    <p>
      The most popular theory was that the creator was a murderer who dressed Tara in his
      victims' clothes. A researcher named Yitzi Litt tracked down the original DVD and
      Bergeron's old websites, and he says the rumor is completely false and traced it back
      to a single forum thread. The real story is a music video that lost its context,
      which is exactly how an ordinary video can become internet horror.
    </p>

    <p class="source">
      Source:
      <a
          href="https://yitzilitt.medium.com/the-story-behind-i-feel-fantastic-tara-the-singing-android-and-john-bergeron-fc83de9e8f36"
          target="_blank"
          rel="noopener"
      >Yitzi Litt, "The story behind I Feel Fantastic, Tara The Singing Android, and John
        Bergeron" (Medium, 2020)</a>
    </p>

  </WindowFrame>

  <WindowFrame title="intentionality.txt">
    <h3>Intentional Horror</h3>

    <p>
      Other videos were made on purpose to scare or unsettle people. Some told horror
      stories in a style that looked like real footage, and others used bright, friendly
      visuals to make something dark feel even stranger. The difference from accidental
      horror is that the creators planned the scary part, even if viewers did not always
      realize it was fiction.
    </p>

  </WindowFrame>

  <WindowFrame title="popular_creepypasta.txt">

    <h3 id="slender-man">Slender Man / Marble Hornets</h3>

    <p>
      Slender Man began in June 2009 on the Something Awful forums, a comedy site. A user
      named Eric Knudsen, posting as Victor Surge, entered a Photoshop contest where people
      were asked to create paranormal images. He posted two edited photos with a tall, thin,
      faceless figure in the background, along with invented quotes from unknown
      photographers that made the images look like old evidence.
    </p>

    <p>
      The character spread fast. Other forum users added their own photos and stories, and
      the legend soon reached other sites like 4chan. On June 20, 2009, only ten days after
      the original post, a YouTube series called Marble Hornets began. It was made by film
      students Troy Wagner and Joseph DeLage and follows a man named Jay as he watches the
      footage from his friend Alex's unfinished student film and slowly realizes something
      is following them. The series ran until 2014 and helped turn Slender Man from a single
      image into a full story.
    </p>

    <p>
      Forum users also invented fake history, like a supposed old German legend, to make him
      seem much older than he was. Knudsen himself has said that most of those claims about
      older folklore are fiction.
    </p>

    <ImageBox
        :image="slenderman1"
        alt="slenderman"
        caption="ooo spooky in the trees.. he is john slender man collect his pages"
    />

    <p class="source">
      Sources:
      <a href="https://en.wikipedia.org/wiki/Slender_Man" target="_blank" rel="noopener">Wikipedia</a>,
      <a href="https://www.snopes.com/slenderman/" target="_blank" rel="noopener">Snopes</a>
    </p>
  </WindowFrame>

  <WindowFrame title="unsettling.txt">

    <h3 id="dhmis">Don't Hug Me I'm Scared</h3>

    <p>
      DHMIS is a British puppet web series created by Becky Sloan and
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
      Source:
      <a href="https://en.wikipedia.org/wiki/Don%27t_Hug_Me_I%27m_Scared" target="_blank" rel="noopener">Wikipedia</a>
    </p>
  </WindowFrame>

</template>

<style scoped>
.source {
  font-size: 0.85rem;
  margin-top: 1rem;
  padding-top: 0.5rem;
}
</style>