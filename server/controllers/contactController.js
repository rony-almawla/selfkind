import sanitizeHtml from 'sanitize-html'
import { ContactMessage } from '../models/ContactMessage.js'
import { sendContactEmail } from '../services/emailService.js'

const clean = (s) => sanitizeHtml(String(s || ''), { allowedTags: [], allowedAttributes: {} }).trim()

/** POST /api/contact — persist a contact message and (optionally) email it. */
export async function createContact(req, res, next) {
  try {
    const payload = {
      name: clean(req.body.name),
      email: clean(req.body.email).toLowerCase(),
      phone: clean(req.body.phone),
      message: clean(req.body.message),
      attachmentName: clean(req.body.attachmentName),
      meta: {
        ip: req.ip,
        userAgent: req.get('user-agent') || '',
      },
    }

    const doc = await ContactMessage.create(payload)
    const emailResult = await sendContactEmail(doc)

    res.status(201).json({
      message: 'Thanks — your message has been received.',
      id: doc._id,
      emailed: emailResult.sent,
    })
  } catch (err) {
    next(err)
  }
}
