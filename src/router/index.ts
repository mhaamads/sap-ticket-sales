import { createRouter, createWebHashHistory } from 'vue-router'
import { routes } from '@/router/routes'

// Hash URLs: GitHub Pages has no server fallback, so a refreshed deep link would 404.
export const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

router.afterEach((to) => {
  document.title = `${to.meta.title} | Ticket sales`
})
