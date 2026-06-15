import { faqs, chatbotConfig } from '../data/faq.js'
import { env } from '../config/env.js'

/** Rule-based keyword matcher (Mode A). */
export function matchFaq(message) {
  const text = (message || '').toLowerCase()
  let best = null
  let bestScore = 0

  for (const faq of faqs) {
    let score = 0
    for (const kw of faq.keywords) {
      if (text.includes(kw)) score += kw.length
    }
    if (score > bestScore) {
      bestScore = score
      best = faq
    }
  }

  if (best && bestScore > 0) {
    return { reply: best.answer, actions: best.actions || [], intent: best.intent }
  }
  return { reply: chatbotConfig.fallback, actions: [], intent: 'fallback' }
}

/**
 * Generates a reply for the given message.
 * Mode A (faq): local keyword matching.
 * Mode B (ai): secure server-side AI provider integration point. If no API key
 * is configured we DON'T pretend — we fall back to FAQ and flag degraded mode.
 */
export async function generateReply(message) {
  if (env.chatbotMode === 'ai' && env.ai.apiKey) {
    try {
      return await generateAiReply(message)
    } catch {
      // Honest fallback if the provider fails.
      return { ...matchFaq(message), degraded: true }
    }
  }
  return matchFaq(message)
}

/*
 * AI provider integration point (Mode B). The API key is read from env on the
 * SERVER only — it is never exposed to the client. Wire your authorized
 * provider's SDK here. Left as a guarded stub so we never claim a connection
 * that doesn't exist.
 */
async function generateAiReply(message) {
  // Example shape — replace with a real provider call using env.ai.*:
  //
  // import Anthropic from '@anthropic-ai/sdk'
  // const client = new Anthropic({ apiKey: env.ai.apiKey })
  // const res = await client.messages.create({
  //   model: env.ai.model,
  //   max_tokens: 300,
  //   system: 'You are Kind, the selfkind wellness assistant...',
  //   messages: [{ role: 'user', content: message }],
  // })
  // return { reply: res.content[0].text, actions: [], intent: 'ai' }
  throw new Error('AI provider not implemented — configure AI_PROVIDER/AI_API_KEY and the SDK call.')
}
