import { useState } from 'react'

/**
 * Lazy-loaded image with a soft fade-in, aspect-ratio box (no layout shift)
 * and an optional "placeholder" ribbon for images awaiting authorized assets.
 */
export function SmartImage({ image, className = '', imgClassName = '', priority = false }) {
  const [loaded, setLoaded] = useState(false)
  if (!image) return null

  return (
    <div
      className={`relative overflow-hidden bg-cream-200 ${className}`}
      style={{ aspectRatio: image.aspect || '1 / 1' }}
    >
      <img
        src={image.src}
        alt={image.alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={`h-full w-full object-cover transition-all duration-700 ease-brand ${
          loaded ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
        } ${imgClassName}`}
      />
      {image.placeholder && (
        <span className="pointer-events-none absolute left-2 top-2 rounded-sm bg-slate-700/75 px-2 py-0.5 text-[0.6rem] font-medium uppercase tracking-wider text-cream-50">
          Placeholder
        </span>
      )}
    </div>
  )
}
