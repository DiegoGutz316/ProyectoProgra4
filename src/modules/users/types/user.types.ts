export interface User {
  id: string
  fullName: string
  email: string
  phone: string
  role: 'admin' | 'customer'
  isActive: boolean
  createdAt: string
}

export interface CreateUserDto {
  fullName: string
  email: string
  phone: string
  password: string
  role: User['role']
}

export interface UpdateUserDto extends Partial<Omit<CreateUserDto, 'password'>> {}

export interface UserFilters {
  search?: string
  role?: User['role']
  isActive?: boolean
}
