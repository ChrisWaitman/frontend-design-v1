export type AccountStatus = 'Active' | 'On hold'
export type AccountType = 'customer' | 'vendor'
export type DirectoryKind = 'customers' | 'vendors'

export interface Address {
  street: string
  city: string
  region: string
  postalCode: string
  country: string
}

export interface AccountBase {
  id: string
  code: string
  name: string
  status: AccountStatus
  contactName: string
  email: string
  phone: string
  website: string
  address: Address
  paymentTerms: string
  createdAt: string
  lastActivity: string
}

export interface Customer extends AccountBase {
  segment: string
  annualSpend: number
  outstandingBalance: number
  openOrders: number
}

export interface Vendor extends AccountBase {
  category: string
  spendYearToDate: number
  leadTimeDays: number
  activeSkus: number
}

export interface DeliveryAddress {
  id: string
  code: string
  name: string
  accountType: AccountType
  accountId: string
  contactName: string
  phone: string
  address: Address
  instructions: string
}
