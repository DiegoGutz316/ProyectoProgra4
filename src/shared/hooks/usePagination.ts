import { useState } from 'react'
import type { PaginationState } from '@shared/types/pagination.types'

const DEFAULT_PAGE = 1
const DEFAULT_PAGE_SIZE = 10

export function usePagination(): PaginationState {
  const [page, setPage] = useState<number>(DEFAULT_PAGE)
  const [pageSize, setPageSize] = useState<number>(DEFAULT_PAGE_SIZE)

  function reset() {
    setPage(DEFAULT_PAGE)
    setPageSize(DEFAULT_PAGE_SIZE)
  }

  return { page, pageSize, setPage, setPageSize, reset }
}
