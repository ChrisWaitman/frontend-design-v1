import { Box, Button, Chip, Paper, Typography } from '@mui/material'
import { ArrowLeft, CalendarDays, FileText } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link as RouterLink, useParams } from 'react-router-dom'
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
      <section>
        <Button
          component={RouterLink}
          startIcon={<ArrowLeft aria-hidden="true" size={16} />}
          sx={{ mb: 2, color: 'text.secondary', textTransform: 'none' }}
          to={collectionPath}
        >
          Back to invoices
        </Button>
        <Typography component="h1" sx={{ fontSize: 28, fontWeight: 650 }}>
          Invoice not found
        </Typography>
        <Typography component="p" sx={{ color: 'text.secondary' }}>
          This invoice is not in the example dataset.
        </Typography>
      </section>
    )
  }

  const accountPath = `/${isCustomerSales ? 'customers' : 'vendors'}/${invoice.accountId}`

  return (
    <div>
      <Button
        component={RouterLink}
        startIcon={<ArrowLeft aria-hidden="true" size={16} />}
        sx={{
          mb: 2.5,
          ml: -1,
          color: 'text.secondary',
          fontSize: 11,
          textTransform: 'none',
        }}
        to={collectionPath}
      >
        Back to{' '}
        {isCustomerSales ? 'customer sales invoices' : 'vendor invoices'}
      </Button>

      <Box
        sx={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: 2,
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
            }}
          >
            {isCustomerSales ? 'Customer Sales Invoice' : 'Vendor Invoice'}
          </Typography>
          <Typography
            component="h1"
            sx={{
              m: 0,
              color: 'text.primary',
              fontSize: { xs: 27, sm: 34 },
              fontWeight: 650,
              letterSpacing: '-1px',
            }}
          >
            {invoice.number}
          </Typography>
        </Box>
        <Chip label={invoice.status} size="small" />
      </Box>

      <Paper
        variant="outlined"
        sx={{
          maxWidth: 800,
          p: { xs: 2, sm: 3 },
          borderColor: 'divider',
          bgcolor: 'background.paper',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
            pb: 2.5,
            borderBottom: 1,
            borderColor: 'divider',
          }}
        >
          <FileText aria-hidden="true" size={20} />
          <Typography
            component="h2"
            sx={{ m: 0, fontSize: 14, fontWeight: 700 }}
          >
            Invoice details
          </Typography>
        </Box>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: 3,
            pt: 3,
          }}
        >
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
    <Box>
      <Typography
        component="p"
        sx={{ m: 0, mb: 0.75, color: 'text.secondary', fontSize: 11 }}
      >
        {label}
      </Typography>
      <Typography
        component="div"
        sx={{ color: 'text.primary', fontSize: 13, fontWeight: 650 }}
      >
        {children}
      </Typography>
    </Box>
  )
}
