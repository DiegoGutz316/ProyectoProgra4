import { createBrowserRouter, Navigate } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import { MainLayout } from '@shared/layouts/MainLayout'
import { AuthLayout } from '@shared/layouts/AuthLayout'

const LoginPage = lazy(() => import('@modules/auth/pages/LoginPage'))
const UsersPage = lazy(() => import('@modules/users/pages/UsersPage'))
const ReportsPage = lazy(() => import('@modules/reports/pages/ReportsPage'))

export const router = createBrowserRouter([
  {
    path: '/auth',
    element: <AuthLayout />,
    children: [
      { path: 'login', element: <Suspense fallback={null}><LoginPage /></Suspense> },
    ],
  },
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Navigate to="/users" replace /> },
      { path: 'users', element: <Suspense fallback={null}><UsersPage /></Suspense> },
      { path: 'reports', element: <Suspense fallback={null}><ReportsPage /></Suspense> },
    ],
  },
])
