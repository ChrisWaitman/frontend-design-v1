import { Chip } from '@mui/material'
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
        backgroundColor:
          status === 'Active' ? 'success.light' : 'warning.light',
        border: 0,
        borderRadius: '5px',
        color: status === 'Active' ? 'success.dark' : 'warning.dark',
        fontSize: 10,
        fontWeight: 700,
        height: 22,
        '& .MuiChip-label': { px: 1 },
      }}
      variant="outlined"
    />
  )
}
