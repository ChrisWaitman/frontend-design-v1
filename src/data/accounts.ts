import customerRecords from './customers.json'
import vendorRecords from './vendors.json'
import type { AccountBase, Address, Customer, Vendor } from '../types/masterdata'

type Guard<T> = (value: unknown) => value is T

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isAddress(value: unknown): value is Address {
  return (
    isRecord(value) &&
    typeof value.street === 'string' &&
    typeof value.city === 'string' &&
    typeof value.region === 'string' &&
    typeof value.postalCode === 'string' &&
    typeof value.country === 'string'
  )
}

function isAccountBase(value: unknown): value is AccountBase {
  return (
    isRecord(value) &&
    typeof value.id === 'string' &&
    typeof value.code === 'string' &&
    typeof value.name === 'string' &&
    (value.status === 'Active' || value.status === 'On hold') &&
    typeof value.contactName === 'string' &&
    typeof value.email === 'string' &&
    typeof value.phone === 'string' &&
    typeof value.website === 'string' &&
    isAddress(value.address) &&
    typeof value.paymentTerms === 'string' &&
    typeof value.createdAt === 'string' &&
    typeof value.lastActivity === 'string'
  )
}

function isCustomer(value: unknown): value is Customer {
  return (
    isRecord(value) &&
    typeof value.segment === 'string' &&
    typeof value.annualSpend === 'number' &&
    Number.isFinite(value.annualSpend) &&
    typeof value.outstandingBalance === 'number' &&
    Number.isFinite(value.outstandingBalance) &&
    typeof value.openOrders === 'number' &&
    Number.isFinite(value.openOrders) &&
    isAccountBase(value)
  )
}

function isVendor(value: unknown): value is Vendor {
  return (
    isRecord(value) &&
    typeof value.category === 'string' &&
    typeof value.spendYearToDate === 'number' &&
    Number.isFinite(value.spendYearToDate) &&
    typeof value.leadTimeDays === 'number' &&
    Number.isFinite(value.leadTimeDays) &&
    typeof value.activeSkus === 'number' &&
    Number.isFinite(value.activeSkus) &&
    isAccountBase(value)
  )
}

function isArrayOf<T>(value: unknown, guard: Guard<T>): value is T[] {
  return Array.isArray(value) && value.every(guard)
}

function parseAccounts<T>(
  value: unknown,
  guard: Guard<T>,
  typeName: string,
): T[] {
  if (!isArrayOf(value, guard)) {
    throw new Error(`The ${typeName} JSON data does not match its expected shape.`)
  }
  return value
}

export const customers = parseAccounts<Customer>(
  customerRecords,
  isCustomer,
  'customer',
)

export const vendors = parseAccounts<Vendor>(
  vendorRecords,
  isVendor,
  'vendor',
)
