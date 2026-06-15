import { NewsletterSubscriber } from '../models/NewsletterSubscriber.js'

/** POST /api/newsletter — subscribe an email (idempotent). */
export async function subscribe(req, res, next) {
  try {
    const email = String(req.body.email || '').trim().toLowerCase()

    const existing = await NewsletterSubscriber.findOne({ email })
    if (existing) {
      if (existing.status === 'unsubscribed') {
        existing.status = 'subscribed'
        await existing.save()
      }
      return res.status(200).json({ message: "You're already on the list — thank you!" })
    }

    await NewsletterSubscriber.create({ email })
    res.status(201).json({ message: 'Subscribed! Watch your inbox for new journal posts.' })
  } catch (err) {
    next(err)
  }
}
