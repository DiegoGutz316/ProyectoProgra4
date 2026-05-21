import { httpClient } from '@shared/services/http.service'
import { API_ENDPOINTS } from '@shared/constants/api.constants'
import type { ApiResponse } from '@shared/types/api.types'
import type { AuthExampleResponse, AuthSessionPreview, AuthUser, LoginCredentials } from '../types/auth.types'

export async function loginExample(credentials: LoginCredentials): Promise<AuthExampleResponse> {
  const { data } = await httpClient.post<ApiResponse<AuthExampleResponse>>(
    API_ENDPOINTS.auth.login,
    credentials,
  )
  return data.data
}

export async function logoutExample(): Promise<void> {
  await httpClient.post(API_ENDPOINTS.auth.logout)
}

export async function getSessionExample(): Promise<AuthSessionPreview> {
  const { data } = await httpClient.get<ApiResponse<AuthSessionPreview>>(API_ENDPOINTS.auth.me)
  return data.data
}

export const authTemplateUser: AuthUser = {
  id: 'template-user',
  email: 'arquitectura@demo.dev',
  fullName: 'Usuario de Arquitectura',
  role: 'viewer',
}
