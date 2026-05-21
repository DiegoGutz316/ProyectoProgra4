import { useMutation, type UseMutationResult } from '@tanstack/react-query'
import { loginExample } from '../services/auth.service'
import type { AuthExampleResponse, LoginCredentials } from '../types/auth.types'

export function useLogin(): UseMutationResult<AuthExampleResponse, Error, LoginCredentials> {
  return useMutation({
    mutationFn: async (credentials: LoginCredentials) => {
      try {
        return await loginExample(credentials)
      } catch {
        return {
          note: 'Ejemplo local completado: el servicio queda listo para conectarse a una API real.',
          session: {
            user: {
              id: 'template-user',
              email: credentials.email,
              fullName: 'Usuario de Arquitectura',
              role: 'viewer',
            },
            accessLevel: 'demo',
            expiresAt: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
          },
        }
      }
    },
  })
}
