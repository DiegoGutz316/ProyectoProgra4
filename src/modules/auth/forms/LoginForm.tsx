import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@shared/components/ui/Button'
import { useLogin } from '../hooks/useLogin'
import type { LoginCredentials } from '../types/auth.types'

const loginSchema = z.object({
  email: z.string().email('Correo invalido'),
  password: z.string().min(6, 'Minimo 6 caracteres'),
})

export function LoginForm() {
  const { mutate: runLoginExample, data, isPending } = useLogin()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginCredentials>({
    defaultValues: {
      email: 'arquitectura@demo.dev',
      password: 'frontend-template',
    },
    resolver: zodResolver(loginSchema),
  })

  return (
    <form
      onSubmit={handleSubmit((values) => runLoginExample(values))}
      className="flex flex-col gap-4"
    >
      <div className="space-y-1">
        <h2 className="text-xl font-semibold text-foreground">Formulario tipado de autenticacion</h2>
        <p className="text-sm text-muted-foreground">
          Este modulo demuestra React Hook Form, Zod y React Query sin persistir sesion real.
        </p>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="email" className="text-sm font-medium">
          Correo
        </label>
        <input
          id="email"
          type="email"
          className="rounded-md border border-input bg-background px-3 py-2 text-sm"
          {...register('email')}
        />
        {errors.email && <span className="text-xs text-red-500">{errors.email.message}</span>}
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="password" className="text-sm font-medium">
          Contrasena
        </label>
        <input
          id="password"
          type="password"
          className="rounded-md border border-input bg-background px-3 py-2 text-sm"
          {...register('password')}
        />
        {errors.password && <span className="text-xs text-red-500">{errors.password.message}</span>}
      </div>

      <Button type="submit" disabled={isPending}>
        {isPending ? 'Ejecutando ejemplo...' : 'Ejecutar login de ejemplo'}
      </Button>

      {data && (
        <div className="rounded-md border border-border bg-muted/40 p-3 text-sm">
          <p className="font-medium text-foreground">{data.note}</p>
          <p className="mt-1 text-muted-foreground">
            Usuario de ejemplo: {data.session.user.fullName} ({data.session.accessLevel})
          </p>
        </div>
      )}
    </form>
  )
}
