import { NavLink, Outlet } from 'react-router-dom'
import { APP_NAME } from '@shared/constants/app.constants'
import { cn } from '@shared/utils/cn'

export default function MainLayout() {
  return (
    <div className="flex h-screen bg-background">
      <aside className="w-64 border-r border-border bg-card px-4 py-6">
        <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          {APP_NAME}
        </p>
        <p className="mt-2 text-xs text-muted-foreground">
          Plantilla modular para React, TypeScript y Vite.
        </p>
        <nav className="mt-6 flex flex-col gap-1">
          <NavLink
            to="/users"
            className={({ isActive }) =>
              cn('rounded-md px-3 py-2 text-sm transition hover:bg-secondary', isActive && 'bg-secondary')
            }
          >
            Usuarios
          </NavLink>
          <NavLink
            to="/reports"
            className={({ isActive }) =>
              cn('rounded-md px-3 py-2 text-sm transition hover:bg-secondary', isActive && 'bg-secondary')
            }
          >
            Reportes
          </NavLink>
        </nav>
      </aside>
      <main className="flex-1 overflow-auto p-6">
        <Outlet />
      </main>
    </div>
  )
}

export { MainLayout }
