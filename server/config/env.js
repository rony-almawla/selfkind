import dotenv from 'dotenv'

dotenv.config()

const num = (v, d) => (v ? Number(v) : d)
const bool = (v, d = false) => (v == null ? d : /^(1|true|yes)$/i.test(v))

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: num(process.env.PORT, 5000),
  mongoUri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/selfkind',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',

  // Chatbot
  chatbotMode: (process.env.CHATBOT_MODE || 'faq').toLowerCase(), // 'faq' | 'ai'
  persistChats: bool(process.env.PERSIST_CHATS, true),
  ai: {
    provider: process.env.AI_PROVIDER || '',
    apiKey: process.env.AI_API_KEY || '',
    model: process.env.AI_MODEL || '',
  },

  // Email (Nodemailer)
  email: {
    enabled: bool(process.env.EMAIL_ENABLED, false),
    host: process.env.SMTP_HOST || '',
    port: num(process.env.SMTP_PORT, 587),
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
    from: process.env.EMAIL_FROM || 'selfkind <no-reply@selfkind.app>',
    to: process.env.CONTACT_RECIPIENT || 'info@selfkind.app',
  },

  rateWindowMs: num(process.env.RATE_WINDOW_MS, 15 * 60 * 1000),
  rateMax: num(process.env.RATE_MAX, 100),
}

export const isProd = env.nodeEnv === 'production'
