<script setup>
import WindowFrame from '@/components/WindowFrame.vue'

import backrooms from "@/assets/images/backrooms.png";
import oldestview from "@/assets/images/oldest_view.jpg"
</script>

<template>
  <WindowFrame title="modern_horror">
    <h3>Modern Horror</h3>

    <p>
      Early YouTube was only the start. Internet horror kept going after the blurry webcam
      uploads, and a lot of the newer stuff still borrows from them: grainy footage, no
      explanation, and an audience that tries to figure it out together. Videos from Kane Pixels is a strong example
      because he utilizes these same exact feelings to create his series.
    </p>
  </WindowFrame>

  <WindowFrame title="the_backrooms">
    <img :src="backrooms"
         alt="yellow backrooms"
         class="video-thumb"
    />

    <h3>The Backrooms</h3>

    <p>
      The Backrooms started in May 2019, when an anonymous user on 4chan's paranormal board
      asked people to post photos that just feel off. One reply was a photo of an empty
      office with yellow walls, fluorescent lights, and worn carpet. People began writing
      stories about it, describing it as a place you could slip into by accident.
    </p>

    <p>
      It looks like an old 1990s VHS tape of a filmmaker who gets stuck in the Backrooms and is chased by a
      monster. He made it in about a month using Blender and After Effects, and it got tens
      of millions of views. He later turned it into a series, and a feature film directed
      by him came out in 2026.
    </p>

    <p class="source">
      Sources:
      <a href="https://en.wikipedia.org/wiki/The_Backrooms" target="_blank" rel="noopener">Wikipedia</a>,
      <a href="https://www.vice.com/en/article/is-the-backrooms-real" target="_blank" rel="noopener">Vice</a>,
      <a href="https://usa.inquirer.net/109302/what-are-the-backrooms" target="_blank" rel="noopener">Inquirer</a>
    </p>
  </WindowFrame>

  <WindowFrame title="the_oldest_view">
    <img :src="oldestview"
         alt="Mall from Oldest View"
         class="video-thumb"
    />

    <h3>The Oldest View</h3>

    <p>
      In 2023, Kane started a second series called The Oldest View. It follows a YouTuber
      named Wyatt, who finds a hole in a forest with a staircase that seems to go on forever.
      At the bottom is an underground copy of the Valley View Mall, a real shopping mall in
      Dallas, Texas that was torn down around the time the series began. The story is told like
      a vlog, so it feels like something an ordinary person would have posted.
    </p>

    <p>
      Most of the creepiness comes from the empty space itself, not from jump scares. A
      mall with no people in it feels wrong in a way that's hard to explain.
    </p>

    <p class="source">
      Sources:
      <a href="https://www.slashfilm.com/2198998/best-analog-horror-series-ranked/" target="_blank" rel="noopener">SlashFilm</a>,
      <a href="https://metafilter.com/205458/Exploration-of-an-abandoned-Texas-Mall" target="_blank" rel="noopener">MetaFilter</a>
    </p>
  </WindowFrame>

  <WindowFrame title="why_it_feels_familiar">
    <h3>Why It Feels Familiar</h3>

    <p>
      Kane has said the Backrooms draws on his hazy memories of the late 1990s and early
      2000s, before the internet was mainstream. That's a big part of why it works. An empty
      office or hallway looks like a place we've all been, and the fuzzy tape look feels
      like something found in a drawer.
    </p>

    <p>
      It's the same kind of creepy as early YouTube: something ordinary that feels slightly
      wrong, with nobody around to explain it.
    </p>

  </WindowFrame>
</template>

<style scoped>
.source {
  font-size: 0.85rem;
  margin-top: 1rem;
  padding-top: 0.5rem;
  border-top: 2px dashed var(--ink);
}

@media (min-width: 600px) {
  .video-row {
    display: block;
  }
  .video-thumb {
    float: left;
    width: 100%;
    max-width: 400px;
    margin: 0 1rem 0.5rem 0;
  }
  .video-row .source {
    clear: both;
  }
}
</style>