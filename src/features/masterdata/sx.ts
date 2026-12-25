import type { SxProps, Theme } from '@mui/material/styles'

export const sectionKickerSx: SxProps<Theme> = {
  m: 0,
  mb: 0.875,
  color: 'primary.main',
  fontSize: 11,
  fontWeight: 750,
  letterSpacing: '0.25px',
}

export const directoryPageTitleSx: SxProps<Theme> = {
  m: 0,
  color: 'text.primary',
  fontSize: { xs: 29, sm: 'clamp(28px, 3vw, 35px)' },
  fontWeight: 650,
  letterSpacing: '-1.3px',
  lineHeight: 1.15,
}

export const detailPageTitleSx: SxProps<Theme> = {
  ...directoryPageTitleSx,
  fontSize: { xs: 25, sm: 'clamp(28px, 3vw, 35px)' },
}

export const pageDescriptionSx: SxProps<Theme> = {
  mt: 1,
  mb: 0,
  color: 'text.secondary',
  fontSize: { xs: 12, sm: 13 },
  lineHeight: 1.6,
}

export const backButtonSx: SxProps<Theme> = {
  minWidth: 0,
  mt: -0.375,
  mr: 0,
  mb: 2.75,
  ml: -1,
  px: 1,
  py: 0.625,
  color: 'text.secondary',
  fontSize: 11,
  fontWeight: 650,
  textTransform: 'none',
  '&:hover': { color: 'primary.main', bgcolor: 'action.selected' },
}

export const sectionTitleSx: SxProps<Theme> = {
  m: 0,
  color: 'text.primary',
  fontSize: 13,
  fontWeight: 700,
}

export const sectionDescriptionSx: SxProps<Theme> = {
  mt: 0.375,
  color: 'text.secondary',
  fontSize: 10,
}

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

export const directorySearchSx: SxProps<Theme> = {
  width: '100%',
  maxWidth: { xs: 'none', sm: 410 },
  '& .MuiOutlinedInput-root': {
    color: 'text.primary',
    bgcolor: 'common.white',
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

export const directoryFilterSx: SxProps<Theme> = {
  width: { xs: '100%', sm: 'auto' },
  minWidth: { xs: 0, sm: 142 },
  '& .MuiOutlinedInput-root': {
    color: 'text.primary',
    bgcolor: 'common.white',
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

export function directoryTableSx(
  minWidth: number | { xs: number; sm: number },
): SxProps<Theme> {
  return {
    minWidth,
    '& .MuiTableHead-root': { bgcolor: 'background.default' },
    '& .MuiTableCell-head': {
      height: 44,
      px: 2,
      color: 'text.secondary',
      borderBottom: 1,
      borderColor: 'divider',
      fontSize: 10,
      fontWeight: 700,
      letterSpacing: '0.15px',
    },
    '& .MuiTableSortLabel-root': {
      color: 'inherit',
      font: 'inherit',
      '&:hover, &.Mui-active': { color: 'text.primary' },
    },
    '& .MuiTableCell-body': {
      height: 72,
      px: 2,
      py: 1.125,
      color: 'text.primary',
      borderBottom: 1,
      borderColor: 'divider',
      fontSize: 12,
    },
    '& .MuiTableBody-root .MuiTableRow-root:last-child .MuiTableCell-body': {
      borderBottom: 0,
    },
  }
}
