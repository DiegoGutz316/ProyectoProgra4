import { PageHeader } from '@shared/components/PageHeader'
import { useSalesReports, useSalesSummary } from '../hooks/useReports'
import { SalesReportCard } from '../components/SalesReportCard'

export default function ReportsPage() {
  const { data: reports, isLoading } = useSalesReports({ period: 'monthly' })
  const { data: summary } = useSalesSummary()

  return (
    <div>
      <PageHeader
        title="Modulo Reports"
        description="Ejemplo de consultas con React Query y tarjetas reutilizables."
      />
      {summary && (
        <div className="mb-6 rounded-lg border border-border bg-muted/30 p-4 text-sm">
          <span className="font-medium">Mes actual:</span> {summary.currentMonth} ventas —{' '}
          <span className={summary.growthPercent >= 0 ? 'text-green-600' : 'text-red-500'}>
            {summary.growthPercent >= 0 ? '+' : ''}{summary.growthPercent}%
          </span> vs mes anterior
        </div>
      )}
      {isLoading ? (
        <p className="text-sm text-muted-foreground">Cargando reportes...</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {(reports ?? []).map((report) => (
            <SalesReportCard key={report.id} report={report} />
          ))}
        </div>
      )}
    </div>
  )
}
