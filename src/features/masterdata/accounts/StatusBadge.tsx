import { Chip } from '@mui/material'
import { sharedStatusChipSx } from '../../../components/sharedSx'
import type { AccountStatus } from '../types'

interface StatusBadgeProps {
  status: AccountStatus
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <Chip
      label={status}
      size="small"
      sx={{
        ...sharedStatusChipSx,
        backgroundColor:
          status === 'Active' ? 'success.light' : 'warning.light',
        color: status === 'Active' ? 'success.dark' : 'warning.dark',
      }}
      variant="outlined"
    />
  )
}
