import { createApp } from './app.js'
import { connectDB } from './config/db.js'
import { env } from './config/env.js'

async function start() {
  try {
    await connectDB()
  } catch (err) {
    console.error('Could not connect to MongoDB. Set MONGODB_URI or USE_MEMORY_DB=true.')
    console.error(err.message)
    // Still start the server — journal falls back to seed data and writes will
    // fail gracefully with a clear message, so the UI remains usable.
  }

  const app = createApp()
  app.listen(env.port, () => {
    console.log(`✓ selfkind API listening on http://localhost:${env.port} (${env.nodeEnv})`)
  })
}

start()
