import { createRouter, createWebHistory } from 'vue-router'
import WatcherTP from '../pages/WatcherTP.vue'
import DynamicStyleTP from '../pages/DynamicStyleTP.vue'
import StyleDynamicEvalTP from '../pages/StyleDynamicEvalTP.vue'
import FilmsTP from '../pages/FilmsTP.vue'
import FilmsDeleteTP from '../pages/FilmsDeleteTP.vue'

const routes = [
  { path: '/', name: 'Watcher', component: WatcherTP },
  { path: '/dynamic-style', name: 'DynamicStyle', component: DynamicStyleTP },
  { path: '/style-eval', name: 'StyleEval', component: StyleDynamicEvalTP },
  { path: '/films', name: 'Films', component: FilmsTP },
  { path: '/films-delete', name: 'FilmsDelete', component: FilmsDeleteTP }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router



