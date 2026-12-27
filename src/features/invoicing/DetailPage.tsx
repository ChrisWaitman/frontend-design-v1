import { Box, Button, Chip, Paper, Typography } from '@mui/material'
import { ArrowLeft, CalendarDays, FileText } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link as RouterLink, useParams } from 'react-router-dom'
import {
  sharedBackButtonSx,
  sharedDetailHeadingSx,
  sharedDetailPropertyGridSx,
  sharedDetailPropertyLabelSx,
  sharedDetailPropertySx,
  sharedDetailPropertyValueSx,
  sharedDetailSectionSx,
  sharedDetailSectionHeadingSx,
  sharedDetailTitleSx,
  sharedPageDescriptionSx,
  sharedPageKickerSx,
  sharedPanelSx,
  sharedSectionIconSx,
  sharedSectionTitleSx,
  sharedStatusChipSx,
} from '../../components/sharedSx'
import { customerSalesInvoices, vendorInvoices } from './data/invoices'
import type { InvoiceKind, InvoiceRecord } from './types'
import { formatDate } from './utils'

interface DetailPageProps {
  kind: InvoiceKind
}

const currencyFormat = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

const invoiceRecords: Record<InvoiceKind, InvoiceRecord[]> = {
  'customer-sales': customerSalesInvoices,
  vendor: vendorInvoices,
}

export function DetailPage({ kind }: DetailPageProps) {
  const { id } = useParams()
  const isCustomerSales = kind === 'customer-sales'
  const invoice = invoiceRecords[kind].find((record) => record.id === id)
  const collectionPath = isCustomerSales
    ? '/invoicing/customer-sales-invoices'
    : '/invoicing/vendor-invoices'

  if (!invoice) {
    return (
      <Box component="section" sx={{ ...sharedPanelSx, p: 3 }}>
        <Button
          component={RouterLink}
          startIcon={<ArrowLeft aria-hidden="true" size={16} />}
          sx={{ ...sharedBackButtonSx, mb: 2 }}
          to={collectionPath}
        >
          Back to invoices
        </Button>
        <Typography component="h1" sx={sharedDetailTitleSx}>
          Invoice not found
        </Typography>
        <Typography component="p" sx={sharedPageDescriptionSx}>
          This invoice is not in the example dataset.
        </Typography>
      </Box>
    )
  }

  const accountPath = `/${isCustomerSales ? 'customers' : 'vendors'}/${invoice.accountId}`

  return (
    <div>
      <Button
        component={RouterLink}
        startIcon={<ArrowLeft aria-hidden="true" size={16} />}
        sx={sharedBackButtonSx}
        to={collectionPath}
      >
        Back to{' '}
        {isCustomerSales ? 'customer sales invoices' : 'vendor invoices'}
      </Button>

      <Box sx={sharedDetailHeadingSx}>
        <Box>
          <Typography component="p" sx={sharedPageKickerSx}>
            {isCustomerSales ? 'Customer Sales Invoice' : 'Vendor Invoice'}
          </Typography>
          <Typography component="h1" sx={sharedDetailTitleSx}>
            {invoice.number}
          </Typography>
        </Box>
        <Chip
          label={invoice.status}
          size="small"
          sx={{
            ...sharedStatusChipSx,
            bgcolor: 'background.default',
            color: 'text.secondary',
          }}
        />
      </Box>

      <Paper
        variant="outlined"
        sx={{
          ...sharedDetailSectionSx,
          maxWidth: 800,
        }}
      >
        <Box sx={sharedDetailSectionHeadingSx}>
          <Box component="span" sx={sharedSectionIconSx}>
            <FileText aria-hidden="true" size={17} />
          </Box>
          <Typography component="h2" sx={sharedSectionTitleSx}>
            Invoice details
          </Typography>
        </Box>
        <Box sx={sharedDetailPropertyGridSx}>
          <DetailProperty label={isCustomerSales ? 'Customer' : 'Vendor'}>
            <Box
              component={RouterLink}
              to={accountPath}
              sx={{ color: 'inherit', textDecoration: 'underline' }}
            >
              {invoice.accountName}
            </Box>
          </DetailProperty>
          <DetailProperty label="Invoice number">
            {invoice.number}
          </DetailProperty>
          <DetailProperty label="Issued date">
            <Box
              component="span"
              sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75 }}
            >
              <CalendarDays aria-hidden="true" size={14} />
              {formatDate(invoice.issuedOn)}
            </Box>
          </DetailProperty>
          <DetailProperty label="Due date">
            {formatDate(invoice.dueOn)}
          </DetailProperty>
          <DetailProperty label="Status">{invoice.status}</DetailProperty>
          <DetailProperty label="Amount">
            {currencyFormat.format(invoice.amount)}
          </DetailProperty>
        </Box>
      </Paper>
    </div>
  )
}

interface DetailPropertyProps {
  label: string
  children: ReactNode
}

function DetailProperty({ label, children }: DetailPropertyProps) {
  return (
    <Box sx={sharedDetailPropertySx}>
      <Typography component="p" sx={sharedDetailPropertyLabelSx}>
        {label}
      </Typography>
      <Typography component="div" sx={sharedDetailPropertyValueSx}>
        {children}
      </Typography>
    </Box>
  )
}
