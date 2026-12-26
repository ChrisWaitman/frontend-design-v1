import { Avatar, Box, Paper, Typography } from '@mui/material'
import {
  BriefcaseBusiness,
  Building2,
  Mail,
  MapPin,
  UserRound,
} from 'lucide-react'
import { demoUser } from './data/demoUser'

const profileDetails = [
  { label: 'Name', value: demoUser.name, icon: UserRound },
  { label: 'Role', value: demoUser.role, icon: BriefcaseBusiness },
  { label: 'Department', value: demoUser.department, icon: Building2 },
  { label: 'Email', value: demoUser.email, icon: Mail },
  { label: 'Location', value: demoUser.location, icon: MapPin },
]

export function AccountPage() {
  return (
    <Box>
      <Typography
        component="p"
        sx={{
          mb: 0.875,
          color: 'primary.main',
          fontSize: 11,
          fontWeight: 750,
          letterSpacing: '0.25px',
        }}
      >
        Demo workspace
      </Typography>
      <Typography
        component="h1"
        sx={{
          m: 0,
          color: 'text.primary',
          fontSize: { xs: 29, sm: 'clamp(28px, 3vw, 35px)' },
          fontWeight: 650,
          letterSpacing: '-1.3px',
          lineHeight: 1.15,
        }}
      >
        Your account
      </Typography>
      <Typography
        component="p"
        sx={{ mt: 1, mb: 3, color: 'text.secondary', fontSize: 13 }}
      >
        A sample profile for this demo. No login or account management is
        connected.
      </Typography>

      <Paper
        variant="outlined"
        sx={{
          maxWidth: 720,
          overflow: 'hidden',
          borderColor: 'divider',
          bgcolor: 'background.paper',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            p: { xs: 2, sm: 3 },
            borderBottom: 1,
            borderColor: 'divider',
          }}
        >
          <Avatar
            aria-hidden="true"
            sx={{
              width: 52,
              height: 52,
              color: 'text.primary',
              bgcolor: 'action.selected',
              fontSize: 16,
              fontWeight: 700,
            }}
          >
            {demoUser.initials}
          </Avatar>
          <Box>
            <Typography
              component="h2"
              sx={{ m: 0, fontSize: 16, fontWeight: 700 }}
            >
              {demoUser.name}
            </Typography>
            <Typography
              component="p"
              sx={{ mt: 0.5, mb: 0, color: 'text.secondary', fontSize: 12 }}
            >
              {demoUser.role}
            </Typography>
          </Box>
        </Box>

        <Box
          component="dl"
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
            gap: 2.5,
            m: 0,
            p: { xs: 2, sm: 3 },
          }}
        >
          {profileDetails.map(({ label, value, icon: Icon }) => (
            <Box
              component="div"
              key={label}
              sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.25 }}
            >
              <Box
                component="span"
                sx={{
                  display: 'grid',
                  width: 32,
                  height: 32,
                  flex: '0 0 32px',
                  placeItems: 'center',
                  color: 'primary.main',
                  bgcolor: 'action.selected',
                  borderRadius: 1,
                }}
              >
                <Icon aria-hidden="true" size={16} />
              </Box>
              <Box component="div">
                <Typography
                  component="dt"
                  sx={{ m: 0, color: 'text.secondary', fontSize: 11 }}
                >
                  {label}
                </Typography>
                <Typography
                  component="dd"
                  sx={{
                    m: 0,
                    mt: 0.5,
                    color: 'text.primary',
                    fontSize: 12,
                    fontWeight: 650,
                    overflowWrap: 'anywhere',
                  }}
                >
                  {value}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Paper>
    </Box>
  )
}
