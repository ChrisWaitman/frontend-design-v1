import { Chip } from '@mui/material'
import type { AccountStatus } from '../types/masterdata'

interface StatusBadgeProps {
  status: AccountStatus
}

function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <Chip
      className={`status-badge ${status === 'Active' ? 'status-active' : 'status-on-hold'}`}
      label={status}
      size="small"
      variant="outlined"
    />
  )
}

export default StatusBadge
