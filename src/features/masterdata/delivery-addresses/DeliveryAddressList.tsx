import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { Link as RouterLink } from 'react-router-dom'
import type { DeliveryAddress } from '../types'
import { masterdataClassNames as cx } from '../styles'

interface DeliveryAddressListProps {
  addresses: DeliveryAddress[]
}

export function DeliveryAddressList({ addresses }: DeliveryAddressListProps) {
  if (addresses.length === 0) {
    return (
      <div className={cx('linked-address-empty')}>
        <span className={cx('empty-state-icon')}>
          <MapPin aria-hidden="true" size={20} />
        </span>
        <strong>No delivery addresses linked</strong>
        <span>No delivery locations are listed for this account.</span>
      </div>
    )
  }

  return (
    <TableContainer
      sx={{
        overflowX: 'auto',
        borderTop: 1,
        borderColor: 'divider',
      }}
    >
      <Table
        aria-label="Linked delivery addresses"
        sx={{
          minWidth: 660,
          '& .MuiTableHead-root': { bgcolor: 'background.default' },
          '& .MuiTableCell-head': {
            height: 40,
            px: 2,
            color: 'text.secondary',
            borderBottom: 1,
            borderColor: 'divider',
            fontSize: 10,
            fontWeight: 700,
          },
          '& .MuiTableCell-body': {
            height: 65,
            px: 2,
            py: 1,
            borderBottom: 1,
            borderColor: 'divider',
          },
          '& .MuiTableBody-root .MuiTableRow-root:last-child .MuiTableCell-body':
            { borderBottom: 0 },
        }}
      >
        <TableHead>
          <TableRow>
            <TableCell>Location</TableCell>
            <TableCell>Address</TableCell>
            <TableCell>Receiving contact</TableCell>
            <TableCell aria-label="Open record" />
          </TableRow>
        </TableHead>
        <TableBody>
          {addresses.map((address) => (
            <TableRow hover key={address.id}>
              <TableCell>
                <RouterLink
                  className={cx('account-link')}
                  to={`/delivery-addresses/${address.id}`}
                >
                  <span className={cx('account-name')}>{address.name}</span>
                  <span className={cx('account-subline')}>
                    <span className={cx('account-code')}>{address.code}</span>
                  </span>
                </RouterLink>
              </TableCell>
              <TableCell>
                <span className={cx('location-primary')}>
                  {address.address.street}
                </span>
                <span className={cx('location-secondary')}>
                  {address.address.city}, {address.address.region}
                </span>
              </TableCell>
              <TableCell>
                <span className={cx('location-primary')}>
                  {address.contactName}
                </span>
                <span className={cx('location-secondary')}>
                  {address.phone}
                </span>
              </TableCell>
              <TableCell>
                <RouterLink
                  aria-label={`View ${address.name}`}
                  className={cx('row-action')}
                  to={`/delivery-addresses/${address.id}`}
                >
                  <ArrowUpRight aria-hidden="true" size={16} />
                </RouterLink>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
