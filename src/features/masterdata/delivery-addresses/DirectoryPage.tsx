import { useState } from 'react'
import {
  Box,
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
import sharedRecordStyles from '../../../components/SharedRecord.module.css'
import {
  sharedDirectoryToolbarSx,
  sharedPageHeadingSx,
  sharedPageDescriptionSx,
  sharedPageKickerSx,
  sharedPageTitleSx,
  sharedDirectoryPanelSx,
  sharedRecordCountIconSx,
  sharedRecordCountSx,
  sharedSearchSx,
  sharedTableFooterSx,
  sharedTableSx,
} from '../../../components/sharedSx'
import {
  deliveryAddresses,
  getDeliveryAddressOwner,
} from './data/deliveryAddresses'
import type { AccountType, DeliveryAddress } from '../types'
import { masterdataClassNames as cx } from '../styles'
import { directoryFilterSx } from '../sx'

type OwnerFilter = 'all' | AccountType
type SortField = 'name' | 'owner' | 'city'

const rows = deliveryAddresses.map((deliveryAddress) => ({
  deliveryAddress,
  owner: getDeliveryAddressOwner(deliveryAddress),
}))

export function DeliveryAddressDirectoryPage() {
  const [query, setQuery] = useState('')
  const [ownerFilter, setOwnerFilter] = useState<OwnerFilter>('all')
  const [sortField, setSortField] = useState<SortField>('name')
  const [sortAscending, setSortAscending] = useState(true)

  const normalizedQuery = query.trim().toLocaleLowerCase()
  const filteredRows = rows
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
      const firstValue = addressSortValue(
        first.deliveryAddress,
        first.owner.account.name,
        sortField,
      )
      const secondValue = addressSortValue(
        second.deliveryAddress,
        second.owner.account.name,
        sortField,
      )
      return firstValue.localeCompare(secondValue) * (sortAscending ? 1 : -1)
    })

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
    <div className={cx('directory-page', 'delivery-directory-page')}>
      <Box sx={sharedPageHeadingSx}>
        <Box>
          <Typography component="p" sx={sharedPageKickerSx}>
            Business directory
          </Typography>
          <Typography component="h1" sx={sharedPageTitleSx}>
            Delivery addresses
          </Typography>
          <Typography
            component="p"
            sx={{
              ...sharedPageDescriptionSx,
              maxWidth: { xs: 270, sm: 'none' },
            }}
          >
            Receiving locations connected to your customer and vendor accounts.
          </Typography>
        </Box>
        <Box sx={sharedRecordCountSx}>
          <Box component="span" sx={sharedRecordCountIconSx}>
            <MapPin aria-hidden="true" size={18} />
          </Box>
          <span>
            <strong>{rows.length}</strong> locations
          </span>
        </Box>
      </Box>

      <div
        className={cx('directory-summary')}
        aria-label="Delivery address totals"
      >
        <div className={cx('summary-item')}>
          <span className={cx('summary-value')}>{rows.length}</span>
          <span className={cx('summary-label')}>Total locations</span>
        </div>
        <div className={cx('summary-item')}>
          <span className={cx('summary-value')}>{customerCount}</span>
          <span className={cx('summary-label')}>Customer sites</span>
        </div>
        <div className={cx('summary-item')}>
          <span className={cx('summary-value')}>{vendorCount}</span>
          <span className={cx('summary-label')}>Vendor sites</span>
        </div>
        <div className={cx('summary-aside')}>
          Each location is linked to one account
        </div>
      </div>

      <Box
        component="section"
        sx={sharedDirectoryPanelSx}
        aria-label="Delivery address directory"
      >
        <Box sx={sharedDirectoryToolbarSx}>
          <TextField
            fullWidth
            sx={sharedSearchSx}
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
                      className={cx('clear-search')}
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
          <FormControl size="small" sx={directoryFilterSx}>
            <InputLabel id="owner-filter-label">Account type</InputLabel>
            <Select
              id="owner-filter"
              label="Account type"
              labelId="owner-filter-label"
              onChange={(event) => {
                if (isOwnerFilter(event.target.value)) {
                  setOwnerFilter(event.target.value)
                }
              }}
              value={ownerFilter}
            >
              <MenuItem value="all">All account types</MenuItem>
              <MenuItem value="customer">Customers</MenuItem>
              <MenuItem value="vendor">Vendors</MenuItem>
            </Select>
          </FormControl>
        </Box>

        <TableContainer sx={{ overflowX: 'auto' }}>
          <Table aria-label="Delivery address records" sx={sharedTableSx(900)}>
            <TableHead>
              <TableRow>
                <TableCell>
                  <TableSortLabel
                    active={sortField === 'name'}
                    direction={
                      sortField === 'name' && !sortAscending ? 'desc' : 'asc'
                    }
                    onClick={() => changeSort('name')}
                  >
                    Delivery location
                  </TableSortLabel>
                </TableCell>
                <TableCell>
                  <TableSortLabel
                    active={sortField === 'owner'}
                    direction={
                      sortField === 'owner' && !sortAscending ? 'desc' : 'asc'
                    }
                    onClick={() => changeSort('owner')}
                  >
                    Linked account
                  </TableSortLabel>
                </TableCell>
                <TableCell>Deliver to</TableCell>
                <TableCell>
                  <TableSortLabel
                    active={sortField === 'city'}
                    direction={
                      sortField === 'city' && !sortAscending ? 'desc' : 'asc'
                    }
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
                      className={`${cx('account-link')} ${sharedRecordStyles['record-link']}`}
                      to={`/delivery-addresses/${deliveryAddress.id}`}
                    >
                      <span className={sharedRecordStyles['record-name']}>
                        {deliveryAddress.name}
                      </span>
                      <span className={cx('account-subline')}>
                        <span className={cx('account-code')}>
                          {deliveryAddress.code}
                        </span>
                      </span>
                    </RouterLink>
                  </TableCell>
                  <TableCell>
                    <RouterLink
                      className={cx('owner-account-link')}
                      to={owner.path}
                    >
                      <span className={cx('owner-account-name')}>
                        {owner.account.name}
                      </span>
                      <span className={cx('owner-type-label')}>
                        {owner.accountType}
                      </span>
                    </RouterLink>
                  </TableCell>
                  <TableCell>
                    <span className={cx('location-primary')}>
                      {deliveryAddress.contactName}
                    </span>
                    <span className={cx('location-secondary')}>
                      {deliveryAddress.phone}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className={cx('location-primary')}>
                      {deliveryAddress.address.street}
                    </span>
                    <span className={cx('location-secondary')}>
                      {deliveryAddress.address.city},{' '}
                      {deliveryAddress.address.region}
                    </span>
                  </TableCell>
                  <TableCell>
                    <RouterLink
                      aria-label={`View ${deliveryAddress.name}`}
                      className={cx('row-action')}
                      to={`/delivery-addresses/${deliveryAddress.id}`}
                    >
                      <ArrowUpRight aria-hidden="true" size={16} />
                    </RouterLink>
                  </TableCell>
                </TableRow>
              ))}
              {filteredRows.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    sx={{ height: 235, textAlign: 'center' }}
                  >
                    <div className={cx('empty-state')}>
                      <span className={cx('empty-state-icon')}>
                        <Search aria-hidden="true" size={20} />
                      </span>
                      <strong>No matching delivery addresses</strong>
                      <span>
                        Try another search or choose a different account type.
                      </span>
                      <button
                        className={cx('reset-filters')}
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

        <Box sx={sharedTableFooterSx}>
          <span>
            Showing <strong>{filteredRows.length}</strong> of{' '}
            <strong>{rows.length}</strong> delivery addresses
          </span>
          <span>Each location belongs to one account</span>
        </Box>
      </Box>
    </div>
  )
}

function isOwnerFilter(value: string): value is OwnerFilter {
  return value === 'all' || value === 'customer' || value === 'vendor'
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
