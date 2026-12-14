import { createRouter, createWebHashHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Beginning from '../views/Beginning.vue'
import VideoEntries from '../views/VideoEntries.vue'
import GameEntries from '../views/GameEntries.vue'
import ModernHorror from '../views/ModernHorror.vue'
import Legacy from '../views/Legacy.vue'
import Memories from '../views/Memories.vue'
import Sources from '../views/Sources.vue'
import HonorableMentions from "@/views/HonorableMentions.vue";

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/',
      name: 'home',
      component: Home },

    { path: '/beginning',
      name: 'beginning',
      component: Beginning },

    { path: '/video-entries',
      name: 'video-entries',
      component: VideoEntries },

    { path: '/game-entries',
      name: 'game-entries',
      component: GameEntries },

    { path: '/legacy',
      name: 'legacy',
      component: Legacy },

    { path: '/honorable-mentions',
      name: 'honorable-mentions',
      component: HonorableMentions},

    { path: '/modern-horror',
      name: 'modern-horror',
      component: ModernHorror },

    { path: '/memories',
      name: 'memories',
      component: Memories },

    { path: '/sources',
      name: 'sources',
      component: Sources },
  ],
  scrollBehavior(to) {
    if (to.hash) {
      return { el: to.hash, top: 16 }
    }
    return { top: 0 }
  },
})

export default router