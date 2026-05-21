export interface SalesReport {
  id: string
  period: string
  totalSales: number
  totalOrders: number
  averageOrderValue: number
  topProduct: string
}

export interface SalesSummary {
  currentMonth: number
  previousMonth: number
  growthPercent: number
  totalOrders: number
}

export interface ReportFilters {
  startDate?: string
  endDate?: string
  period?: 'daily' | 'weekly' | 'monthly'
}
