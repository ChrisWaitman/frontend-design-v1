import type { SxProps, Theme } from '@mui/material/styles'

export const contactPanelTitleSx: SxProps<Theme> = {
  mb: 2,
  color: 'text.primary',
  fontSize: 13,
  fontWeight: 700,
}

export const relationshipHeadingSx: SxProps<Theme> = {
  m: 0,
  color: 'text.primary',
  fontSize: 13,
  fontWeight: 700,
}

export const contactLinkSx: SxProps<Theme> = {
  overflow: 'hidden',
  color: 'text.secondary',
  fontSize: 10,
  textOverflow: 'ellipsis',
  textDecorationColor: 'divider',
  whiteSpace: 'nowrap',
  '&:hover': { color: 'primary.main' },
}

export const directoryFilterSx: SxProps<Theme> = {
  width: { xs: '100%', sm: 'auto' },
  minWidth: { xs: 0, sm: 142 },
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
  '& .MuiInputLabel-root': { color: 'text.secondary', fontSize: 12 },
  '& .MuiSelect-select': { py: 1 },
}
