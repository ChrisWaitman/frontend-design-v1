import { render, screen, within } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import {
  deliveryAddresses,
  getDeliveryAddressOwner,
} from '../data/deliveryAddresses'
import { DeliveryAddressDirectoryPage } from '../DirectoryPage'
import { DeliveryAddressDetailPage } from '../DetailPage'

describe('delivery address directory', () => {
  it('links each location to its owning account', () => {
    render(
      <MemoryRouter>
        <DeliveryAddressDirectoryPage />
      </MemoryRouter>,
    )

    const target = deliveryAddresses[0]
    const owner = getDeliveryAddressOwner(target)
    const table = screen.getByRole('table', {
      name: 'Delivery address records',
    })
    const row = within(table).getByRole('row', {
      name: new RegExp(target.name),
    })

    expect(
      within(row).getByRole('link', { name: new RegExp(owner.account.name) }),
    ).toHaveAttribute('href', owner.path)
  })

  it('shows a not-found state for an unknown delivery address', () => {
    render(
      <MemoryRouter initialEntries={['/delivery-addresses/unknown-address']}>
        <Routes>
          <Route
            path="/delivery-addresses/:id"
            element={<DeliveryAddressDetailPage />}
          />
        </Routes>
      </MemoryRouter>,
    )

    expect(
      screen.getByRole('heading', { name: 'Delivery address not found' }),
    ).toBeVisible()
  })
})
