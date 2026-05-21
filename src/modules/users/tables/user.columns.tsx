import type { ColumnDef } from '@tanstack/react-table'
import { formatDate } from '@shared/utils/format.utils'
import type { User } from '../types/user.types'

export const userColumns: ColumnDef<User>[] = [
  {
    accessorKey: 'fullName',
    header: 'Nombre',
  },
  {
    accessorKey: 'email',
    header: 'Correo',
  },
  {
    accessorKey: 'role',
    header: 'Rol',
    cell: ({ getValue }) => <span className="capitalize">{getValue<string>()}</span>,
  },
  {
    accessorKey: 'isActive',
    header: 'Estado',
    cell: ({ getValue }) => (
      <span className={getValue<boolean>() ? 'text-green-600' : 'text-red-500'}>
        {getValue<boolean>() ? 'Activo' : 'Inactivo'}
      </span>
    ),
  },
  {
    accessorKey: 'createdAt',
    header: 'Creado',
    cell: ({ getValue }) => formatDate(getValue<string>()),
  },
]
