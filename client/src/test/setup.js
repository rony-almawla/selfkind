import '@testing-library/jest-dom'
import { vi } from 'vitest'

// jsdom doesn't implement matchMedia — provide a no-op mock for hooks that use it.
if (!window.matchMedia) {
  window.matchMedia = vi.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }))
}

// jsdom doesn't implement scrollTo
window.scrollTo = vi.fn()
