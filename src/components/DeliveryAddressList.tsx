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
import type { DeliveryAddress } from '../types/masterdata'

interface DeliveryAddressListProps {
  addresses: DeliveryAddress[]
}

function DeliveryAddressList({ addresses }: DeliveryAddressListProps) {
  if (addresses.length === 0) {
    return (
      <div className="linked-address-empty">
        <span className="empty-state-icon"><MapPin aria-hidden="true" size={20} /></span>
        <strong>No delivery addresses linked</strong>
        <span>No delivery locations are listed for this account.</span>
      </div>
    )
  }

  return (
    <TableContainer className="linked-address-table-wrap">
      <Table aria-label="Linked delivery addresses" className="linked-address-table">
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
                  className="account-link"
                  to={`/delivery-addresses/${address.id}`}
                >
                  <span className="account-name">{address.name}</span>
                  <span className="account-subline">
                    <span className="account-code">{address.code}</span>
                  </span>
                </RouterLink>
              </TableCell>
              <TableCell>
                <span className="location-primary">{address.address.street}</span>
                <span className="location-secondary">
                  {address.address.city}, {address.address.region}
                </span>
              </TableCell>
              <TableCell>
                <span className="location-primary">{address.contactName}</span>
                <span className="location-secondary">{address.phone}</span>
              </TableCell>
              <TableCell>
                <RouterLink
                  aria-label={`View ${address.name}`}
                  className="row-action"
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

export default DeliveryAddressList
