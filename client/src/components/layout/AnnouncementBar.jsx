import { useState } from 'react'
import { Link } from 'react-router-dom'
import { X } from 'lucide-react'
import { announcement } from '../../data/content'

/** Slim announcement strip above the header (matches the reference banner). */
export function AnnouncementBar() {
  const [open, setOpen] = useState(true)
  if (!open) return null

  return (
    <div className="relative bg-slate-600 text-cream-50">
      <div className="container-px flex items-center justify-center gap-2 py-2 text-center text-xs sm:text-sm">
        <p>
          {announcement.text}{' '}
          <Link to={announcement.href} className="font-medium underline underline-offset-2 hover:text-calm-100">
            {announcement.cta}
          </Link>
        </p>
        <button
          onClick={() => setOpen(false)}
          aria-label="Dismiss announcement"
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-sm p-1 text-cream-50/80 transition-colors hover:text-cream-50"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
