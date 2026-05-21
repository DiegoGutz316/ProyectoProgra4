import { env } from '@app/config/env.config'

export const APP_NAME = env.appName

export const PAGINATION_DEFAULTS = {
  page: 1,
  pageSize: 10,
  pageSizeOptions: [10, 25, 50, 100],
} as const

export const DATE_FORMATS = {
  display: 'dd/MM/yyyy',
  displayWithTime: 'dd/MM/yyyy HH:mm',
  api: 'yyyy-MM-dd',
} as const

export const CURRENCY = {
  code: 'CRC',
  symbol: 'CRC',
  locale: 'es-CR',
} as const
