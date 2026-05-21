import axios from 'axios'
import { API_BASE_URL } from '@shared/constants/api.constants'
import { APP_NAME } from '@shared/constants/app.constants'

export const httpClient = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
})

httpClient.interceptors.request.use((config) => {
  if (config.headers) {
    config.headers['X-App-Template'] = APP_NAME
  }
  return config
})
