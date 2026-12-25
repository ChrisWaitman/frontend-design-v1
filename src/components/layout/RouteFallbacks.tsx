import { Box, Button, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'

export function RouteLoadingFallback() {
  return (
    <Box
      aria-label="Loading page"
      role="status"
      sx={{
        alignItems: 'center',
        color: 'text.secondary',
        display: 'flex',
        justifyContent: 'center',
        minHeight: '45vh',
      }}
    >
      Loading page…
    </Box>
  )
}

export function RouteErrorFallback() {
  return (
    <Box
      component="main"
      role="alert"
      sx={{
        alignItems: 'center',
        bgcolor: 'background.default',
        display: 'flex',
        flexDirection: 'column',
        gap: 1.5,
        justifyContent: 'center',
        minHeight: '100vh',
        px: 3,
        textAlign: 'center',
      }}
    >
      <Typography component="h1" variant="h5">
        This page could not be loaded
      </Typography>
      <Typography color="text.secondary">
        Return to the customer directory and try again.
      </Typography>
      <Button component={RouterLink} to="/customers" variant="contained">
        Go to customers
      </Button>
    </Box>
  )
}
