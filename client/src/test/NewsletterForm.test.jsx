import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

// Mock the API module so no real network call happens.
vi.mock('../services/api', () => ({
  newsletterApi: { subscribe: vi.fn(() => Promise.resolve({ ok: true })) },
  getErrorMessage: () => 'error',
}))

import { newsletterApi } from '../services/api'
import { NewsletterForm } from '../components/forms/NewsletterForm'
import { ToastProvider } from '../context/ToastContext'

const renderForm = () =>
  render(
    <ToastProvider>
      <NewsletterForm />
    </ToastProvider>,
  )

describe('NewsletterForm', () => {
  beforeEach(() => vi.clearAllMocks())

  it('shows a validation error for an invalid email', async () => {
    const user = userEvent.setup()
    renderForm()
    await user.type(screen.getByLabelText(/email address/i), 'not-an-email')
    await user.click(screen.getByRole('button', { name: /sign up/i }))
    expect(await screen.findByText(/valid email/i)).toBeInTheDocument()
    expect(newsletterApi.subscribe).not.toHaveBeenCalled()
  })

  it('submits a valid email and shows success', async () => {
    const user = userEvent.setup()
    renderForm()
    await user.type(screen.getByLabelText(/email address/i), 'hello@example.com')
    await user.click(screen.getByRole('button', { name: /sign up/i }))
    await waitFor(() => expect(newsletterApi.subscribe).toHaveBeenCalledWith('hello@example.com'))
    expect(await screen.findByText(/you're on the list/i)).toBeInTheDocument()
  })
})
