/*
 * Lightweight keyword matcher used as the OFFLINE fallback for the chatbot.
 * The primary path is the server (/api/chat); if that fails the widget calls
 * this so the assistant still responds honestly from local FAQ data.
 */
import { faqs, chatbotConfig } from '../data/faq'

export function matchFaqLocally(message) {
  const text = (message || '').toLowerCase()
  let best = null
  let bestScore = 0

  for (const faq of faqs) {
    let score = 0
    for (const kw of faq.keywords) {
      if (text.includes(kw)) score += kw.length // longer keyword = stronger signal
    }
    if (score > bestScore) {
      bestScore = score
      best = faq
    }
  }

  if (best && bestScore > 0) {
    return { answer: best.answer, actions: best.actions || [], intent: best.intent }
  }
  return { answer: chatbotConfig.fallback, actions: [], intent: 'fallback' }
}
