import { PageHeader } from '@shared/components/PageHeader'
import { usePagination } from '@shared/hooks/usePagination'
import { useUsers } from '../hooks/useUsers'
import { UserTable } from '../components/UserTable'
import { Button } from '@shared/components/ui/Button'

export default function UsersPage() {
  const { page, pageSize } = usePagination()
  const { data, isLoading } = useUsers({ page, pageSize })

  return (
    <div>
      <PageHeader
        title="Modulo Users"
        description="Ejemplo de pagina con hook, servicio, store y tabla tipada para TanStack Table."
        actions={<Button variant="secondary">Accion de ejemplo</Button>}
      />
      {isLoading ? (
        <p className="text-sm text-muted-foreground">Cargando...</p>
      ) : (
        <UserTable data={data?.data ?? []} />
      )}
    </div>
  )
}
