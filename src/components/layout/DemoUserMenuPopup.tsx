import {
  Box,
  Divider,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Typography,
} from '@mui/material'
import { Check, SlidersHorizontal, UserRound } from 'lucide-react'
import { Link as RouterLink } from 'react-router-dom'
import { useThemePreference } from '../../app/providers/themePreference'
import { themeOptions } from '../../theme/theme'
import { demoUser } from '../../features/profile/data/demoUser'

interface DemoUserMenuPopupProps {
  anchorElement: HTMLElement
  onClose: () => void
}

export function DemoUserMenuPopup({
  anchorElement,
  onClose,
}: DemoUserMenuPopupProps) {
  const { themeName, setThemeName } = useThemePreference()

  return (
    <Menu
      id="demo-user-menu"
      anchorEl={anchorElement}
      onClose={onClose}
      open
      slotProps={{
        list: { 'aria-labelledby': 'demo-user-menu-button' },
      }}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      sx={{
        '& .MuiPaper-root': { minWidth: 250, maxWidth: 'min(340px, 90vw)' },
      }}
    >
      <Box component="li" role="presentation" sx={{ px: 2, py: 1.25 }}>
        <Typography
          component="p"
          sx={{ m: 0, color: 'text.secondary', fontSize: 10 }}
        >
          Signed in as
        </Typography>
        <Typography
          component="p"
          sx={{
            mt: 0.25,
            mb: 0,
            color: 'text.primary',
            fontSize: 12,
            fontWeight: 700,
          }}
        >
          {demoUser.name}
        </Typography>
      </Box>
      <Divider />
      <Box
        component="li"
        role="presentation"
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          px: 2,
          pt: 1.5,
          pb: 0.75,
          color: 'text.secondary',
          fontSize: 10,
          fontWeight: 700,
        }}
      >
        <SlidersHorizontal aria-hidden="true" size={14} />
        Appearance
      </Box>
      {themeOptions.map(({ value, label }) => (
        <MenuItem
          key={value}
          aria-checked={themeName === value}
          onClick={() => {
            setThemeName(value)
            onClose()
          }}
          role="menuitemradio"
          selected={themeName === value}
        >
          <ListItemIcon sx={{ minWidth: 32 }}>
            {themeName === value ? (
              <Check aria-hidden="true" size={16} />
            ) : null}
          </ListItemIcon>
          <ListItemText primary={label} />
        </MenuItem>
      ))}
      <Divider sx={{ my: 0.75 }} />
      <MenuItem component={RouterLink} onClick={onClose} to="/account">
        <ListItemIcon sx={{ minWidth: 32 }}>
          <UserRound aria-hidden="true" size={16} />
        </ListItemIcon>
        <ListItemText primary="Your account" />
      </MenuItem>
    </Menu>
  )
}
