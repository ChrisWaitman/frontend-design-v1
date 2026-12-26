import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import type { InvoiceRecord } from './types'
import { formatDate, getInvoicePath } from './utils'

interface InvoiceListProps {
  invoices: InvoiceRecord[]
  ariaLabel: string
}

const currencyFormat = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

export function InvoiceList({ invoices, ariaLabel }: InvoiceListProps) {
  if (invoices.length === 0) {
    return (
      <Typography
        component="p"
        sx={{ px: 2, py: 4, color: 'text.secondary', textAlign: 'center' }}
      >
        No invoices to display.
      </Typography>
    )
  }

  return (
    <TableContainer sx={{ overflowX: 'auto' }}>
      <Table
        aria-label={ariaLabel}
        sx={{
          minWidth: 720,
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
          '& .MuiTableCell-body': {
            height: 68,
            px: 2,
            py: 1,
            borderBottom: 1,
            borderColor: 'divider',
            fontSize: 12,
          },
          '& .MuiTableBody-root .MuiTableRow-root:last-child .MuiTableCell-body':
            { borderBottom: 0 },
        }}
      >
        <TableHead>
          <TableRow>
            <TableCell>Invoice</TableCell>
            <TableCell>Customer or vendor</TableCell>
            <TableCell>Issued</TableCell>
            <TableCell>Due</TableCell>
            <TableCell>Status</TableCell>
            <TableCell align="right">Amount (USD)</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {invoices.map((invoice) => (
            <TableRow hover key={invoice.id}>
              <TableCell>
                <Box
                  aria-label={`View invoice ${invoice.number}`}
                  component={RouterLink}
                  to={getInvoicePath(invoice)}
                  sx={{
                    display: 'inline',
                    color: 'primary.main',
                    fontSize: 12,
                    fontWeight: 700,
                    textDecoration: 'none',
                    '&:hover': { textDecoration: 'underline' },
                  }}
                >
                  {invoice.number}
                </Box>
              </TableCell>
              <TableCell>
                <Box
                  component={RouterLink}
                  to={`/${invoice.kind === 'customer-sales' ? 'customers' : 'vendors'}/${invoice.accountId}`}
                  sx={{
                    display: 'inline',
                    color: 'text.primary',
                    textDecoration: 'none',
                    '&:hover': { color: 'primary.main' },
                  }}
                >
                  {invoice.accountName}
                </Box>
              </TableCell>
              <TableCell>{formatDate(invoice.issuedOn)}</TableCell>
              <TableCell>{formatDate(invoice.dueOn)}</TableCell>
              <TableCell>{invoice.status}</TableCell>
              <TableCell align="right">
                {currencyFormat.format(invoice.amount)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
