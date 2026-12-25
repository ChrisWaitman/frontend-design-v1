import deliveryAddressRecords from './deliveryaddresses.json'
import { customers, vendors } from '../../accounts/data/accounts'
import type {
  AccountType,
  Address,
  Customer,
  DeliveryAddress,
  Vendor,
} from '../../types'

type Guard<T> = (value: unknown) => value is T

export type DeliveryAddressOwner =
  | { accountType: 'customer'; account: Customer; path: string }
  | { accountType: 'vendor'; account: Vendor; path: string }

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

function isDeliveryAddress(value: unknown): value is DeliveryAddress {
  return (
    isRecord(value) &&
    typeof value.id === 'string' &&
    typeof value.code === 'string' &&
    typeof value.name === 'string' &&
    (value.accountType === 'customer' || value.accountType === 'vendor') &&
    typeof value.accountId === 'string' &&
    typeof value.contactName === 'string' &&
    typeof value.phone === 'string' &&
    isAddress(value.address) &&
    typeof value.instructions === 'string'
  )
}

function isArrayOf<T>(value: unknown, guard: Guard<T>): value is T[] {
  return Array.isArray(value) && value.every(guard)
}

export function parseDeliveryAddresses(value: unknown): DeliveryAddress[] {
  if (!isArrayOf(value, isDeliveryAddress)) {
    throw new Error(
      'The delivery address JSON data does not match its expected shape.',
    )
  }

  const ids = new Set<string>()
  const codes = new Set<string>()
  for (const deliveryAddress of value) {
    if (ids.has(deliveryAddress.id) || codes.has(deliveryAddress.code)) {
      throw new Error(
        `Duplicate delivery address ID or code: ${deliveryAddress.code}.`,
      )
    }
    ids.add(deliveryAddress.id)
    codes.add(deliveryAddress.code)
    assertOwnerExists(deliveryAddress.accountType, deliveryAddress.accountId)
  }

  return value
}

function assertOwnerExists(accountType: AccountType, accountId: string) {
  const exists =
    accountType === 'customer'
      ? customers.some((customer) => customer.id === accountId)
      : vendors.some((vendor) => vendor.id === accountId)

  if (!exists) {
    throw new Error(
      `Delivery address references an unknown ${accountType} account: ${accountId}.`,
    )
  }
}

export function getDeliveryAddressOwner(
  deliveryAddress: DeliveryAddress,
): DeliveryAddressOwner {
  if (deliveryAddress.accountType === 'customer') {
    const account = customers.find(
      (customer) => customer.id === deliveryAddress.accountId,
    )
    if (!account) {
      throw new Error(
        `Delivery address references an unknown customer account: ${deliveryAddress.accountId}.`,
      )
    }
    return {
      accountType: 'customer',
      account,
      path: `/customers/${account.id}`,
    }
  }

  const account = vendors.find(
    (vendor) => vendor.id === deliveryAddress.accountId,
  )
  if (!account) {
    throw new Error(
      `Delivery address references an unknown vendor account: ${deliveryAddress.accountId}.`,
    )
  }
  return {
    accountType: 'vendor',
    account,
    path: `/vendors/${account.id}`,
  }
}

export const deliveryAddresses = parseDeliveryAddresses(deliveryAddressRecords)
