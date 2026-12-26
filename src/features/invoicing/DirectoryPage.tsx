import { useState } from 'react'
import {
  Box,
  InputAdornment,
  Paper,
  TextField,
  Typography,
} from '@mui/material'
import { FileText, Search } from 'lucide-react'
import { InvoiceList } from './InvoiceList'
import { customerSalesInvoices, vendorInvoices } from './data/invoices'
import type { InvoiceKind, InvoiceRecord } from './types'

interface DirectoryPageProps {
  kind: InvoiceKind
}

const invoiceRecords: Record<InvoiceKind, InvoiceRecord[]> = {
  'customer-sales': customerSalesInvoices,
  vendor: vendorInvoices,
}

export function DirectoryPage({ kind }: DirectoryPageProps) {
  const isCustomerSales = kind === 'customer-sales'
  const title = isCustomerSales ? 'Customer Sales Invoices' : 'Vendor Invoices'
  const invoices = invoiceRecords[kind]
  const [query, setQuery] = useState('')
  const normalizedQuery = query.trim().toLocaleLowerCase()
  const filteredInvoices = invoices.filter((invoice) =>
    [invoice.number, invoice.accountName, invoice.status].some((value) =>
      value.toLocaleLowerCase().includes(normalizedQuery),
    ),
  )

  return (
    <div>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: 3,
          mb: 3,
        }}
      >
        <Box>
          <Typography
            component="p"
            sx={{
              mb: 0.875,
              color: 'primary.main',
              fontSize: 11,
              fontWeight: 750,
              letterSpacing: '0.25px',
            }}
          >
            Invoicing
          </Typography>
          <Typography
            component="h1"
            sx={{
              m: 0,
              color: 'text.primary',
              fontSize: { xs: 29, sm: 'clamp(28px, 3vw, 35px)' },
              fontWeight: 650,
              letterSpacing: '-1.3px',
              lineHeight: 1.15,
            }}
          >
            {title}
          </Typography>
          <Typography
            component="p"
            sx={{ mt: 1, mb: 0, color: 'text.secondary', fontSize: 13 }}
          >
            {isCustomerSales
              ? 'Review sales invoices issued to customers.'
              : 'Review invoices received from vendors.'}
          </Typography>
        </Box>
        <Paper
          variant="outlined"
          sx={{
            display: { xs: 'none', sm: 'flex' },
            alignItems: 'center',
            gap: 1,
            px: 1.5,
            py: 1,
            color: 'text.secondary',
            fontSize: 12,
          }}
        >
          <FileText aria-hidden="true" size={17} />
          <span>{invoices.length} invoices</span>
        </Paper>
      </Box>

      <Paper
        variant="outlined"
        sx={{
          overflow: 'hidden',
          borderColor: 'divider',
          borderRadius: 1,
          bgcolor: 'background.paper',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
            p: 2,
          }}
        >
          <TextField
            fullWidth
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search invoice, account or status"
            size="small"
            value={query}
            sx={{
              maxWidth: { xs: 'none', sm: 410 },
              '& .MuiOutlinedInput-root': { fontSize: 12 },
            }}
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
              },
            }}
          />
          <Typography
            component="span"
            sx={{
              flex: '0 0 auto',
              color: 'text.secondary',
              fontSize: 11,
            }}
          >
            {filteredInvoices.length} of {invoices.length}
          </Typography>
        </Box>
        <InvoiceList invoices={filteredInvoices} ariaLabel={title} />
        <Typography
          component="p"
          sx={{
            m: 0,
            px: 2,
            py: 1.5,
            color: 'text.secondary',
            borderTop: 1,
            borderColor: 'divider',
            fontSize: 10,
          }}
        >
          Amounts shown in USD
        </Typography>
      </Paper>
    </div>
  )
}
