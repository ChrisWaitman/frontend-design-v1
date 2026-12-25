import { Navigate, Route, Routes } from 'react-router-dom'
import AppShell from './components/AppShell'
import DetailPage from './pages/DetailPage'
import DeliveryAddressDetailPage from './pages/DeliveryAddressDetailPage'
import DeliveryAddressDirectoryPage from './pages/DeliveryAddressDirectoryPage'
import DirectoryPage from './pages/DirectoryPage'

function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<Navigate replace to="/customers" />} />
        <Route path="customers" element={<DirectoryPage kind="customers" />} />
        <Route
          path="customers/:id"
          element={<DetailPage kind="customers" />}
        />
        <Route path="vendors" element={<DirectoryPage kind="vendors" />} />
        <Route path="vendors/:id" element={<DetailPage kind="vendors" />} />
        <Route
          path="delivery-addresses"
          element={<DeliveryAddressDirectoryPage />}
        />
        <Route
          path="delivery-addresses/:id"
          element={<DeliveryAddressDetailPage />}
        />
        <Route path="*" element={<Navigate replace to="/customers" />} />
      </Route>
    </Routes>
  )
}

export default App
