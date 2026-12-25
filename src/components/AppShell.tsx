import { Box, Typography } from '@mui/material'
import { Building2, MapPin, Truck, Warehouse } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'

interface NavigationItem {
  label: string
  to: string
  icon: LucideIcon
}

const navigation: NavigationItem[] = [
  { label: 'Customers', to: '/customers', icon: Building2 },
  { label: 'Vendors', to: '/vendors', icon: Truck },
  { label: 'Delivery addresses', to: '/delivery-addresses', icon: MapPin },
]

function AppShell() {
  const location = useLocation()
  const pageName = location.pathname.startsWith('/delivery-addresses')
    ? 'Delivery addresses'
    : location.pathname.startsWith('/vendors')
      ? 'Vendors'
      : 'Customers'

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <NavLink className="brand" to="/customers" aria-label="Harbor Supply home">
          <span className="brand-mark">
            <Warehouse aria-hidden="true" size={21} strokeWidth={1.8} />
          </span>
          <span className="brand-copy">
            <span className="brand-name">Harbor Supply</span>
            <span className="brand-caption">Wholesale operations</span>
          </span>
        </NavLink>

        <div className="navigation-label">Workspace</div>
        <nav className="primary-navigation" aria-label="Master data">
          {navigation.map(({ label, to, icon: Icon }) => (
            <NavLink
              className={({ isActive }) =>
                `navigation-link${isActive ? ' is-active' : ''}`
              }
              key={to}
              to={to}
            >
              <Icon aria-hidden="true" size={18} strokeWidth={1.8} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="workspace-avatar" aria-hidden="true">HS</div>
          <div className="workspace-details">
            <strong>Harbor Supply</strong>
            <span>Operations workspace</span>
          </div>
        </div>
      </aside>

      <div className="workspace">
        <header className="topbar">
          <div className="breadcrumbs" aria-label="Breadcrumb">
            <span>Master data</span>
            <span className="breadcrumb-divider" aria-hidden="true">/</span>
            <strong>{pageName}</strong>
          </div>
          <div className="workspace-note">
            <span className="online-indicator" aria-hidden="true" />
            Example workspace
          </div>
        </header>

        <Box component="main" className="page-content">
          <Outlet />
        </Box>
        <Typography component="footer" className="page-footer">
          Harbor Supply <span aria-hidden="true">/</span> Business master data
        </Typography>
      </div>
    </div>
  )
}

export default AppShell
