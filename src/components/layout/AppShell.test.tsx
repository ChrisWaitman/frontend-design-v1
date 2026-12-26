import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { AppShell } from './AppShell'

describe('app shell', () => {
  it('renders navigation and the active route content', () => {
    render(
      <MemoryRouter initialEntries={['/vendors']}>
        <Routes>
          <Route path="/" element={<AppShell />}>
            <Route path="vendors" element={<p>Vendor directory content</p>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    )

    expect(screen.getByRole('link', { name: 'Vendors' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    expect(screen.getByText('Vendor directory content')).toBeVisible()
  })
})
