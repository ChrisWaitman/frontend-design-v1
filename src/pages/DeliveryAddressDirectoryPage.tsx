import { useMemo, useState } from 'react'
import {
  FormControl,
  InputAdornment,
  InputLabel,
  MenuItem,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  TextField,
  Typography,
} from '@mui/material'
import { ArrowUpRight, MapPin, Search, X } from 'lucide-react'
import { Link as RouterLink } from 'react-router-dom'
import {
  deliveryAddresses,
  getDeliveryAddressOwner,
} from '../data/deliveryAddresses'
import type { AccountType, DeliveryAddress } from '../types/masterdata'

type OwnerFilter = 'all' | AccountType
type SortField = 'name' | 'owner' | 'city'

const rows = deliveryAddresses.map((deliveryAddress) => ({
  deliveryAddress,
  owner: getDeliveryAddressOwner(deliveryAddress),
}))

function DeliveryAddressDirectoryPage() {
  const [query, setQuery] = useState('')
  const [ownerFilter, setOwnerFilter] = useState<OwnerFilter>('all')
  const [sortField, setSortField] = useState<SortField>('name')
  const [sortAscending, setSortAscending] = useState(true)

  const filteredRows = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase()
    return rows
      .filter(({ deliveryAddress, owner }) => {
        const matchesQuery =
          normalizedQuery.length === 0 ||
          [
            deliveryAddress.name,
            deliveryAddress.code,
            deliveryAddress.contactName,
            deliveryAddress.phone,
            deliveryAddress.address.street,
            deliveryAddress.address.city,
            deliveryAddress.address.region,
            deliveryAddress.instructions,
            owner.account.name,
          ].some((value) => value.toLocaleLowerCase().includes(normalizedQuery))
        const matchesOwner =
          ownerFilter === 'all' || deliveryAddress.accountType === ownerFilter
        return matchesQuery && matchesOwner
      })
      .sort((first, second) => {
        const firstValue = addressSortValue(first.deliveryAddress, first.owner.account.name, sortField)
        const secondValue = addressSortValue(second.deliveryAddress, second.owner.account.name, sortField)
        return firstValue.localeCompare(secondValue) * (sortAscending ? 1 : -1)
      })
  }, [ownerFilter, query, sortAscending, sortField])

  function changeSort(field: SortField) {
    if (field === sortField) {
      setSortAscending((ascending) => !ascending)
      return
    }
    setSortField(field)
    setSortAscending(true)
  }

  const customerCount = rows.filter(
    ({ deliveryAddress }) => deliveryAddress.accountType === 'customer',
  ).length
  const vendorCount = rows.length - customerCount

  return (
    <div className="directory-page delivery-directory-page">
      <div className="page-heading">
        <div>
          <Typography component="p" className="section-kicker">Business directory</Typography>
          <Typography component="h1" className="page-title">Delivery addresses</Typography>
          <Typography component="p" className="page-description">
            Receiving locations connected to your customer and vendor accounts.
          </Typography>
        </div>
        <div className="record-count">
          <span className="record-count-icon"><MapPin aria-hidden="true" size={18} /></span>
          <span><strong>{rows.length}</strong> locations</span>
        </div>
      </div>

      <div className="directory-summary" aria-label="Delivery address totals">
        <div className="summary-item">
          <span className="summary-value">{rows.length}</span>
          <span className="summary-label">Total locations</span>
        </div>
        <div className="summary-item">
          <span className="summary-value">{customerCount}</span>
          <span className="summary-label">Customer sites</span>
        </div>
        <div className="summary-item">
          <span className="summary-value">{vendorCount}</span>
          <span className="summary-label">Vendor sites</span>
        </div>
        <div className="summary-aside">Each location is linked to one account</div>
      </div>

      <section className="directory-panel" aria-label="Delivery address directory">
        <div className="directory-toolbar">
          <TextField
            className="search-field"
            fullWidth
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search location, account, city or contact"
            size="small"
            value={query}
            slotProps={{
              htmlInput: { 'aria-label': 'Search delivery addresses' },
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Search aria-hidden="true" size={17} />
                  </InputAdornment>
                ),
                endAdornment: query ? (
                  <InputAdornment position="end">
                    <button
                      aria-label="Clear search"
                      className="clear-search"
                      onClick={() => setQuery('')}
                      type="button"
                    >
                      <X aria-hidden="true" size={16} />
                    </button>
                  </InputAdornment>
                ) : undefined,
              },
            }}
          />
          <FormControl className="filter-control" size="small">
            <InputLabel id="owner-filter-label">Account type</InputLabel>
            <Select
              id="owner-filter"
              label="Account type"
              labelId="owner-filter-label"
              onChange={(event) => setOwnerFilter(event.target.value as OwnerFilter)}
              value={ownerFilter}
            >
              <MenuItem value="all">All account types</MenuItem>
              <MenuItem value="customer">Customers</MenuItem>
              <MenuItem value="vendor">Vendors</MenuItem>
            </Select>
          </FormControl>
        </div>

        <TableContainer className="directory-table-wrap">
          <Table aria-label="Delivery address records" className="directory-table delivery-table">
            <TableHead>
              <TableRow>
                <TableCell>
                  <TableSortLabel
                    active={sortField === 'name'}
                    direction={sortField === 'name' && !sortAscending ? 'desc' : 'asc'}
                    onClick={() => changeSort('name')}
                  >
                    Delivery location
                  </TableSortLabel>
                </TableCell>
                <TableCell>
                  <TableSortLabel
                    active={sortField === 'owner'}
                    direction={sortField === 'owner' && !sortAscending ? 'desc' : 'asc'}
                    onClick={() => changeSort('owner')}
                  >
                    Linked account
                  </TableSortLabel>
                </TableCell>
                <TableCell>Deliver to</TableCell>
                <TableCell>
                  <TableSortLabel
                    active={sortField === 'city'}
                    direction={sortField === 'city' && !sortAscending ? 'desc' : 'asc'}
                    onClick={() => changeSort('city')}
                  >
                    Address
                  </TableSortLabel>
                </TableCell>
                <TableCell aria-label="Open record" />
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredRows.map(({ deliveryAddress, owner }) => (
                <TableRow hover key={deliveryAddress.id}>
                  <TableCell>
                    <RouterLink
                      className="account-link"
                      to={`/delivery-addresses/${deliveryAddress.id}`}
                    >
                      <span className="account-name">{deliveryAddress.name}</span>
                      <span className="account-subline">
                        <span className="account-code">{deliveryAddress.code}</span>
                      </span>
                    </RouterLink>
                  </TableCell>
                  <TableCell>
                    <RouterLink className="owner-account-link" to={owner.path}>
                      <span className="owner-account-name">{owner.account.name}</span>
                      <span className="owner-type-label">{owner.accountType}</span>
                    </RouterLink>
                  </TableCell>
                  <TableCell>
                    <span className="location-primary">{deliveryAddress.contactName}</span>
                    <span className="location-secondary">{deliveryAddress.phone}</span>
                  </TableCell>
                  <TableCell>
                    <span className="location-primary">{deliveryAddress.address.street}</span>
                    <span className="location-secondary">
                      {deliveryAddress.address.city}, {deliveryAddress.address.region}
                    </span>
                  </TableCell>
                  <TableCell>
                    <RouterLink
                      aria-label={`View ${deliveryAddress.name}`}
                      className="row-action"
                      to={`/delivery-addresses/${deliveryAddress.id}`}
                    >
                      <ArrowUpRight aria-hidden="true" size={16} />
                    </RouterLink>
                  </TableCell>
                </TableRow>
              ))}
              {filteredRows.length === 0 && (
                <TableRow>
                  <TableCell className="empty-table-cell" colSpan={5}>
                    <div className="empty-state">
                      <span className="empty-state-icon"><Search aria-hidden="true" size={20} /></span>
                      <strong>No matching delivery addresses</strong>
                      <span>Try another search or choose a different account type.</span>
                      <button
                        className="reset-filters"
                        onClick={() => {
                          setQuery('')
                          setOwnerFilter('all')
                        }}
                        type="button"
                      >
                        Clear filters
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <div className="table-footer">
          <span>
            Showing <strong>{filteredRows.length}</strong> of{' '}
            <strong>{rows.length}</strong> delivery addresses
          </span>
          <span>Each location belongs to one account</span>
        </div>
      </section>
    </div>
  )
}

function addressSortValue(
  deliveryAddress: DeliveryAddress,
  ownerName: string,
  field: SortField,
) {
  if (field === 'owner') {
    return ownerName.toLocaleLowerCase()
  }
  if (field === 'city') {
    return deliveryAddress.address.city.toLocaleLowerCase()
  }
  return deliveryAddress.name.toLocaleLowerCase()
}

export default DeliveryAddressDirectoryPage
