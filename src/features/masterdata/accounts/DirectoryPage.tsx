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
import { ArrowUpRight, Search, Users, X } from 'lucide-react'
import { Link as RouterLink } from 'react-router-dom'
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
import sharedRecordStyles from '../../../components/SharedRecord.module.css'
import { customers, vendors } from './data/accounts'
import type { AccountBase, AccountStatus, DirectoryKind } from '../types'
import { StatusBadge } from './StatusBadge'
import { masterdataClassNames as cx } from '../styles'
import { directoryFilterSx } from '../sx'

type StatusFilter = 'All accounts' | AccountStatus
type SortField = 'name' | 'city' | 'status'

interface DirectoryPageProps {
  kind: DirectoryKind
}

const directoryAccounts = {
  customers: customers.map((account) => ({
    ...account,
    displayCategory: account.segment,
    displaySpend: account.annualSpend,
  })),
  vendors: vendors.map((account) => ({
    ...account,
    displayCategory: account.category,
    displaySpend: account.spendYearToDate,
  })),
}

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

export function DirectoryPage({ kind }: DirectoryPageProps) {
  const isCustomer = kind === 'customers'
  const accounts = directoryAccounts[kind]
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All accounts')
  const [sortField, setSortField] = useState<SortField>('name')
  const [sortAscending, setSortAscending] = useState(true)

  const normalizedQuery = query.trim().toLocaleLowerCase()
  const filteredAccounts = accounts
    .filter((account) => {
      const matchesQuery =
        normalizedQuery.length === 0 ||
        [
          account.name,
          account.code,
          account.contactName,
          account.email,
          account.address.city,
          account.address.region,
          account.displayCategory,
        ].some((value) => value.toLocaleLowerCase().includes(normalizedQuery))
      const matchesStatus =
        statusFilter === 'All accounts' || account.status === statusFilter
      return matchesQuery && matchesStatus
    })
    .sort((first, second) => {
      const firstValue = sortValue(first, sortField)
      const secondValue = sortValue(second, sortField)
      return firstValue.localeCompare(secondValue) * (sortAscending ? 1 : -1)
    })

  const activeCount = accounts.filter(
    (account) => account.status === 'Active',
  ).length
  const onHoldCount = accounts.length - activeCount
  const title = isCustomer ? 'Customers' : 'Vendors'
  const description = isCustomer
    ? 'The people and businesses that keep your shelves moving.'
    : 'The partners behind every reliable delivery.'
  const categoryLabel = isCustomer ? 'Segment' : 'Category'

  function changeSort(field: SortField) {
    if (field === sortField) {
      setSortAscending((ascending) => !ascending)
      return
    }
    setSortField(field)
    setSortAscending(true)
  }

  function handleSearchChange(value: string) {
    setQuery(value)
  }

  return (
    <div className={cx('directory-page')}>
      <Box sx={sharedPageHeadingSx}>
        <Box>
          <Typography component="p" sx={sharedPageKickerSx}>
            Business directory
          </Typography>
          <Typography component="h1" sx={sharedPageTitleSx}>
            {title}
          </Typography>
          <Typography
            component="p"
            sx={{
              ...sharedPageDescriptionSx,
              maxWidth: { xs: 270, sm: 'none' },
            }}
          >
            {description}
          </Typography>
        </Box>
        <Box sx={sharedRecordCountSx}>
          <Box component="span" sx={sharedRecordCountIconSx}>
            <Users aria-hidden="true" size={18} />
          </Box>
          <span>
            <strong>{accounts.length}</strong> records
          </span>
        </Box>
      </Box>

      <div
        className={cx('directory-summary')}
        aria-label={`${title} account totals`}
      >
        <div className={cx('summary-item')}>
          <span className={cx('summary-value')}>{accounts.length}</span>
          <span className={cx('summary-label')}>Total accounts</span>
        </div>
        <div className={cx('summary-item')}>
          <span className={cx('summary-value')}>{activeCount}</span>
          <span className={cx('summary-label')}>Active</span>
        </div>
        <div className={cx('summary-item')}>
          <span className={cx('summary-value')}>{onHoldCount}</span>
          <span className={cx('summary-label')}>On hold</span>
        </div>
        <div className={cx('summary-aside')}>Across the Northwest network</div>
      </div>

      <Box
        component="section"
        sx={sharedDirectoryPanelSx}
        aria-label={`${title} directory`}
      >
        <Box sx={sharedDirectoryToolbarSx}>
          <TextField
            sx={sharedSearchSx}
            fullWidth
            onChange={(event) => handleSearchChange(event.target.value)}
            placeholder="Search name, contact, city or account ID"
            size="small"
            value={query}
            slotProps={{
              htmlInput: {
                'aria-label': `Search ${title.toLocaleLowerCase()}`,
              },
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
                      onClick={() => handleSearchChange('')}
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
            <InputLabel id="status-filter-label">Status</InputLabel>
            <Select
              id="status-filter"
              label="Status"
              labelId="status-filter-label"
              onChange={(event) => {
                if (isStatusFilter(event.target.value)) {
                  setStatusFilter(event.target.value)
                }
              }}
              value={statusFilter}
            >
              <MenuItem value="All accounts">All accounts</MenuItem>
              <MenuItem value="Active">Active</MenuItem>
              <MenuItem value="On hold">On hold</MenuItem>
            </Select>
          </FormControl>
        </Box>

        <TableContainer sx={{ overflowX: 'auto' }}>
          <Table
            aria-label={`${title} records`}
            sx={sharedTableSx({ xs: 690, sm: 760 })}
          >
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
                    Account
                  </TableSortLabel>
                </TableCell>
                <TableCell>
                  <TableSortLabel
                    active={sortField === 'city'}
                    direction={
                      sortField === 'city' && !sortAscending ? 'desc' : 'asc'
                    }
                    onClick={() => changeSort('city')}
                  >
                    Location
                  </TableSortLabel>
                </TableCell>
                <TableCell>{categoryLabel}</TableCell>
                <TableCell>
                  {isCustomer ? 'Annual spend' : 'YTD spend'}
                </TableCell>
                <TableCell>
                  <TableSortLabel
                    active={sortField === 'status'}
                    direction={
                      sortField === 'status' && !sortAscending ? 'desc' : 'asc'
                    }
                    onClick={() => changeSort('status')}
                  >
                    Status
                  </TableSortLabel>
                </TableCell>
                <TableCell aria-label="Open record" />
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredAccounts.map((account) => (
                <TableRow hover key={account.id}>
                  <TableCell>
                    <RouterLink
                      className={`${cx('account-link')} ${sharedRecordStyles['record-link']}`}
                      to={`/${kind}/${account.id}`}
                    >
                      <span className={sharedRecordStyles['record-name']}>
                        {account.name}
                      </span>
                      <span className={cx('account-subline')}>
                        <span className={cx('account-code')}>
                          {account.code}
                        </span>
                        <span className={cx('account-contact')}>
                          {account.contactName}
                        </span>
                      </span>
                    </RouterLink>
                  </TableCell>
                  <TableCell>
                    <span className={cx('location-primary')}>
                      {account.address.city}
                    </span>
                    <span className={cx('location-secondary')}>
                      {account.address.region}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className={cx('classification-text')}>
                      {account.displayCategory}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className={cx('amount-value')}>
                      {currency.format(account.displaySpend)}
                    </span>
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={account.status} />
                  </TableCell>
                  <TableCell>
                    <RouterLink
                      aria-label={`View ${account.name}`}
                      className={cx('row-action')}
                      to={`/${kind}/${account.id}`}
                    >
                      <ArrowUpRight aria-hidden="true" size={16} />
                    </RouterLink>
                  </TableCell>
                </TableRow>
              ))}
              {filteredAccounts.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    sx={{ height: 235, textAlign: 'center' }}
                  >
                    <div className={cx('empty-state')}>
                      <span className={cx('empty-state-icon')}>
                        <Search aria-hidden="true" size={20} />
                      </span>
                      <strong>No matching accounts</strong>
                      <span>
                        Try a different search or clear the status filter.
                      </span>
                      <button
                        className={cx('reset-filters')}
                        onClick={() => {
                          setQuery('')
                          setStatusFilter('All accounts')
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
            Showing <strong>{filteredAccounts.length}</strong> of{' '}
            <strong>{accounts.length}</strong> {title.toLocaleLowerCase()}
          </span>
          <span>Values shown in USD</span>
        </Box>
      </Box>
    </div>
  )
}

function isStatusFilter(value: string): value is StatusFilter {
  return value === 'All accounts' || value === 'Active' || value === 'On hold'
}

function sortValue(account: AccountBase, field: SortField) {
  if (field === 'city') {
    return account.address.city.toLocaleLowerCase()
  }
  return account[field].toLocaleLowerCase()
}
