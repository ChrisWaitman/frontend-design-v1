import { describe, expect, it } from 'vitest'
import {
  deliveryAddresses,
  parseDeliveryAddresses,
} from '../data/deliveryAddresses'

describe('delivery address data', () => {
  it('rejects records that do not match the expected shape', () => {
    expect(() =>
      parseDeliveryAddresses([{ ...deliveryAddresses[0], name: 7 }]),
    ).toThrow('does not match its expected shape')
  })

  it('rejects records linked to an unknown account', () => {
    expect(() =>
      parseDeliveryAddresses([
        { ...deliveryAddresses[0], accountId: 'unknown-account' },
      ]),
    ).toThrow('references an unknown customer account: unknown-account')
  })
})
