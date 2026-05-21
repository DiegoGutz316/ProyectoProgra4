import { useQuery, type UseQueryResult } from '@tanstack/react-query'
import { getUsers } from '../services/users.service'
import type { PaginatedResponse } from '@shared/types/api.types'
import type { PaginationParams } from '@shared/types/pagination.types'
import type { User, UserFilters } from '../types/user.types'

const USER_QUERY_KEYS = {
  all: ['users'] as const,
  list: (params: PaginationParams & UserFilters) => ['users', 'list', params] as const,
}

export function useUsers(
  params: PaginationParams & UserFilters,
): UseQueryResult<PaginatedResponse<User>, Error> {
  return useQuery({
    queryKey: USER_QUERY_KEYS.list(params),
    queryFn: () => getUsers(params),
  })
}
