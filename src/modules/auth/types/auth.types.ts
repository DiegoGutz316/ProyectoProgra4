export interface LoginCredentials {
  email: string
  password: string
}

export interface AuthUser {
  id: string
  email: string
  fullName: string
  role: 'admin' | 'editor' | 'viewer'
}

export interface AuthSessionPreview {
  user: AuthUser
  accessLevel: 'demo' | 'read-only'
  expiresAt: string
}

export interface AuthExampleResponse {
  session: AuthSessionPreview
  note: string
}

export interface AuthState {
  user: AuthUser | null
  session: AuthSessionPreview | null
  isExampleMode: boolean
}
