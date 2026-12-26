import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { DirectoryPage } from '../DirectoryPage'
import { customerSalesInvoices } from '../data/invoices'

describe('invoice directories', () => {
  it('searches customer sales invoices by invoice number', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <DirectoryPage kind="customer-sales" />
      </MemoryRouter>,
    )

    await user.type(
      screen.getByRole('textbox', {
        name: 'Search customer sales invoices',
      }),
      customerSalesInvoices[0].number,
    )

    const table = screen.getByRole('table', {
      name: 'Customer Sales Invoices',
    })
    expect(
      within(table).getByRole('row', {
        name: new RegExp(customerSalesInvoices[0].number),
      }),
    ).toBeVisible()
    expect(within(table).getAllByRole('row')).toHaveLength(2)
  })

  it('shows vendor records and their vendor invoice routes', () => {
    render(
      <MemoryRouter>
        <DirectoryPage kind="vendor" />
      </MemoryRouter>,
    )

    const table = screen.getByRole('table', { name: 'Vendor Invoices' })
    expect(
      within(table).getByRole('link', { name: 'View invoice VI-2025-0920' }),
    ).toHaveAttribute(
      'href',
      '/invoicing/vendor-invoices/vi-evergreen-2025-0920',
    )
    const invoiceRow = within(table).getByRole('row', {
      name: /VI-2025-0920/,
    })
    expect(
      within(invoiceRow).getByRole('link', {
        name: 'Evergreen Growers Co-op',
      }),
    ).toHaveAttribute('href', '/vendors/evergreen-growers')
  })
})
