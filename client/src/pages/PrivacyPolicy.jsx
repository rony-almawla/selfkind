import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useSEO } from '../hooks/useSEO'
import { contact, brand } from '../data/siteConfig'

export default function PrivacyPolicy() {
  useSEO({ title: 'Privacy Policy', description: 'Privacy policy for the selfkind wellness space.', path: '/privacy-policy' })

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="bg-cream-100"
    >
      <div className="container-px max-w-3xl py-20 sm:py-28">
        <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-brand-purple">
          <ArrowLeft className="h-4 w-4" /> Back home
        </Link>
        <h1 className="text-fluid-h2 font-display text-slate-700">Privacy Policy</h1>
        <span aria-hidden className="mt-5 block h-px w-16 bg-slate-300" />

        <div className="mt-8 space-y-5 text-base leading-relaxed text-ink-muted">
          <p>
            This page mirrors the reference site, where a full policy is noted as{' '}
            <em>coming soon</em>. The text below is placeholder boilerplate for the recreation —
            replace it with {brand.name}&apos;s authorized policy.
          </p>
          <h2 className="pt-4 font-display text-xl text-slate-700">What we collect</h2>
          <p>
            When you contact us or subscribe to the journal we collect the details you provide
            (such as your name and email) solely to respond to you and send the updates you request.
          </p>
          <h2 className="pt-4 font-display text-xl text-slate-700">How we use cookies</h2>
          <p>
            We use cookies to analyze website traffic and optimize your experience. By accepting our
            use of cookies, your data is aggregated with all other user data.
          </p>
          <h2 className="pt-4 font-display text-xl text-slate-700">Contact</h2>
          <p>
            For any questions about your data, email{' '}
            <a href={`mailto:${contact.email}`} className="text-slate-600 underline hover:text-brand-purple">
              {contact.email}
            </a>
            .
          </p>
        </div>
      </div>
    </motion.div>
  )
}
