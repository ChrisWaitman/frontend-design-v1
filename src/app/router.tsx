import { lazy } from 'react'
import { createBrowserRouter, Navigate } from 'react-router-dom'
import { AppShell } from '../components/layout/AppShell'
import { RouteErrorFallback } from '../components/layout/RouteFallbacks'

const CustomerDirectoryPage = lazy(async () => {
  const { DirectoryPage } = await import('../features/masterdata/accounts')
  return { default: () => <DirectoryPage kind="customers" /> }
})

const VendorDirectoryPage = lazy(async () => {
  const { DirectoryPage } = await import('../features/masterdata/accounts')
  return { default: () => <DirectoryPage kind="vendors" /> }
})

const AccountDetailPage = lazy(async () => {
  const { DetailPage } = await import('../features/masterdata/accounts')
  return { default: DetailPage }
})

const DeliveryAddressDirectoryPage = lazy(async () => {
  const { DirectoryPage } =
    await import('../features/masterdata/delivery-addresses')
  return { default: DirectoryPage }
})

const DeliveryAddressDetailPage = lazy(async () => {
  const { DetailPage } =
    await import('../features/masterdata/delivery-addresses')
  return { default: DetailPage }
})

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    errorElement: <RouteErrorFallback />,
    children: [
      { index: true, element: <Navigate replace to="/customers" /> },
      { path: 'customers', element: <CustomerDirectoryPage /> },
      {
        path: 'customers/:id',
        element: <AccountDetailPage kind="customers" />,
      },
      { path: 'vendors', element: <VendorDirectoryPage /> },
      { path: 'vendors/:id', element: <AccountDetailPage kind="vendors" /> },
      {
        path: 'delivery-addresses',
        element: <DeliveryAddressDirectoryPage />,
      },
      {
        path: 'delivery-addresses/:id',
        element: <DeliveryAddressDetailPage />,
      },
      { path: '*', element: <Navigate replace to="/customers" /> },
    ],
  },
])
