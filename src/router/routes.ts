import type { RouteRecordRaw } from 'vue-router'
import { NAV_SECTIONS } from '@/constants/navigation.constants'

export const ROUTE = {
  REPORT: { NAME: 'report', PATH: '/' },
} as const

const placeholderRoutes: RouteRecordRaw[] = NAV_SECTIONS.flatMap(({ links }) => links)
  .filter(({ name }) => name !== ROUTE.REPORT.NAME)
  .map(({ name, label }) => ({
    path: `/${name}`,
    name,
    component: () => import('@/pages/placeholder/index.vue'),
    meta: { title: label },
  }))

export const routes: RouteRecordRaw[] = [
  {
    path: ROUTE.REPORT.PATH,
    name: ROUTE.REPORT.NAME,
    component: () => import('@/pages/report/index.vue'),
    meta: { title: 'Sales Report' },
  },
  ...placeholderRoutes,
  { path: '/:pathMatch(.*)*', redirect: { name: ROUTE.REPORT.NAME } },
]
