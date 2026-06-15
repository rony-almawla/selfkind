import { isProd } from '../config/env.js'

/** 404 for unknown API routes. */
export function notFound(req, res, next) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` })
}

/** Central error handler — safe messages in production. */
// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  const status = err.status || err.statusCode || 500

  // Duplicate key (e.g. newsletter email already exists)
  if (err.code === 11000) {
    return res.status(409).json({ message: 'This record already exists.' })
  }
  // Mongoose validation
  if (err.name === 'ValidationError') {
    return res.status(422).json({ message: Object.values(err.errors)[0]?.message || 'Validation failed.' })
  }

  if (status >= 500) console.error('Server error:', err)

  res.status(status).json({
    message: status >= 500 && isProd ? 'Something went wrong. Please try again later.' : err.message,
  })
}
