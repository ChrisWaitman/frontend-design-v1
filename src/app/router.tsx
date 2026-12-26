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

const CustomerSalesInvoiceDirectoryPage = lazy(async () => {
  const { DirectoryPage } = await import('../features/invoicing')
  return { default: () => <DirectoryPage kind="customer-sales" /> }
})

const VendorInvoiceDirectoryPage = lazy(async () => {
  const { DirectoryPage } = await import('../features/invoicing')
  return { default: () => <DirectoryPage kind="vendor" /> }
})

const InvoiceDetailPage = lazy(async () => {
  const { DetailPage } = await import('../features/invoicing')
  return { default: DetailPage }
})

const UserAccountPage = lazy(async () => {
  const { AccountPage } = await import('../features/profile')
  return { default: AccountPage }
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
      {
        path: 'invoicing/customer-sales-invoices',
        element: <CustomerSalesInvoiceDirectoryPage />,
      },
      {
        path: 'invoicing/customer-sales-invoices/:id',
        element: <InvoiceDetailPage kind="customer-sales" />,
      },
      {
        path: 'invoicing/vendor-invoices',
        element: <VendorInvoiceDirectoryPage />,
      },
      {
        path: 'invoicing/vendor-invoices/:id',
        element: <InvoiceDetailPage kind="vendor" />,
      },
      { path: 'account', element: <UserAccountPage /> },
      { path: '*', element: <Navigate replace to="/customers" /> },
    ],
  },
])
