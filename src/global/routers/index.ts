import { lazy } from 'react'
import type { Route } from '@/global/type'

export const routes: Route[] = [
  {
    key: 'home',
    path: '/',
    component: lazy(() => import('@/features/home/views')),
    public: false
  },
  {
    key: 'login',
    path: '/auth/login',
    component: lazy(() => import('@/features/auth/views/login')),
    public: true
  }
]

export const privateRoutes: Route[] = routes.filter((route) => !route.public)
export const publicRoutes: Route[] = routes.filter((route) => route.public)
