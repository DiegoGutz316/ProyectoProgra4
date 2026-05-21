import { useQuery, type UseQueryResult } from '@tanstack/react-query'
import { getSalesReports, getSalesSummary } from '../services/reports.service'
import type { ReportFilters, SalesReport, SalesSummary } from '../types/report.types'

const REPORT_QUERY_KEYS = {
  all: ['reports'] as const,
  sales: (filters: ReportFilters) => ['reports', 'sales', filters] as const,
  summary: () => ['reports', 'summary'] as const,
}

export function useSalesReports(filters: ReportFilters): UseQueryResult<SalesReport[], Error> {
  return useQuery({
    queryKey: REPORT_QUERY_KEYS.sales(filters),
    queryFn: () => getSalesReports(filters),
  })
}

export function useSalesSummary(): UseQueryResult<SalesSummary, Error> {
  return useQuery({
    queryKey: REPORT_QUERY_KEYS.summary(),
    queryFn: getSalesSummary,
  })
}
