import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { SmartImage } from './SmartImage'

function formatDate(d) {
  try {
    return new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
  } catch {
    return ''
  }
}

export function JournalCard({ post }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-card border border-slate-200 bg-cream-50 transition-all duration-300 ease-brand hover:-translate-y-1 hover:shadow-card">
      <Link to={`/journal/${post.slug}`} className="block overflow-hidden" tabIndex={-1} aria-hidden>
        <SmartImage
          image={post.image}
          imgClassName="transition-transform duration-700 ease-brand group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-wider text-slate-400">
          <span>{post.category}</span>
          {post.date && (
            <>
              <span aria-hidden>·</span>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </>
          )}
        </div>
        <h3 className="font-display text-xl leading-snug text-slate-700">
          <Link to={`/journal/${post.slug}`} className="hover:text-brand-purple">
            {post.title}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-ink-muted">
          {post.excerpt}
        </p>
        <Link
          to={`/journal/${post.slug}`}
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-brand-purple"
        >
          Read more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  )
}
