import { motion } from 'framer-motion'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import { pillars } from '../../data/content'
import { SmartImage } from '../common/SmartImage'
import { imageReveal } from '../animations/variants'

const ease = [0.22, 1, 0.36, 1]

function PillarCta({ cta }) {
  const isExternal = cta.type === 'external'
  const common =
    'group inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.12em] text-slate-600 hover:text-brand-purple transition-colors'
  const Icon = isExternal || cta.type === 'mail' ? ArrowUpRight : ArrowRight
  return (
    <a
      href={cta.href}
      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={common}
    >
      {cta.label}
      <Icon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
    </a>
  )
}

/** The three pillars: skin / mind / body — alternating image/text rows. */
export function Pillars() {
  return (
    <section className="bg-cream-100 py-20 sm:py-28">
      <div className="container-px flex flex-col gap-20 sm:gap-28">
        {pillars.map((p, i) => {
          const reversed = i % 2 === 1
          return (
            <article
              key={p.id}
              id={p.id}
              className="grid scroll-mt-28 items-center gap-10 md:grid-cols-2 md:gap-16"
            >
              <motion.div
                className={`overflow-hidden rounded-card shadow-soft ${reversed ? 'md:order-2' : ''}`}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '0px 0px -100px 0px' }}
                variants={imageReveal}
              >
                <SmartImage image={p.image} />
              </motion.div>

              <motion.div
                className={reversed ? 'md:order-1' : ''}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -100px 0px' }}
                transition={{ duration: 0.7, ease }}
              >
                <span className="eyebrow mb-3">0{i + 1}</span>
                <h2 className="font-display text-4xl lowercase text-slate-700 sm:text-5xl">
                  {p.title}
                </h2>
                <p className="mt-5 max-w-prose text-base leading-relaxed text-ink-muted">
                  {p.body}
                </p>
                <div className="mt-7">
                  <PillarCta cta={p.cta} />
                </div>
              </motion.div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
