import { DataTable } from '@shared/components/DataTable'
import type { User } from '../types/user.types'
import { userColumns } from '../tables/user.columns'

interface UserTableProps {
  data: User[]
}

export function UserTable({ data }: UserTableProps) {
  return <DataTable columns={userColumns} data={data} />
}
