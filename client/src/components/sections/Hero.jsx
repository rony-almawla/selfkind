import { motion } from 'framer-motion'
import { hero } from '../../data/content'

const ease = [0.22, 1, 0.36, 1]

/** Full-height calm hero with the "skin · mind · body" lockup. */
export function Hero() {
  const words = hero.tagline.split(' · ')

  return (
    <section className="relative overflow-hidden bg-cream-100 bg-calm-wash">
      {/* Floating decorative orbs (respect reduced-motion via MotionConfig) */}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-calm-200/30 blur-3xl"
        animate={{ y: [0, -18, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.span
        aria-hidden
        className="pointer-events-none absolute -right-20 bottom-10 h-80 w-80 rounded-full bg-calm-100/40 blur-3xl"
        animate={{ y: [0, 16, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="container-px relative flex min-h-[78vh] flex-col items-center justify-center py-24 text-center">
        <motion.p
          className="brand-lockup flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-3xl sm:text-4xl"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.18, delayChildren: 0.1 } } }}
        >
          {words.map((w, i) => (
            <motion.span
              key={w}
              variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.7, ease }}
              className="inline-flex items-center gap-4"
            >
              {w}
              {i < words.length - 1 && <span className="text-slate-300">·</span>}
            </motion.span>
          ))}
        </motion.p>

        <motion.h1
          className="mt-8 max-w-3xl text-fluid-hero font-display text-slate-700"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.5 }}
        >
          {hero.heading}
        </motion.h1>

        <motion.p
          className="mt-5 max-w-xl text-lg leading-relaxed text-ink-muted"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.65 }}
        >
          We are three-dimensional — {hero.body}
        </motion.p>

        <motion.p
          className="mt-8 font-display text-xl italic text-slate-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.85 }}
        >
          {hero.cta}
        </motion.p>

        <motion.a
          href="#skin"
          aria-label="Scroll to explore"
          className="mt-12 flex flex-col items-center gap-2 text-xs uppercase tracking-[0.2em] text-slate-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
        >
          Explore
          <motion.span
            className="block h-8 w-px bg-slate-300"
            animate={{ scaleY: [0.4, 1, 0.4], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: 'top' }}
          />
        </motion.a>
      </div>
    </section>
  )
}
