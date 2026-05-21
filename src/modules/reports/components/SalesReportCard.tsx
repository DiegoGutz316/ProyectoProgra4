import { formatCurrency } from '@shared/utils/format.utils'
import type { SalesReport } from '../types/report.types'

interface SalesReportCardProps {
  report: SalesReport
}

export function SalesReportCard({ report }: SalesReportCardProps) {
  return (
    <div className="rounded-lg border border-border bg-card p-4 shadow-sm">
      <p className="text-sm text-muted-foreground">{report.period}</p>
      <p className="mt-1 text-2xl font-semibold">{formatCurrency(report.totalSales)}</p>
      <div className="mt-3 flex gap-4 text-sm text-muted-foreground">
        <span>{report.totalOrders} órdenes</span>
        <span>Promedio: {formatCurrency(report.averageOrderValue)}</span>
      </div>
      <p className="mt-2 text-xs">Producto top: {report.topProduct}</p>
    </div>
  )
}
