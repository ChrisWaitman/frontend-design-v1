import type { InvoiceRecord } from './types'

const dateFormat = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
})

export function getInvoicePath(invoice: InvoiceRecord) {
  const collectionPath =
    invoice.kind === 'customer-sales'
      ? '/invoicing/customer-sales-invoices'
      : '/invoicing/vendor-invoices'
  return `${collectionPath}/${invoice.id}`
}

export function formatDate(value: string) {
  const date = new Date(`${value}T12:00:00`)
  return Number.isNaN(date.getTime()) ? value : dateFormat.format(date)
}
