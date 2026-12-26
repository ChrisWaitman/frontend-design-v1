import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { DetailPage } from '../DetailPage'

describe('invoice detail', () => {
  it('shows invoice information and its customer link', () => {
    render(
      <MemoryRouter
        initialEntries={[
          '/invoicing/customer-sales-invoices/si-juniper-2025-0918',
        ]}
      >
        <Routes>
          <Route
            path="/invoicing/customer-sales-invoices/:id"
            element={<DetailPage kind="customer-sales" />}
          />
        </Routes>
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: 'SI-2025-0918' })).toBeVisible()
    expect(screen.getByText('Juniper Grocers')).toHaveAttribute(
      'href',
      '/customers/juniper-grocers',
    )
    expect(screen.getByText('$12,480.00')).toBeVisible()
  })

  it('shows a not-found state for an unknown invoice', () => {
    render(
      <MemoryRouter initialEntries={['/invoicing/vendor-invoices/missing']}>
        <Routes>
          <Route
            path="/invoicing/vendor-invoices/:id"
            element={<DetailPage kind="vendor" />}
          />
        </Routes>
      </MemoryRouter>,
    )

    expect(
      screen.getByRole('heading', { name: 'Invoice not found' }),
    ).toBeVisible()
  })
})
