import { Link } from 'react-router-dom'
import { MapPin, Mail, ArrowUpRight } from 'lucide-react'
import { Logo } from '../common/Logo'
import { contact, footerLinks, legal, brand } from '../../data/siteConfig'

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-cream-200">
      <div className="container-px grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-muted">
            {brand.tagline} — a wellness space empowering you to be selfkind.
          </p>
        </div>

        <div>
          <h3 className="font-display text-lg text-slate-700">Visit us</h3>
          <ul className="mt-4 space-y-3 text-sm text-ink-muted">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden />
              <span>{contact.address.full}</span>
            </li>
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden />
              <a href={`mailto:${contact.email}`} className="hover:text-brand-purple">
                {contact.email}
              </a>
            </li>
            <li>
              <a
                href={contact.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-slate-600 hover:text-brand-purple"
              >
                Get directions <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg text-slate-700">More</h3>
          <ul className="mt-4 space-y-3 text-sm text-ink-muted">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link to={link.href} className="hover:text-brand-purple">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a href="/#subscribe" className="hover:text-brand-purple">
                Subscribe to the journal
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-200">
        <div className="container-px flex flex-col items-center justify-between gap-2 py-5 text-center text-xs text-ink-muted sm:flex-row sm:text-left">
          <p>{legal.copyright}</p>
          <p>
            Design recreation for study —{' '}
            <span className="text-slate-500">not affiliated with selfkind.</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
