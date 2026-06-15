import { JournalPost } from '../models/JournalPost.js'
import { journalSeed } from '../data/journalSeed.js'

/** GET /api/journal — list published posts (newest first). */
export async function listPosts(req, res, next) {
  try {
    let posts = await JournalPost.find({ published: true }).sort({ date: -1 }).lean()
    // If the DB hasn't been seeded, serve bundled seed data so the UI works.
    if (!posts.length) posts = journalSeed
    res.json({ count: posts.length, posts })
  } catch (err) {
    next(err)
  }
}

/** GET /api/journal/:slug — single post. */
export async function getPost(req, res, next) {
  try {
    const { slug } = req.params
    let post = await JournalPost.findOne({ slug, published: true }).lean()
    if (!post) post = journalSeed.find((p) => p.slug === slug)
    if (!post) return res.status(404).json({ message: 'Journal post not found.' })
    res.json({ post })
  } catch (err) {
    next(err)
  }
}
