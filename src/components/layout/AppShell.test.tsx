import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { AppProviders } from '../../app/providers/AppProviders'
import { AppShell } from './AppShell'

describe('app shell', () => {
  it('remembers the collapsed navigation preference', async () => {
    window.localStorage.clear()
    const user = userEvent.setup()
    const { unmount } = render(
      <MemoryRouter initialEntries={['/customers']}>
        <AppProviders>
          <Routes>
            <Route path="/" element={<AppShell />}>
              <Route
                path="customers"
                element={<p>Customer directory content</p>}
              />
            </Route>
          </Routes>
        </AppProviders>
      </MemoryRouter>,
    )

    await user.click(
      screen.getByRole('button', { name: 'Collapse navigation' }),
    )

    expect(window.localStorage.getItem('harbor-supply-sidebar-collapsed')).toBe(
      'true',
    )
    expect(
      screen.getByRole('button', { name: 'Expand navigation' }),
    ).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByRole('link', { name: 'Customers' })).toBeInTheDocument()

    unmount()
    render(
      <MemoryRouter initialEntries={['/customers']}>
        <AppProviders>
          <Routes>
            <Route path="/" element={<AppShell />}>
              <Route
                path="customers"
                element={<p>Customer directory content</p>}
              />
            </Route>
          </Routes>
        </AppProviders>
      </MemoryRouter>,
    )

    expect(
      screen.getByRole('button', { name: 'Expand navigation' }),
    ).toHaveAttribute('aria-expanded', 'false')
  })

  it('renders navigation and the active route content', () => {
    window.localStorage.clear()
    render(
      <MemoryRouter initialEntries={['/vendors']}>
        <AppProviders>
          <Routes>
            <Route path="/" element={<AppShell />}>
              <Route path="vendors" element={<p>Vendor directory content</p>} />
            </Route>
          </Routes>
        </AppProviders>
      </MemoryRouter>,
    )

    expect(screen.getByRole('link', { name: 'Vendors' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    expect(
      screen.getByRole('link', { name: 'Customer Sales Invoices' }),
    ).toHaveAttribute('href', '/invoicing/customer-sales-invoices')
    expect(screen.getByText('Vendor directory content')).toBeVisible()
  })

  it('lets the demo user change themes and navigate to the account page', async () => {
    window.localStorage.clear()
    const user = userEvent.setup()
    render(
      <MemoryRouter initialEntries={['/customers']}>
        <AppProviders>
          <Routes>
            <Route path="/" element={<AppShell />}>
              <Route path="customers" element={<p>Customer directory</p>} />
            </Route>
          </Routes>
        </AppProviders>
      </MemoryRouter>,
    )

    await user.click(
      screen.getByRole('button', { name: 'Open user menu for Alex Morgan' }),
    )

    expect(
      await screen.findByRole('menuitemradio', { name: 'Catppuccin Mocha' }),
    ).toHaveAttribute('aria-checked', 'false')
    expect(
      await screen.findByRole('menuitem', { name: 'Your account' }),
    ).toHaveAttribute('href', '/account')

    await user.click(
      screen.getByRole('menuitemradio', { name: 'Catppuccin Mocha' }),
    )

    expect(window.localStorage.getItem('harbor-supply-theme')).toBe(
      'catppuccin-mocha',
    )
    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
  })
})
