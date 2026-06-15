import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Scroll restoration. On route change, scroll to top — unless the URL has a
 * hash, in which case smoothly scroll the target section into view (so the
 * header anchor links work on direct load and cross-page navigation).
 */
export function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '')
      // Wait a frame so the target section is mounted.
      requestAnimationFrame(() => {
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        else window.scrollTo(0, 0)
      })
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' in window ? 'instant' : 'auto' })
    }
  }, [pathname, hash])

  return null
}
