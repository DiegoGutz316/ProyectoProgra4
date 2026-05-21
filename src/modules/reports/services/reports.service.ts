import { httpClient } from '@shared/services/http.service'
import { API_ENDPOINTS } from '@shared/constants/api.constants'
import type { ApiResponse } from '@shared/types/api.types'
import type { ReportFilters, SalesReport, SalesSummary } from '../types/report.types'

export async function getSalesReports(filters: ReportFilters): Promise<SalesReport[]> {
  const { data } = await httpClient.get<ApiResponse<SalesReport[]>>(
    API_ENDPOINTS.reports.sales,
    { params: filters },
  )
  return data.data
}

export async function getSalesSummary(): Promise<SalesSummary> {
  const { data } = await httpClient.get<ApiResponse<SalesSummary>>(
    API_ENDPOINTS.reports.summary,
  )
  return data.data
}
