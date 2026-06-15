import mongoose from 'mongoose'

const journalPostSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 200 },
    excerpt: { type: String, required: true, trim: true, maxlength: 600 },
    body: { type: [String], default: [] },
    category: { type: String, trim: true, default: 'Wellness' },
    image: {
      src: { type: String, default: '' },
      alt: { type: String, default: '' },
      aspect: { type: String, default: '3 / 2' },
      placeholder: { type: Boolean, default: true },
    },
    readingTime: { type: Number, default: 3 },
    published: { type: Boolean, default: true },
    date: { type: Date, default: Date.now },
  },
  { timestamps: true },
)

journalPostSchema.index({ date: -1 })

export const JournalPost = mongoose.model('JournalPost', journalPostSchema)
