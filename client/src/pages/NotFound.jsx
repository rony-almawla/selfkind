import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home } from 'lucide-react'
import { useSEO } from '../hooks/useSEO'

export default function NotFound({ message }) {
  useSEO({ title: 'Page not found', path: '/404' })

  return (
    <section className="bg-cream-100 bg-calm-wash">
      <div className="container-px flex min-h-[72vh] flex-col items-center justify-center py-24 text-center">
        <motion.p
          className="font-display text-7xl text-slate-300 sm:text-8xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          404
        </motion.p>
        <motion.h1
          className="mt-4 text-fluid-h2 font-display text-slate-700"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          This page took a moment for itself.
        </motion.h1>
        <p className="mt-4 max-w-md text-base text-ink-muted">
          {message || "The page you're looking for can't be found. Let's get you back to a calm place."}
        </p>
        <Link to="/" className="btn-primary mt-8">
          <Home className="h-4 w-4" /> Back home
        </Link>
      </div>
    </section>
  )
}
