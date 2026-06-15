import mongoose from 'mongoose'
import { connectDB, disconnectDB } from '../config/db.js'
import { JournalPost } from '../models/JournalPost.js'
import { journalSeed } from '../data/journalSeed.js'

/** Seeds the journal collection (idempotent upsert by slug). */
async function run() {
  await connectDB()
  console.log('Seeding journal posts…')

  for (const post of journalSeed) {
    await JournalPost.updateOne({ slug: post.slug }, { $set: post }, { upsert: true })
    console.log(`  ✓ ${post.slug}`)
  }

  const count = await JournalPost.countDocuments()
  console.log(`Done. ${count} journal posts in the database.`)
  await disconnectDB()
  await mongoose.connection.close().catch(() => {})
  process.exit(0)
}

run().catch((err) => {
  console.error('Seed failed:', err)
  process.exit(1)
})
