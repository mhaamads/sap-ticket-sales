import type { RouteRecordRaw } from 'vue-router'

export const ROUTE = {
  REPORT: { NAME: 'report', PATH: '/' },
  TICKET_CREATE: { NAME: 'ticket-create', PATH: '/tickets/create' },
  TICKET_EDIT: { NAME: 'ticket-edit', PATH: '/tickets/:id/edit' },
} as const

export const routes: RouteRecordRaw[] = [
  {
    path: ROUTE.REPORT.PATH,
    name: ROUTE.REPORT.NAME,
    component: () => import('@/pages/report/index.vue'),
    meta: { title: 'Sales report' },
  },
  {
    path: ROUTE.TICKET_CREATE.PATH,
    name: ROUTE.TICKET_CREATE.NAME,
    component: () => import('@/pages/tickets/create.vue'),
    meta: { title: 'Add ticket' },
  },
  {
    path: ROUTE.TICKET_EDIT.PATH,
    name: ROUTE.TICKET_EDIT.NAME,
    component: () => import('@/pages/tickets/create.vue'),
    props: true,
    meta: { title: 'Edit ticket' },
  },
  { path: '/:pathMatch(.*)*', redirect: { name: ROUTE.REPORT.NAME } },
]
