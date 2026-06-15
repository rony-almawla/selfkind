import rateLimit from 'express-rate-limit'
import { env } from '../config/env.js'

/** General API limiter. */
export const apiLimiter = rateLimit({
  windowMs: env.rateWindowMs,
  max: env.rateMax,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many requests — please slow down and try again shortly.' },
})

/** Stricter limiter for write-heavy public endpoints (contact / newsletter). */
export const writeLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 12,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many submissions — please try again in a little while.' },
})
