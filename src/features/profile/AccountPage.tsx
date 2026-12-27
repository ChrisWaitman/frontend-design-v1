import { Avatar, Box, Paper, Typography } from '@mui/material'
import {
  BriefcaseBusiness,
  Building2,
  Mail,
  MapPin,
  UserRound,
} from 'lucide-react'
import {
  sharedDetailPropertyLabelSx,
  sharedDetailPropertyGridSx,
  sharedDetailPropertyValueSx,
  sharedContactAvatarSx,
  sharedPageDescriptionSx,
  sharedPageHeadingSx,
  sharedPageKickerSx,
  sharedPageTitleSx,
  sharedPanelSx,
  sharedSectionDescriptionSx,
  sharedSectionIconSx,
  sharedSectionTitleSx,
} from '../../components/sharedSx'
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
      <Box sx={sharedPageHeadingSx}>
        <Box>
          <Typography component="p" sx={sharedPageKickerSx}>
            Demo workspace
          </Typography>
          <Typography component="h1" sx={sharedPageTitleSx}>
            Your account
          </Typography>
          <Typography component="p" sx={sharedPageDescriptionSx}>
            A sample profile for this demo. No login or account management is
            connected.
          </Typography>
        </Box>
      </Box>

      <Paper
        variant="outlined"
        sx={{
          ...sharedPanelSx,
          maxWidth: 720,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.25,
            p: { xs: '16px 15px 17px', sm: '20px 18px 16px' },
            borderBottom: 1,
            borderColor: 'divider',
          }}
        >
          <Avatar aria-hidden="true" sx={sharedContactAvatarSx}>
            {demoUser.initials}
          </Avatar>
          <Box>
            <Typography component="h2" sx={sharedSectionTitleSx}>
              {demoUser.name}
            </Typography>
            <Typography component="p" sx={sharedSectionDescriptionSx}>
              {demoUser.role}
            </Typography>
          </Box>
        </Box>

        <Box
          component="dl"
          sx={{
            ...sharedDetailPropertyGridSx,
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
            gap: 2.5,
            m: 0,
            p: { xs: '16px 15px 17px', sm: '20px 22px 22px' },
          }}
        >
          {profileDetails.map(({ label, value, icon: Icon }) => (
            <Box
              component="div"
              key={label}
              sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.25 }}
            >
              <Box component="span" sx={sharedSectionIconSx}>
                <Icon aria-hidden="true" size={16} />
              </Box>
              <Box component="div">
                <Typography
                  component="dt"
                  sx={{ ...sharedDetailPropertyLabelSx, m: 0 }}
                >
                  {label}
                </Typography>
                <Typography
                  component="dd"
                  sx={{
                    ...sharedDetailPropertyValueSx,
                    m: 0,
                    mt: 0.5,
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
