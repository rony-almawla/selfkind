import { Router } from 'express'
import { body } from 'express-validator'
import { subscribe } from '../controllers/newsletterController.js'
import { validate } from '../middleware/validate.js'
import { writeLimiter } from '../middleware/rateLimit.js'

const router = Router()

router.post(
  '/',
  writeLimiter,
  [body('email').trim().isEmail().withMessage('Please enter a valid email.').normalizeEmail()],
  validate,
  subscribe,
)

export default router
