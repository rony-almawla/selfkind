import mongoose from 'mongoose'
import sanitizeHtml from 'sanitize-html'
import { ChatConversation } from '../models/ChatConversation.js'
import { generateReply } from '../services/chatbotService.js'
import { env } from '../config/env.js'

const clean = (s) => sanitizeHtml(String(s || ''), { allowedTags: [], allowedAttributes: {} }).trim()

/** POST /api/chat — answer a message; optionally persist the conversation. */
export async function chat(req, res, next) {
  try {
    const message = clean(req.body.message).slice(0, 1000)
    if (!message) return res.status(422).json({ message: 'Please enter a message.' })

    const { reply, actions, intent, degraded } = await generateReply(message)

    let conversationId = req.body.conversationId
    if (env.persistChats && mongoose.connection.readyState === 1) {
      conversationId = await persist({ conversationId, message, reply, intent, req })
    }

    res.json({ reply, actions: actions || [], intent, degraded: !!degraded, conversationId })
  } catch (err) {
    next(err)
  }
}

async function persist({ conversationId, message, reply, intent, req }) {
  const userMsg = { role: 'user', text: message }
  const botMsg = { role: 'bot', text: reply, intent }

  if (conversationId && mongoose.isValidObjectId(conversationId)) {
    const updated = await ChatConversation.findByIdAndUpdate(
      conversationId,
      { $push: { messages: { $each: [userMsg, botMsg] } } },
      { new: true },
    )
    if (updated) return updated._id
  }

  const created = await ChatConversation.create({
    mode: env.chatbotMode,
    messages: [userMsg, botMsg],
    meta: { ip: req.ip, userAgent: req.get('user-agent') || '' },
  })
  return created._id
}
