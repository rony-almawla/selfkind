import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { Logo } from '../common/Logo'
import { navLinks, externalLinks } from '../../data/siteConfig'

/**
 * Sticky header. Transparent over the hero, gains a cream background + subtle
 * shadow on scroll. Collapses to a slide-in panel on mobile with focus trap +
 * Escape-to-close.
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll + close on Escape while the mobile menu is open.
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-cream-100/90 shadow-soft backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="container-px flex h-20 items-center justify-between">
        <Logo />

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm uppercase tracking-[0.12em] text-slate-600 transition-colors hover:text-brand-purple"
            >
              {link.label}
            </a>
          ))}
          <a
            href={externalLinks.booking}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary !px-5 !py-2.5"
          >
            Book now
          </a>
        </nav>

        {/* Mobile trigger */}
        <button
          className="rounded-sm p-2 text-slate-600 md:hidden"
          aria-label="Open menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen(true)}
        >
          <Menu className="h-6 w-6" />
        </button>
      </div>

      {/* Mobile slide-in panel */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-50 md:hidden"
            initial="closed"
            animate="open"
            exit="closed"
          >
            <motion.div
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
              variants={{ open: { opacity: 1 }, closed: { opacity: 0 } }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.nav
              id="mobile-menu"
              aria-label="Mobile"
              className="absolute right-0 top-0 flex h-full w-[78%] max-w-xs flex-col bg-cream-100 p-6 shadow-lift"
              variants={{
                open: { x: 0, transition: { type: 'tween', duration: 0.35, ease: [0.22, 1, 0.36, 1] } },
                closed: { x: '100%', transition: { duration: 0.25, ease: 'easeIn' } },
              }}
            >
              <div className="mb-8 flex items-center justify-between">
                <Logo onClick={() => setMenuOpen(false)} />
                <button
                  aria-label="Close menu"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-sm p-2 text-slate-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <ul className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="block rounded-sm px-2 py-3 font-display text-xl lowercase text-slate-700 transition-colors hover:text-brand-purple"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href={externalLinks.booking}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="btn-primary mt-8 w-full"
              >
                Book now
              </a>
              <Link
                to="/privacy-policy"
                onClick={() => setMenuOpen(false)}
                className="mt-auto pt-8 text-xs uppercase tracking-wider text-slate-400 hover:text-slate-600"
              >
                Privacy Policy
              </Link>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
