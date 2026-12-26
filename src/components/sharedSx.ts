import type { SxProps, Theme } from '@mui/material/styles'

export const sharedPageKickerSx: SxProps<Theme> = {
  m: 0,
  mb: 0.875,
  color: 'primary.main',
  fontSize: 11,
  fontWeight: 750,
  letterSpacing: '0.25px',
}

export const sharedPageTitleSx: SxProps<Theme> = {
  m: 0,
  color: 'text.primary',
  fontSize: { xs: 29, sm: 'clamp(28px, 3vw, 35px)' },
  fontWeight: 650,
  letterSpacing: '-1.3px',
  lineHeight: 1.15,
}

export const sharedDetailTitleSx: SxProps<Theme> = {
  ...sharedPageTitleSx,
  fontSize: { xs: 25, sm: 'clamp(28px, 3vw, 35px)' },
}

export const sharedPageDescriptionSx: SxProps<Theme> = {
  mt: 1,
  mb: 0,
  color: 'text.secondary',
  fontSize: { xs: 12, sm: 13 },
  lineHeight: 1.6,
}

export const sharedBackButtonSx: SxProps<Theme> = {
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

export const sharedSectionTitleSx: SxProps<Theme> = {
  m: 0,
  color: 'text.primary',
  fontSize: 13,
  fontWeight: 700,
}

export const sharedSectionDescriptionSx: SxProps<Theme> = {
  mt: 0.375,
  color: 'text.secondary',
  fontSize: 10,
}

export const sharedDetailPropertyLabelSx: SxProps<Theme> = {
  color: 'text.secondary',
  fontSize: 10,
  fontWeight: 550,
}

export const sharedDetailPropertyValueSx: SxProps<Theme> = {
  color: 'text.primary',
  fontSize: { xs: 11, sm: 12 },
  fontWeight: 650,
}

export const sharedPageHeadingSx: SxProps<Theme> = {
  display: 'flex',
  alignItems: 'flex-end',
  justifyContent: 'space-between',
  gap: 2.5,
  mb: 3.125,
  '@media (max-width: 560px)': {
    alignItems: 'flex-start',
    mb: 2.25,
  },
}

export const sharedDetailHeadingSx: SxProps<Theme> = {
  display: 'flex',
  alignItems: 'flex-end',
  justifyContent: 'space-between',
  gap: 2.5,
  mb: 3.125,
  pb: 2.75,
  borderBottom: 1,
  borderColor: 'divider',
  '@media (max-width: 560px)': {
    alignItems: 'flex-start',
    flexDirection: 'column',
    gap: 1.5,
    pb: 2.125,
  },
}

export const sharedRecordCountSx: SxProps<Theme> = {
  display: 'flex',
  alignItems: 'center',
  gap: 1.125,
  pb: 0.375,
  color: 'text.secondary',
  fontSize: 11,
  whiteSpace: 'nowrap',
  '& strong': {
    color: 'text.primary',
    fontSize: 14,
    fontWeight: 700,
  },
  '@media (max-width: 560px)': {
    gap: 0.75,
    pt: 3.5,
    pb: 0,
    fontSize: 0,
    '& strong': { fontSize: 12 },
  },
}

export const sharedRecordCountIconSx: SxProps<Theme> = {
  display: 'grid',
  width: 31,
  height: 31,
  placeItems: 'center',
  color: 'primary.main',
  bgcolor: 'success.light',
  borderRadius: 2,
  '@media (max-width: 560px)': {
    width: 29,
    height: 29,
  },
}

export const sharedPanelSx: SxProps<Theme> = {
  bgcolor: 'background.paper',
  border: 1,
  borderColor: 'divider',
  borderRadius: 2,
}

export const sharedDirectoryPanelSx: SxProps<Theme> = {
  ...sharedPanelSx,
  overflow: 'hidden',
}

export const sharedDetailSectionSx: SxProps<Theme> = {
  ...sharedPanelSx,
  p: { xs: '16px 15px 17px', sm: '20px 22px 22px' },
}

export const sharedDirectoryToolbarSx: SxProps<Theme> = {
  display: 'flex',
  alignItems: 'center',
  gap: 1.375,
  px: 2.25,
  py: 1.875,
  borderBottom: 1,
  borderColor: 'divider',
  '@media (max-width: 560px)': {
    alignItems: 'stretch',
    flexDirection: 'column',
    p: 1.5,
  },
}

export const sharedTableFooterSx: SxProps<Theme> = {
  display: 'flex',
  minHeight: 42,
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 1.5,
  px: 2.25,
  color: 'text.secondary',
  borderTop: 1,
  borderColor: 'divider',
  fontSize: 10,
  '& strong': {
    color: 'text.secondary',
    fontWeight: 700,
  },
  '@media (max-width: 560px)': {
    minHeight: 39,
    px: 1.5,
    fontSize: 9,
  },
}

export const sharedDetailPropertyGridSx: SxProps<Theme> = {
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  columnGap: { xs: 1.75, sm: 3.25 },
}

export const sharedDetailSectionHeadingSx: SxProps<Theme> = {
  display: 'flex',
  alignItems: 'center',
  gap: 1.375,
  mb: 2.375,
}

export const sharedDetailPropertySx: SxProps<Theme> = {
  display: 'flex',
  minHeight: 57,
  flexDirection: 'column',
  gap: 0.875,
  py: 1.25,
  borderTop: 1,
  borderColor: 'divider',
}

export const sharedSectionIconSx: SxProps<Theme> = {
  display: 'grid',
  width: 33,
  height: 33,
  flex: '0 0 33px',
  placeItems: 'center',
  color: 'primary.main',
  bgcolor: 'success.light',
  borderRadius: 2,
}

export const sharedContactAvatarSx: SxProps<Theme> = {
  width: 34,
  height: 34,
  flex: '0 0 34px',
  color: 'success.main',
  bgcolor: 'success.light',
  borderRadius: '50%',
  fontSize: 11,
  fontWeight: 750,
}

export const sharedStatusChipSx: SxProps<Theme> = {
  height: 22,
  border: 0,
  borderRadius: '5px',
  fontSize: 10,
  fontWeight: 700,
  '& .MuiChip-label': { px: 1 },
}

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

export function sharedTableSx(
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
