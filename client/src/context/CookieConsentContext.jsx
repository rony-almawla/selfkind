import { createContext, useContext, useState } from 'react'

const STORAGE_KEY = 'selfkind:cookie-consent'
const CookieConsentContext = createContext(null)

function readStored() {
  try {
    return localStorage.getItem(STORAGE_KEY) // 'accepted' | 'declined' | null
  } catch {
    return null // storage unavailable — treat as undecided
  }
}

export function CookieConsentProvider({ children }) {
  // Lazy init from storage so we never need a setState-in-effect on mount.
  const [consent, setConsent] = useState(readStored)

  const decide = (value) => {
    setConsent(value)
    try {
      localStorage.setItem(STORAGE_KEY, value)
    } catch {
      /* ignore */
    }
  }

  return (
    <CookieConsentContext.Provider
      value={{ consent, accept: () => decide('accepted'), decline: () => decide('declined') }}
    >
      {children}
    </CookieConsentContext.Provider>
  )
}

export function useCookieConsent() {
  const ctx = useContext(CookieConsentContext)
  if (!ctx) throw new Error('useCookieConsent must be used within CookieConsentProvider')
  return ctx
}
