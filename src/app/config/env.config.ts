export const env = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? 'https://api.example.com',
  appName: import.meta.env.VITE_APP_NAME ?? 'Frontend Architecture Template',
  appEnv:
    (import.meta.env.VITE_APP_ENV as 'development' | 'staging' | 'production' | undefined) ??
    'development',
} as const

export type Env = typeof env
