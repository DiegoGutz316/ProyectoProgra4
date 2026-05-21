import { create } from 'zustand'
import type { User, UserFilters } from '../types/user.types'

export interface UsersStoreState {
  selectedUser: User | null
  filters: UserFilters
  setSelectedUser: (user: User | null) => void
  setFilters: (filters: Partial<UserFilters>) => void
  clearFilters: () => void
}

const initialUserFilters: UserFilters = {
  search: '',
}

const initialUsersStoreState: Pick<UsersStoreState, 'selectedUser' | 'filters'> = {
  selectedUser: null,
  filters: initialUserFilters,
}

export const useUsersStore = create<UsersStoreState>((set) => ({
  ...initialUsersStoreState,
  setSelectedUser: (user) => set({ selectedUser: user }),
  setFilters: (filters) => set((state) => ({ filters: { ...state.filters, ...filters } })),
  clearFilters: () => set({ filters: initialUserFilters }),
}))
