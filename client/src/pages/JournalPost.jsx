import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Clock } from 'lucide-react'
import { useJournalPost } from '../hooks/useJournal'
import { useSEO } from '../hooks/useSEO'
import { SmartImage } from '../components/common/SmartImage'
import { Spinner } from '../components/common/Spinner'
import NotFound from './NotFound'

function formatDate(d) {
  try {
    return new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
  } catch {
    return ''
  }
}

export default function JournalPost() {
  const { slug } = useParams()
  const { post, status } = useJournalPost(slug)
  useSEO({
    title: post?.title || 'Journal',
    description: post?.excerpt,
    path: `/journal/${slug}`,
  })

  if (status === 'loading') {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-cream-100">
        <Spinner className="h-7 w-7" />
      </div>
    )
  }

  if (status === 'error' || !post) {
    return <NotFound message="We couldn't find that journal post." />
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="bg-cream-100"
    >
      <div className="container-px max-w-3xl py-16 sm:py-24">
        <Link to="/#journal" className="mb-8 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-brand-purple">
          <ArrowLeft className="h-4 w-4" /> Back to journal
        </Link>

        <div className="mb-4 flex items-center gap-3 text-xs uppercase tracking-wider text-slate-400">
          <span>{post.category}</span>
          {post.date && (
            <>
              <span aria-hidden>·</span>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </>
          )}
          {post.readingTime && (
            <>
              <span aria-hidden>·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3 w-3" /> {post.readingTime} min read
              </span>
            </>
          )}
        </div>

        <h1 className="text-fluid-h2 font-display text-slate-700">{post.title}</h1>

        <div className="mt-8 overflow-hidden rounded-card shadow-soft">
          <SmartImage image={post.image} priority />
        </div>

        <div className="mt-10 space-y-5 text-lg leading-relaxed text-ink-soft">
          {(post.body || [post.excerpt]).map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        <div className="mt-12 border-t border-slate-200 pt-8">
          <p className="text-sm text-ink-muted">
            Enjoyed this? <Link to="/#subscribe" className="font-medium text-slate-600 underline hover:text-brand-purple">Subscribe</Link> to be the first to read new journal posts.
          </p>
        </div>
      </div>
    </motion.article>
  )
}
