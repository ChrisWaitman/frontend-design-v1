import { useState } from 'react'
import {
  Box,
  InputAdornment,
  Paper,
  TextField,
  Typography,
} from '@mui/material'
import { FileText, Search } from 'lucide-react'
import {
  sharedDirectoryToolbarSx,
  sharedPageDescriptionSx,
  sharedPageHeadingSx,
  sharedPageKickerSx,
  sharedPageTitleSx,
  sharedDirectoryPanelSx,
  sharedRecordCountIconSx,
  sharedRecordCountSx,
  sharedSearchSx,
  sharedTableFooterSx,
} from '../../components/sharedSx'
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
      <Box sx={sharedPageHeadingSx}>
        <Box>
          <Typography component="p" sx={sharedPageKickerSx}>
            Invoicing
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
            {isCustomerSales
              ? 'Review sales invoices issued to customers.'
              : 'Review invoices received from vendors.'}
          </Typography>
        </Box>
        <Box sx={sharedRecordCountSx}>
          <Box component="span" sx={sharedRecordCountIconSx}>
            <FileText aria-hidden="true" size={17} />
          </Box>
          <span>
            <strong>{invoices.length}</strong> invoices
          </span>
        </Box>
      </Box>

      <Paper variant="outlined" sx={sharedDirectoryPanelSx}>
        <Box sx={sharedDirectoryToolbarSx}>
          <TextField
            fullWidth
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search invoice, account or status"
            size="small"
            value={query}
            sx={sharedSearchSx}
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
        <Box component="p" sx={{ ...sharedTableFooterSx, m: 0, py: 1.5 }}>
          Amounts shown in USD
        </Box>
      </Paper>
    </div>
  )
}
