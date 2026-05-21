import { env } from '@app/config/env.config'

export const API_BASE_URL = env.apiBaseUrl

export const API_ENDPOINTS = {
  auth: {
    login: '/auth/example-login',
    logout: '/auth/example-logout',
    me: '/auth/example-session',
  },
  users: {
    list: '/users',
    detail: (id: string) => `/users/${id}`,
    create: '/users',
    update: (id: string) => `/users/${id}`,
    delete: (id: string) => `/users/${id}`,
  },
  reports: {
    sales: '/reports/sales',
    summary: '/reports/summary',
  },
} as const
