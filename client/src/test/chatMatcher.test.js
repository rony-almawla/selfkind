import { describe, it, expect } from 'vitest'
import { matchFaqLocally } from '../utils/chatMatcher'

describe('matchFaqLocally', () => {
  it('matches a booking question to the booking intent', () => {
    const res = matchFaqLocally('How do I book an appointment?')
    expect(res.intent).toBe('booking')
    expect(res.actions.length).toBeGreaterThan(0)
  })

  it('matches a location question', () => {
    const res = matchFaqLocally('Where are you located?')
    expect(res.intent).toBe('location')
    expect(res.answer).toMatch(/Spittal Street/i)
  })

  it('matches yoga / mind questions', () => {
    expect(matchFaqLocally('Tell me about your yoga classes').intent).toBe('yoga')
  })

  it('falls back when nothing matches', () => {
    const res = matchFaqLocally('asdfqwer zxcv')
    expect(res.intent).toBe('fallback')
  })
})
