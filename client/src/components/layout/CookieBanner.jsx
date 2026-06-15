import { AnimatePresence, motion } from 'framer-motion'
import { useCookieConsent } from '../../context/CookieConsentContext'

/** Cookie consent banner — matches the reference wording, bottom-left. */
export function CookieBanner() {
  const { consent, accept, decline } = useCookieConsent()

  return (
    <AnimatePresence>
      {consent === null && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 left-4 right-4 z-[70] mx-auto max-w-md rounded-card border border-slate-200 bg-cream-50 p-5 shadow-card sm:left-4 sm:right-auto"
          role="dialog"
          aria-label="Cookie consent"
          aria-live="polite"
        >
          <h2 className="font-display text-lg text-slate-700">This website uses cookies.</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            We use cookies to analyze website traffic and optimize your website experience. By
            accepting our use of cookies, your data will be aggregated with all other user data.
          </p>
          <div className="mt-4 flex gap-3">
            <button onClick={accept} className="btn-primary !py-2.5 text-xs">
              Accept
            </button>
            <button onClick={decline} className="btn-ghost !py-2.5 text-xs">
              Decline
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
