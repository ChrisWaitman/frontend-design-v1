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
import { ArrowUpRight, Search, Users, X } from 'lucide-react'
import { Link as RouterLink } from 'react-router-dom'
import { customers, vendors } from '../data/accounts'
import type {
  AccountBase,
  AccountStatus,
  DirectoryKind,
} from '../types/masterdata'
import StatusBadge from '../components/StatusBadge'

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

function DirectoryPage({ kind }: DirectoryPageProps) {
  const isCustomer = kind === 'customers'
  const accounts = directoryAccounts[kind]
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All accounts')
  const [sortField, setSortField] = useState<SortField>('name')
  const [sortAscending, setSortAscending] = useState(true)

  const filteredAccounts = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase()
    return accounts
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
  }, [accounts, query, sortAscending, sortField, statusFilter])

  const activeCount = accounts.filter((account) => account.status === 'Active').length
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
    <div className="directory-page">
      <div className="page-heading">
        <div>
          <Typography component="p" className="section-kicker">Business directory</Typography>
          <Typography component="h1" className="page-title">{title}</Typography>
          <Typography component="p" className="page-description">
            {description}
          </Typography>
        </div>
        <div className="record-count">
          <span className="record-count-icon"><Users aria-hidden="true" size={18} /></span>
          <span><strong>{accounts.length}</strong> records</span>
        </div>
      </div>

      <div className="directory-summary" aria-label={`${title} account totals`}>
        <div className="summary-item">
          <span className="summary-value">{accounts.length}</span>
          <span className="summary-label">Total accounts</span>
        </div>
        <div className="summary-item">
          <span className="summary-value">{activeCount}</span>
          <span className="summary-label">Active</span>
        </div>
        <div className="summary-item">
          <span className="summary-value">{onHoldCount}</span>
          <span className="summary-label">On hold</span>
        </div>
        <div className="summary-aside">Across the Northwest network</div>
      </div>

      <section className="directory-panel" aria-label={`${title} directory`}>
        <div className="directory-toolbar">
          <TextField
            className="search-field"
            fullWidth
            onChange={(event) => handleSearchChange(event.target.value)}
            placeholder="Search name, contact, city or account ID"
            size="small"
            value={query}
            slotProps={{
              htmlInput: { 'aria-label': `Search ${title.toLocaleLowerCase()}` },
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

          <FormControl className="filter-control" size="small">
            <InputLabel id="status-filter-label">Status</InputLabel>
            <Select
              id="status-filter"
              label="Status"
              labelId="status-filter-label"
              onChange={(event) =>
                setStatusFilter(event.target.value as StatusFilter)
              }
              value={statusFilter}
            >
              <MenuItem value="All accounts">All accounts</MenuItem>
              <MenuItem value="Active">Active</MenuItem>
              <MenuItem value="On hold">On hold</MenuItem>
            </Select>
          </FormControl>
        </div>

        <TableContainer className="directory-table-wrap">
          <Table aria-label={`${title} records`} className="directory-table">
            <TableHead>
              <TableRow>
                <TableCell>
                  <TableSortLabel
                    active={sortField === 'name'}
                    direction={sortField === 'name' && !sortAscending ? 'desc' : 'asc'}
                    onClick={() => changeSort('name')}
                  >
                    Account
                  </TableSortLabel>
                </TableCell>
                <TableCell>
                  <TableSortLabel
                    active={sortField === 'city'}
                    direction={sortField === 'city' && !sortAscending ? 'desc' : 'asc'}
                    onClick={() => changeSort('city')}
                  >
                    Location
                  </TableSortLabel>
                </TableCell>
                <TableCell>{categoryLabel}</TableCell>
                <TableCell>{isCustomer ? 'Annual spend' : 'YTD spend'}</TableCell>
                <TableCell>
                  <TableSortLabel
                    active={sortField === 'status'}
                    direction={sortField === 'status' && !sortAscending ? 'desc' : 'asc'}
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
                      className="account-link"
                      to={`/${kind}/${account.id}`}
                    >
                      <span className="account-name">{account.name}</span>
                      <span className="account-subline">
                        <span className="account-code">{account.code}</span>
                        <span className="account-contact">{account.contactName}</span>
                      </span>
                    </RouterLink>
                  </TableCell>
                  <TableCell>
                    <span className="location-primary">{account.address.city}</span>
                    <span className="location-secondary">{account.address.region}</span>
                  </TableCell>
                  <TableCell>
                    <span className="classification-text">{account.displayCategory}</span>
                  </TableCell>
                  <TableCell>
                    <span className="amount-value">{currency.format(account.displaySpend)}</span>
                  </TableCell>
                  <TableCell><StatusBadge status={account.status} /></TableCell>
                  <TableCell>
                    <RouterLink
                      aria-label={`View ${account.name}`}
                      className="row-action"
                      to={`/${kind}/${account.id}`}
                    >
                      <ArrowUpRight aria-hidden="true" size={16} />
                    </RouterLink>
                  </TableCell>
                </TableRow>
              ))}
              {filteredAccounts.length === 0 && (
                <TableRow>
                  <TableCell className="empty-table-cell" colSpan={6}>
                    <div className="empty-state">
                      <span className="empty-state-icon"><Search aria-hidden="true" size={20} /></span>
                      <strong>No matching accounts</strong>
                      <span>Try a different search or clear the status filter.</span>
                      <button
                        className="reset-filters"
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

        <div className="table-footer">
          <span>
            Showing <strong>{filteredAccounts.length}</strong> of{' '}
            <strong>{accounts.length}</strong> {title.toLocaleLowerCase()}
          </span>
          <span>Values shown in USD</span>
        </div>
      </section>
    </div>
  )
}

function sortValue(account: AccountBase, field: SortField) {
  if (field === 'city') {
    return account.address.city.toLocaleLowerCase()
  }
  return account[field].toLocaleLowerCase()
}

export default DirectoryPage
