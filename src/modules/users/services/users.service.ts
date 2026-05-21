import { httpClient } from '@shared/services/http.service'
import { API_ENDPOINTS } from '@shared/constants/api.constants'
import type { ApiResponse, PaginatedResponse } from '@shared/types/api.types'
import type { PaginationParams } from '@shared/types/pagination.types'
import type { CreateUserDto, UpdateUserDto, User, UserFilters } from '../types/user.types'

export async function getUsers(
  params: PaginationParams & UserFilters,
): Promise<PaginatedResponse<User>> {
  const { data } = await httpClient.get<PaginatedResponse<User>>(API_ENDPOINTS.users.list, { params })
  return data
}

export async function getUserById(id: string): Promise<User> {
  const { data } = await httpClient.get<ApiResponse<User>>(API_ENDPOINTS.users.detail(id))
  return data.data
}

export async function createUser(payload: CreateUserDto): Promise<User> {
  const { data } = await httpClient.post<ApiResponse<User>>(API_ENDPOINTS.users.create, payload)
  return data.data
}

export async function updateUser(id: string, payload: UpdateUserDto): Promise<User> {
  const { data } = await httpClient.patch<ApiResponse<User>>(API_ENDPOINTS.users.update(id), payload)
  return data.data
}

export async function deleteUser(id: string): Promise<void> {
  await httpClient.delete(API_ENDPOINTS.users.delete(id))
}
