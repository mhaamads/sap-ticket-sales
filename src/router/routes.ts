import type { RouteRecordRaw } from 'vue-router'

export const ROUTE = {
  REPORT: { NAME: 'report', PATH: '/' },
} as const

export const routes: RouteRecordRaw[] = [
  {
    path: ROUTE.REPORT.PATH,
    name: ROUTE.REPORT.NAME,
    component: () => import('@/pages/report/index.vue'),
    meta: { title: 'Sales report' },
  },
  { path: '/:pathMatch(.*)*', redirect: { name: ROUTE.REPORT.NAME } },
]
