import { LoginForm } from '../forms/LoginForm'

export default function LoginPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold text-foreground">Modulo Auth</h1>
        <p className="text-sm text-muted-foreground">
          Ejemplo de formulario, tipos, hook y servicio desacoplados del dominio real.
        </p>
      </div>
      <LoginForm />
    </div>
  )
}
