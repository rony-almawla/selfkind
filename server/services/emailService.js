import nodemailer from 'nodemailer'
import { env } from '../config/env.js'

let transporter = null

function getTransporter() {
  if (!env.email.enabled) return null
  if (transporter) return transporter
  transporter = nodemailer.createTransport({
    host: env.email.host,
    port: env.email.port,
    secure: env.email.port === 465,
    auth: env.email.user ? { user: env.email.user, pass: env.email.pass } : undefined,
  })
  return transporter
}

/**
 * Sends a contact notification email if EMAIL_ENABLED=true and SMTP is
 * configured. Returns { sent: boolean }. Never throws into the request path —
 * the message is always persisted regardless of email delivery.
 */
export async function sendContactEmail(msg) {
  const tx = getTransporter()
  if (!tx) return { sent: false, reason: 'email-disabled' }

  try {
    await tx.sendMail({
      from: env.email.from,
      to: env.email.to,
      replyTo: msg.email,
      subject: `New contact message from ${msg.name}`,
      text: [
        `Name: ${msg.name}`,
        `Email: ${msg.email}`,
        `Phone: ${msg.phone || '—'}`,
        `Attachment: ${msg.attachmentName || '—'}`,
        '',
        msg.message,
      ].join('\n'),
    })
    return { sent: true }
  } catch (err) {
    console.error('Email send failed:', err.message)
    return { sent: false, reason: 'send-error' }
  }
}
