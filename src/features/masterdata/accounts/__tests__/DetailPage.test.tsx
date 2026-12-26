import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { customers, vendors } from '../data/accounts'
import { DetailPage } from '../DetailPage'
import { deliveryAddresses } from '../../delivery-addresses/data/deliveryAddresses'
import { customerSalesInvoices, vendorInvoices } from '../../../invoicing'

describe('account detail', () => {
  it('shows only delivery addresses linked to the account', async () => {
    const user = userEvent.setup()
    const account = customers[0]
    const linkedAddresses = deliveryAddresses.filter(
      (address) =>
        address.accountType === 'customer' && address.accountId === account.id,
    )

    render(
      <MemoryRouter initialEntries={[`/customers/${account.id}`]}>
        <Routes>
          <Route
            path="/customers/:id"
            element={<DetailPage kind="customers" />}
          />
        </Routes>
      </MemoryRouter>,
    )

    await user.click(screen.getByRole('tab', { name: /Delivery addresses/ }))

    const table = screen.getByRole('table', {
      name: 'Linked delivery addresses',
    })
    const rows = within(table).getAllByRole('row')
    expect(rows).toHaveLength(linkedAddresses.length + 1)
    for (const address of linkedAddresses) {
      const row = within(table).getByRole('row', {
        name: new RegExp(address.name),
      })
      for (const link of within(row).getAllByRole('link')) {
        expect(link).toHaveAttribute(
          'href',
          `/delivery-addresses/${address.id}`,
        )
      }
    }
  })

  it('shows only sales invoices linked to the customer', async () => {
    const user = userEvent.setup()
    const account = customers[0]
    const linkedInvoices = customerSalesInvoices.filter(
      (invoice) => invoice.accountId === account.id,
    )

    render(
      <MemoryRouter initialEntries={[`/customers/${account.id}`]}>
        <Routes>
          <Route
            path="/customers/:id"
            element={<DetailPage kind="customers" />}
          />
        </Routes>
      </MemoryRouter>,
    )

    await user.click(screen.getByRole('tab', { name: /Invoicing/ }))

    const table = screen.getByRole('table', {
      name: `Invoices for ${account.name}`,
    })
    expect(within(table).getAllByRole('row')).toHaveLength(
      linkedInvoices.length + 1,
    )
    expect(
      within(table).queryByRole('row', { name: /Northline Market/ }),
    ).not.toBeInTheDocument()
    for (const invoice of linkedInvoices) {
      expect(
        within(table).getByRole('link', {
          name: `View invoice ${invoice.number}`,
        }),
      ).toHaveAttribute(
        'href',
        `/invoicing/customer-sales-invoices/${invoice.id}`,
      )
    }
  })

  it('shows only vendor invoices linked to the vendor', async () => {
    const user = userEvent.setup()
    const account = vendors[0]
    const linkedInvoices = vendorInvoices.filter(
      (invoice) => invoice.accountId === account.id,
    )

    render(
      <MemoryRouter initialEntries={[`/vendors/${account.id}`]}>
        <Routes>
          <Route path="/vendors/:id" element={<DetailPage kind="vendors" />} />
        </Routes>
      </MemoryRouter>,
    )

    await user.click(screen.getByRole('tab', { name: /Invoicing/ }))

    const table = screen.getByRole('table', {
      name: `Invoices for ${account.name}`,
    })
    expect(within(table).getAllByRole('row')).toHaveLength(
      linkedInvoices.length + 1,
    )
    expect(
      within(table).queryByRole('row', { name: /Shoreline Paper/ }),
    ).not.toBeInTheDocument()
    for (const invoice of linkedInvoices) {
      expect(
        within(table).getByRole('link', {
          name: `View invoice ${invoice.number}`,
        }),
      ).toHaveAttribute('href', `/invoicing/vendor-invoices/${invoice.id}`)
    }
  })

  it('shows a useful not-found state for an unknown account', () => {
    render(
      <MemoryRouter initialEntries={['/customers/unknown-account']}>
        <Routes>
          <Route
            path="/customers/:id"
            element={<DetailPage kind="customers" />}
          />
        </Routes>
      </MemoryRouter>,
    )

    expect(
      screen.getByRole('heading', { name: 'Account not found' }),
    ).toBeVisible()
  })
})
