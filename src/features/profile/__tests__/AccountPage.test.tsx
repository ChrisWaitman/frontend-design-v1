import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AppProviders } from '../../../app/providers/AppProviders'
import { AccountPage } from '../AccountPage'
import { demoUser } from '../data/demoUser'

describe('demo account page', () => {
  it('shows the fictional user profile and clarifies that no login is connected', () => {
    render(
      <AppProviders>
        <AccountPage />
      </AppProviders>,
    )

    expect(screen.getByRole('heading', { name: 'Your account' })).toBeVisible()
    expect(screen.getByRole('heading', { name: demoUser.name })).toBeVisible()
    expect(screen.getByText(demoUser.email)).toBeVisible()
    expect(
      screen.getByText(/No login or account management is connected/),
    ).toBeVisible()
  })
})
