import express from 'express'
import helmet from 'helmet'
import cors from 'cors'
import morgan from 'morgan'
import { env, isProd } from './config/env.js'
import apiRoutes from './routes/index.js'
import { notFound, errorHandler } from './middleware/error.js'
import { apiLimiter } from './middleware/rateLimit.js'

export function createApp() {
  const app = express()

  app.set('trust proxy', 1)
  app.use(helmet())
  app.use(
    cors({
      origin: isProd ? env.clientUrl : true,
      credentials: true,
    }),
  )
  app.use(express.json({ limit: '1mb' }))
  app.use(express.urlencoded({ extended: true, limit: '1mb' }))
  if (env.nodeEnv !== 'test') app.use(morgan(isProd ? 'combined' : 'dev'))

  app.use('/api', apiLimiter, apiRoutes)

  app.use('/api', notFound)
  app.use(errorHandler)

  return app
}
