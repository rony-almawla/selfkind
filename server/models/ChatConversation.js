import mongoose from 'mongoose'

const messageSchema = new mongoose.Schema(
  {
    role: { type: String, enum: ['user', 'bot'], required: true },
    text: { type: String, required: true, maxlength: 4000 },
    intent: { type: String, default: '' },
    at: { type: Date, default: Date.now },
  },
  { _id: false },
)

const chatConversationSchema = new mongoose.Schema(
  {
    messages: { type: [messageSchema], default: [] },
    mode: { type: String, enum: ['faq', 'ai'], default: 'faq' },
    meta: {
      ip: { type: String, default: '' },
      userAgent: { type: String, default: '' },
    },
  },
  { timestamps: true },
)

// Auto-expire stored conversations after 30 days (privacy hygiene).
chatConversationSchema.index({ updatedAt: 1 }, { expireAfterSeconds: 60 * 60 * 24 * 30 })

export const ChatConversation = mongoose.model('ChatConversation', chatConversationSchema)
