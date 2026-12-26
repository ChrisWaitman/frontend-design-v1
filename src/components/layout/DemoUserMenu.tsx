import { Box } from '@mui/material'
import { ChevronDown } from 'lucide-react'
import { lazy, Suspense, useState } from 'react'
import { demoUser } from '../../features/profile/data/demoUser'

const DemoUserMenuPopup = lazy(async () => {
  const { DemoUserMenuPopup: Popup } = await import('./DemoUserMenuPopup')
  return { default: Popup }
})

export function DemoUserMenu() {
  const [anchorElement, setAnchorElement] = useState<HTMLElement | null>(null)
  const isOpen = Boolean(anchorElement)

  function closeMenu() {
    setAnchorElement(null)
  }

  return (
    <>
      <Box
        component="button"
        type="button"
        id="demo-user-menu-button"
        aria-label={`Open user menu for ${demoUser.name}`}
        aria-controls={isOpen ? 'demo-user-menu' : undefined}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        onClick={(event) => setAnchorElement(event.currentTarget)}
        sx={{
          display: 'flex',
          minWidth: 0,
          alignItems: 'center',
          gap: 1,
          px: 0.75,
          py: 0.5,
          border: 0,
          borderRadius: 1,
          bgcolor: 'transparent',
          color: 'text.primary',
          cursor: 'pointer',
          fontFamily: 'inherit',
          textAlign: 'left',
          '&:hover': { bgcolor: 'action.hover' },
        }}
      >
        <Box
          component="span"
          aria-hidden="true"
          sx={{
            display: 'grid',
            width: 32,
            height: 32,
            flex: '0 0 32px',
            placeItems: 'center',
            color: 'text.primary',
            bgcolor: 'action.selected',
            borderRadius: '50%',
            fontSize: 11,
            fontWeight: 700,
          }}
        >
          {demoUser.initials}
        </Box>
        <Box
          component="span"
          sx={(theme) => ({
            display: 'flex',
            minWidth: 0,
            flexDirection: 'column',
            [theme.breakpoints.down(560)]: { display: 'none' },
          })}
        >
          <Box
            component="span"
            sx={{ color: 'text.primary', fontSize: 11, fontWeight: 700 }}
          >
            {demoUser.name}
          </Box>
          <Box component="span" sx={{ color: 'text.secondary', fontSize: 10 }}>
            Demo user
          </Box>
        </Box>
        <ChevronDown aria-hidden="true" size={15} />
      </Box>
      {anchorElement ? (
        <Suspense fallback={null}>
          <DemoUserMenuPopup
            anchorElement={anchorElement}
            onClose={closeMenu}
          />
        </Suspense>
      ) : null}
    </>
  )
}
