import { Reveal } from '../animations/Reveal'

/** Centered editorial section heading with optional eyebrow + intro copy. */
export function SectionHeading({ eyebrow, title, children, align = 'center', className = '' }) {
  const alignment = align === 'center' ? 'items-center text-center' : 'items-start text-left'
  return (
    <Reveal className={`flex flex-col ${alignment} ${className}`}>
      {eyebrow && <span className="eyebrow mb-3">{eyebrow}</span>}
      <h2 className="text-fluid-h2 font-display text-slate-700">{title}</h2>
      {children && (
        <p className="mt-4 max-w-prose text-base leading-relaxed text-ink-muted">{children}</p>
      )}
      <span
        aria-hidden
        className={`mt-6 block h-px w-16 bg-slate-300 ${align === 'center' ? 'mx-auto' : ''}`}
      />
    </Reveal>
  )
}
