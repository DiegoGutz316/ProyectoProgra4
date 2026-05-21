import { Outlet } from 'react-router-dom'
import { APP_NAME } from '@shared/constants/app.constants'

export default function AuthLayout() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md rounded-lg border border-border bg-card p-8 shadow-sm">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          {APP_NAME}
        </p>
        <Outlet />
      </div>
    </div>
  )
}

export { AuthLayout }
