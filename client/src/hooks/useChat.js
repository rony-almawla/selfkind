import { useCallback, useRef, useState } from 'react'
import { chatApi } from '../services/api'
import { matchFaqLocally } from '../utils/chatMatcher'
import { chatbotConfig } from '../data/faq'

let msgSeq = 0
const mk = (role, text, extra = {}) => ({ id: ++msgSeq, role, text, ...extra })

/**
 * Chat state machine. Primary path posts to /api/chat; on network failure it
 * answers from the local FAQ matcher and flags the message as `offline` so the
 * UI can be honest about being in fallback mode.
 */
export function useChat() {
  const [messages, setMessages] = useState([mk('bot', chatbotConfig.welcome)])
  const [isTyping, setIsTyping] = useState(false)
  const conversationId = useRef(null)

  const send = useCallback(async (raw) => {
    const text = (raw || '').trim()
    if (!text) return

    setMessages((m) => [...m, mk('user', text)])
    setIsTyping(true)

    try {
      const data = await chatApi.send({ message: text, conversationId: conversationId.current })
      if (data?.conversationId) conversationId.current = data.conversationId
      // Small delay so the typing indicator reads naturally.
      await new Promise((r) => setTimeout(r, 350))
      setMessages((m) => [...m, mk('bot', data.reply, { actions: data.actions || [] })])
    } catch {
      const local = matchFaqLocally(text)
      await new Promise((r) => setTimeout(r, 300))
      setMessages((m) => [
        ...m,
        mk('bot', local.answer, { actions: local.actions, offline: true }),
      ])
    } finally {
      setIsTyping(false)
    }
  }, [])

  const reset = useCallback(() => {
    conversationId.current = null
    msgSeq = 0
    setMessages([mk('bot', chatbotConfig.welcome)])
  }, [])

  return { messages, isTyping, send, reset }
}
