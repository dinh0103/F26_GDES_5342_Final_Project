import { createRouter, createWebHashHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Beginning from '../views/Beginning.vue'
import Videos from '../views/Videos.vue'
import Mysteries from '../views/Mysteries.vue'
import Legacy from '../views/Legacy.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'home', component: Home },
    { path: '/beginning', name: 'beginning', component: Beginning },
    { path: '/videos', name: 'videos', component: Videos },
    { path: '/mysteries', name: 'mysteries', component: Mysteries },
    { path: '/legacy', name: 'legacy', component: Legacy },
  ],
})

export default router