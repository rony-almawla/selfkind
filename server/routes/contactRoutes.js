import { Router } from 'express'
import { body } from 'express-validator'
import { createContact } from '../controllers/contactController.js'
import { validate } from '../middleware/validate.js'
import { writeLimiter } from '../middleware/rateLimit.js'

const router = Router()

router.post(
  '/',
  writeLimiter,
  [
    body('name').trim().isLength({ min: 2, max: 120 }).withMessage('Please enter your name.'),
    body('email').trim().isEmail().withMessage('Please enter a valid email.').normalizeEmail(),
    body('phone').optional({ values: 'falsy' }).trim().isLength({ max: 40 }),
    body('message').trim().isLength({ min: 10, max: 4000 }).withMessage('Please add a short message.'),
    body('attachmentName').optional({ values: 'falsy' }).trim().isLength({ max: 255 }),
  ],
  validate,
  createContact,
)

export default router
