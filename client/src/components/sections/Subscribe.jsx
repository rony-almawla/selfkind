import { Reveal } from '../animations/Reveal'
import { NewsletterForm } from '../forms/NewsletterForm'
import { subscribe } from '../../data/content'

export function Subscribe() {
  return (
    <section id="subscribe" className="scroll-mt-28 bg-slate-600 py-20 text-cream-50 sm:py-24">
      <div className="container-px text-center">
        <Reveal>
          <span className="text-xs uppercase tracking-[0.22em] text-calm-100">Stay in touch</span>
          <h2 className="mt-3 text-fluid-h2 font-display text-cream-50">{subscribe.heading}</h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-cream-100/90">
            {subscribe.body}
          </p>
        </Reveal>
        <Reveal delay={0.1} className="mt-10">
          <NewsletterForm />
        </Reveal>
      </div>
    </section>
  )
}
