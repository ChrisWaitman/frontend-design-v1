import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { customers } from '../data/accounts'
import { DirectoryPage } from '../DirectoryPage'

function renderDirectory() {
  return render(
    <MemoryRouter>
      <DirectoryPage kind="customers" />
    </MemoryRouter>,
  )
}

describe('customer directory', () => {
  it('searches accounts by name', async () => {
    const user = userEvent.setup()
    renderDirectory()
    const target = customers[0]

    await user.type(
      screen.getByRole('textbox', { name: 'Search customers' }),
      target.name,
    )

    expect(
      within(
        screen.getByRole('table', { name: 'Customers records' }),
      ).getByRole('row', { name: new RegExp(target.name) }),
    ).toBeVisible()
    expect(
      within(
        screen.getByRole('table', { name: 'Customers records' }),
      ).getAllByRole('row'),
    ).toHaveLength(2)
  })

  it('filters accounts by status', async () => {
    const user = userEvent.setup()
    renderDirectory()
    const onHoldCustomers = customers.filter(
      (customer) => customer.status === 'On hold',
    )

    await user.click(screen.getByRole('combobox', { name: 'Status' }))
    await user.click(screen.getByRole('option', { name: 'On hold' }))

    const table = screen.getByRole('table', { name: 'Customers records' })
    const rows = within(table).getAllByRole('row')
    expect(rows).toHaveLength(onHoldCustomers.length + 1)
    for (const customer of onHoldCustomers) {
      expect(
        within(table).getByRole('row', { name: new RegExp(customer.name) }),
      ).toBeVisible()
    }
  })
})
