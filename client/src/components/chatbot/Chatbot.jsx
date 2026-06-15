import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MessageCircle, X, Send, Minus, RefreshCw } from 'lucide-react'
import { useChat } from '../../hooks/useChat'
import { chatbotConfig, suggestedQuestions } from '../../data/faq'
import { ChatMessage } from './ChatMessage'
import { TypingIndicator } from './TypingIndicator'

/**
 * Brand-styled wellness assistant. Floating launcher (bottom-right) opens a
 * panel with header/avatar, welcome message, suggested questions, message
 * bubbles, typing indicator and an input. Talks to /api/chat with an honest
 * offline fallback. Closes on Escape; traps focus to the input on open.
 */
export function Chatbot() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const { messages, isTyping, send, reset } = useChat()
  const scrollRef = useRef(null)
  const inputRef = useRef(null)

  // Auto-scroll to newest message.
  useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isTyping, open])

  // Focus input on open; close on Escape.
  useEffect(() => {
    if (!open) return
    const t = setTimeout(() => inputRef.current?.focus(), 250)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(t)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const submit = (e) => {
    e.preventDefault()
    if (!input.trim()) return
    send(input)
    setInput('')
  }

  const ask = (q) => {
    send(q)
  }

  const showSuggestions = messages.length <= 1 && !isTyping

  return (
    <>
      {/* Launcher */}
      <motion.button
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-5 right-5 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-slate-600 text-cream-50 shadow-chat transition-colors hover:bg-slate-700"
        aria-label={open ? 'Close chat' : 'Open chat assistant'}
        aria-expanded={open}
        whileTap={{ scale: 0.92 }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6, type: 'spring', stiffness: 260, damping: 20 }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X className="h-6 w-6" />
            </motion.span>
          ) : (
            <motion.span key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <MessageCircle className="h-6 w-6" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="selfkind assistant"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-24 right-4 z-[60] flex h-[min(560px,75vh)] w-[min(380px,calc(100vw-2rem))] flex-col overflow-hidden rounded-card border border-slate-200 bg-cream-50 shadow-chat"
          >
            {/* Header */}
            <div className="flex items-center gap-3 bg-slate-600 px-4 py-3 text-cream-50">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cream-50/15 font-display text-sm lowercase">
                {chatbotConfig.avatarInitials}
              </span>
              <div className="flex-1">
                <p className="font-display text-base leading-none">{chatbotConfig.name}</p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-calm-100">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> {chatbotConfig.title}
                </p>
              </div>
              <button onClick={reset} aria-label="Restart conversation" className="rounded-sm p-1.5 text-cream-50/80 hover:text-cream-50">
                <RefreshCw className="h-4 w-4" />
              </button>
              <button onClick={() => setOpen(false)} aria-label="Minimize chat" className="rounded-sm p-1.5 text-cream-50/80 hover:text-cream-50">
                <Minus className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((m) => (
                <ChatMessage key={m.id} message={m} />
              ))}
              {isTyping && <TypingIndicator />}

              {showSuggestions && (
                <div className="space-y-2 pt-2">
                  <p className="text-xs text-ink-muted">Try asking…</p>
                  {suggestedQuestions.map((q) => (
                    <button
                      key={q}
                      onClick={() => ask(q)}
                      className="block w-full rounded-sm border border-slate-200 bg-cream-100 px-3 py-2 text-left text-sm text-slate-600 transition-colors hover:border-slate-400 hover:text-brand-purple"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Input */}
            <form onSubmit={submit} className="flex items-center gap-2 border-t border-slate-200 bg-cream-50 p-3">
              <label htmlFor="chat-input" className="sr-only">
                Type your message
              </label>
              <input
                id="chat-input"
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message…"
                autoComplete="off"
                className="field !py-2.5"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                aria-label="Send message"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-slate-600 text-cream-50 transition-colors hover:bg-slate-700 disabled:opacity-40"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
