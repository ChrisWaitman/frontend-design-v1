export type InvoiceKind = 'customer-sales' | 'vendor'
export type InvoiceStatus = 'Draft' | 'Issued' | 'Paid' | 'Under review'

export interface InvoiceBase {
  id: string
  number: string
  accountId: string
  accountName: string
  issuedOn: string
  dueOn: string
  amount: number
  currency: 'USD'
  status: InvoiceStatus
}

export interface CustomerSalesInvoice extends InvoiceBase {
  kind: 'customer-sales'
}

export interface VendorInvoice extends InvoiceBase {
  kind: 'vendor'
}

export type InvoiceRecord = CustomerSalesInvoice | VendorInvoice
