import { Box } from '@mui/material'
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

export function AppShell() {
  const location = useLocation()
  const pageName = location.pathname.startsWith('/delivery-addresses')
    ? 'Delivery addresses'
    : location.pathname.startsWith('/vendors')
      ? 'Vendors'
      : 'Customers'

  return (
    <Box
      sx={(theme) => ({
        display: 'grid',
        gridTemplateColumns: '244px minmax(0, 1fr)',
        minHeight: '100vh',
        [theme.breakpoints.down(780)]: {
          display: 'flex',
          flexDirection: 'column',
        },
      })}
    >
      <Box
        component="aside"
        sx={(theme) => ({
          position: 'sticky',
          top: 0,
          display: 'flex',
          height: '100vh',
          flexDirection: 'column',
          pt: 3.25,
          px: 2.125,
          pb: 2.25,
          bgcolor: 'background.paper',
          borderRight: 1,
          borderColor: 'divider',
          [theme.breakpoints.down(780)]: {
            position: 'static',
            width: '100%',
            height: 'auto',
            pt: 1.625,
            px: 2.25,
            pb: 0,
            borderRight: 0,
            borderBottom: 1,
          },
        })}
      >
        <Box
          component={NavLink}
          to="/customers"
          aria-label="Harbor Supply home"
          sx={(theme) => ({
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
            px: 1,
            color: 'inherit',
            textDecoration: 'none',
            [theme.breakpoints.down(780)]: { p: 0 },
          })}
        >
          <Box
            component="span"
            sx={(theme) => ({
              display: 'grid',
              width: 40,
              height: 40,
              flex: '0 0 40px',
              placeItems: 'center',
              color: 'common.white',
              bgcolor: 'secondary.main',
              borderRadius: '11px 11px 4px 11px',
              [theme.breakpoints.down(780)]: {
                width: 35,
                height: 35,
                flexBasis: 35,
              },
            })}
          >
            <Warehouse aria-hidden="true" size={21} strokeWidth={1.8} />
          </Box>
          <Box
            component="span"
            sx={{ display: 'flex', minWidth: 0, flexDirection: 'column' }}
          >
            <Box
              component="span"
              sx={{
                color: 'text.primary',
                fontSize: 14,
                fontWeight: 750,
                letterSpacing: '-0.3px',
              }}
            >
              Harbor Supply
            </Box>
            <Box
              component="span"
              sx={{
                mt: 0.25,
                color: 'text.secondary',
                fontSize: 11,
                letterSpacing: '0.05px',
              }}
            >
              Wholesale operations
            </Box>
          </Box>
        </Box>

        <Box
          sx={(theme) => ({
            mt: 5.375,
            mr: 1.25,
            mb: 1.375,
            ml: 1.25,
            color: 'text.secondary',
            fontSize: 11,
            fontWeight: 700,
            [theme.breakpoints.down(780)]: { display: 'none' },
          })}
        >
          Workspace
        </Box>
        <Box
          component="nav"
          aria-label="Master data"
          sx={(theme) => ({
            display: 'grid',
            gap: 0.625,
            [theme.breakpoints.down(780)]: {
              display: 'flex',
              gap: 0.375,
              mt: 1.625,
            },
          })}
        >
          {navigation.map(({ label, to, icon: Icon }) => (
            <Box
              component={NavLink}
              sx={(theme) => ({
                display: 'flex',
                minHeight: 42,
                alignItems: 'center',
                gap: 1.5,
                px: 1.375,
                color: 'text.secondary',
                borderRadius: 1,
                fontSize: 13,
                fontWeight: 600,
                textDecoration: 'none',
                transition: theme.transitions.create(
                  ['color', 'background-color'],
                  {
                    duration: theme.transitions.duration.shorter,
                  },
                ),
                '&:hover': {
                  color: 'text.primary',
                  bgcolor: 'action.hover',
                },
                '&[aria-current="page"]': {
                  color: 'text.primary',
                  bgcolor: 'action.selected',
                  '&::before': {
                    width: 3,
                    height: 20,
                    ml: -1.375,
                    bgcolor: 'primary.main',
                    borderRadius: '0 3px 3px 0',
                    content: '""',
                  },
                  '& svg': { ml: -0.375, color: 'primary.main' },
                },
                [theme.breakpoints.down(780)]: {
                  minHeight: 40,
                  px: 1.5,
                  '&[aria-current="page"]::before': {
                    width: 'auto',
                    height: 2,
                    alignSelf: 'stretch',
                    m: 'auto 0 -1px -12px',
                    borderRadius: '2px 2px 0 0',
                  },
                },
              })}
              key={to}
              to={to}
            >
              <Icon aria-hidden="true" size={18} strokeWidth={1.8} />
              <span>{label}</span>
            </Box>
          ))}
        </Box>

        <Box
          sx={(theme) => ({
            display: 'flex',
            alignItems: 'center',
            gap: 1.25,
            mt: 'auto',
            pt: 1.75,
            px: 0.75,
            pb: 0.25,
            borderTop: 1,
            borderColor: 'divider',
            [theme.breakpoints.down(780)]: { display: 'none' },
          })}
        >
          <Box
            component="span"
            aria-hidden="true"
            sx={{
              display: 'grid',
              width: 34,
              height: 34,
              flex: '0 0 34px',
              placeItems: 'center',
              color: 'success.main',
              bgcolor: 'success.light',
              borderRadius: '50%',
              fontSize: 11,
              fontWeight: 750,
            }}
          >
            HS
          </Box>
          <Box
            component="span"
            sx={{ display: 'flex', minWidth: 0, flexDirection: 'column' }}
          >
            <Box
              component="strong"
              sx={{ color: 'text.primary', fontSize: 11, fontWeight: 700 }}
            >
              Harbor Supply
            </Box>
            <Box
              component="span"
              sx={{ mt: 0.25, color: 'text.secondary', fontSize: 10 }}
            >
              Operations workspace
            </Box>
          </Box>
        </Box>
      </Box>

      <Box
        sx={{
          display: 'flex',
          minWidth: 0,
          minHeight: '100vh',
          flexDirection: 'column',
          bgcolor: 'background.default',
        }}
      >
        <Box
          component="header"
          sx={(theme) => ({
            display: 'flex',
            minHeight: 66,
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2.25,
            px: 5.5,
            bgcolor: 'background.paper',
            borderBottom: 1,
            borderColor: 'divider',
            [theme.breakpoints.down(1050)]: { px: 3.5 },
            [theme.breakpoints.down(780)]: { minHeight: 52, px: 2.5 },
          })}
        >
          <Box
            component="nav"
            aria-label="Breadcrumb"
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.25,
              color: 'text.secondary',
              fontSize: 12,
            }}
          >
            <span>Master data</span>
            <Box
              component="span"
              aria-hidden="true"
              sx={{ color: 'text.secondary' }}
            >
              /
            </Box>
            <Box
              component="strong"
              sx={{ color: 'text.primary', fontWeight: 700 }}
            >
              {pageName}
            </Box>
          </Box>
          <Box
            sx={(theme) => ({
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              color: 'text.secondary',
              fontSize: 11,
              [theme.breakpoints.down(560)]: { display: 'none' },
            })}
          >
            <Box
              component="span"
              aria-hidden="true"
              sx={{
                width: 7,
                height: 7,
                bgcolor: 'success.main',
                borderRadius: '50%',
              }}
            />
            Example workspace
          </Box>
        </Box>

        <Box
          component="main"
          sx={(theme) => ({
            width: '100%',
            maxWidth: 1450,
            flex: 1,
            alignSelf: 'center',
            px: 5.5,
            pt: 4.875,
            pb: 3.75,
            [theme.breakpoints.down(1050)]: { px: 3.5 },
            [theme.breakpoints.down(780)]: { px: 2.5, pt: 3.75, pb: 3 },
            [theme.breakpoints.down(560)]: { px: 1.75, pt: 3.125, pb: 2.75 },
          })}
        >
          <Outlet />
        </Box>
        <Box
          component="footer"
          sx={(theme) => ({
            px: 5.5,
            pb: 2.5,
            color: 'text.secondary',
            fontSize: 10,
            letterSpacing: '0.15px',
            '& span': { px: 0.5, color: 'text.secondary' },
            [theme.breakpoints.down(1050)]: { px: 3.5 },
            [theme.breakpoints.down(780)]: { px: 2.5, pb: 2 },
            [theme.breakpoints.down(560)]: { px: 1.75 },
          })}
        >
          Harbor Supply <span aria-hidden="true">/</span> Business master data
        </Box>
      </Box>
    </Box>
  )
}
