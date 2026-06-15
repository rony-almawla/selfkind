import { MapPin, Mail, ArrowUpRight } from 'lucide-react'
import { Reveal } from '../animations/Reveal'
import { ContactForm } from '../forms/ContactForm'
import { contactSection } from '../../data/content'
import { contact } from '../../data/siteConfig'

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-28 bg-cream-100 py-20 sm:py-28">
      <div className="container-px grid gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <span className="eyebrow mb-3">Say hello</span>
          <h2 className="text-fluid-h2 font-display text-slate-700">{contactSection.heading}</h2>
          <p className="mt-4 max-w-prose text-base leading-relaxed text-ink-muted">
            {contactSection.body}
          </p>

          <ul className="mt-8 space-y-4 text-sm text-ink-soft">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" aria-hidden />
              <span>{contact.address.full}</span>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" aria-hidden />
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
                Get directions <ArrowUpRight className="h-4 w-4" />
              </a>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-card border border-slate-200 bg-cream-50 p-6 shadow-soft sm:p-8">
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
