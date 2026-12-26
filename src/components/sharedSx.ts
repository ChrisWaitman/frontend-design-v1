import type { SxProps, Theme } from '@mui/material/styles'

export const sharedSearchSx: SxProps<Theme> = {
  width: '100%',
  maxWidth: { xs: 'none', sm: 410 },
  '& .MuiOutlinedInput-root': {
    color: 'text.primary',
    //bgcolor: 'common.white',
    borderRadius: 0.75,
    fontSize: 12,
  },
  '& .MuiOutlinedInput-notchedOutline': { borderColor: 'divider' },
  '& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline': {
    borderColor: 'primary.light',
  },
  '& .MuiInputAdornment-root': { color: 'text.secondary' },
  '& input::placeholder': { color: 'text.secondary', opacity: 1 },
}
