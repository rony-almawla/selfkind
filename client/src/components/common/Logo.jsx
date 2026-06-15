import { Link } from 'react-router-dom'
import { brand } from '../../data/siteConfig'

/** Wordmark logo: "selfkind" + the "skin · mind · body" tagline lockup. */
export function Logo({ className = '', onClick }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className={`group inline-flex flex-col leading-none ${className}`}
      aria-label={`${brand.name} — home`}
    >
      <span className="font-display text-2xl lowercase tracking-wide text-slate-600 transition-colors group-hover:text-slate-700">
        {brand.name}
      </span>
      <span className="mt-0.5 text-[0.6rem] uppercase tracking-[0.32em] text-slate-400">
        {brand.tagline}
      </span>
    </Link>
  )
}
