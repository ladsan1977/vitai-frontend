import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import HomePage from '@/pages/HomePage.vue'
import ComponentShowcase from '@/pages/ComponentShowcase.vue'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: HomePage,
  },
  {
    path: '/showcase',
    name: 'showcase',
    component: ComponentShowcase,
  },
  {
    path: '/components',
    redirect: '/showcase', // Alias that redirects to /showcase
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
