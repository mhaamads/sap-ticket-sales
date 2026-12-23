import { createRouter, createWebHashHistory } from 'vue-router'
import { routes } from '@/router/routes'

// Hash URLs: GitHub Pages has no server fallback, so a refreshed deep link would 404.
export const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior: (_to, _from, savedPosition) => {
    const highlighted = document.querySelector('[data-highlighted-ticket]')
    if (highlighted) return { el: highlighted, top: 160 }
    return savedPosition ?? { top: 0 }
  },
})

router.afterEach((to) => {
  document.title = `${to.meta.title} | Ticket sales`
})
