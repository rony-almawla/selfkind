import mongoose from 'mongoose'
import { env } from './env.js'

let memoryServer = null

/**
 * Connects to MongoDB. If MONGODB_URI is unreachable and USE_MEMORY_DB is set
 * (or in test), falls back to an in-memory MongoDB so the app still runs for
 * demos/CI without a local Mongo install.
 */
export async function connectDB(uri = env.mongoUri) {
  mongoose.set('strictQuery', true)
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 4000 })
    console.log(`✓ MongoDB connected: ${mongoose.connection.host}/${mongoose.connection.name}`)
    return mongoose.connection
  } catch (err) {
    console.warn(`⚠ MongoDB connection failed (${err.message}).`)
    if (process.env.USE_MEMORY_DB === 'true' || env.nodeEnv === 'test') {
      const { MongoMemoryServer } = await import('mongodb-memory-server')
      memoryServer = await MongoMemoryServer.create()
      await mongoose.connect(memoryServer.getUri())
      console.log('✓ Using in-memory MongoDB (data is not persisted).')
      return mongoose.connection
    }
    throw err
  }
}

export async function disconnectDB() {
  await mongoose.disconnect()
  if (memoryServer) await memoryServer.stop()
}
