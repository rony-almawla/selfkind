import { motion } from 'framer-motion'

/**
 * Scroll-triggered reveal wrapper. Animates once when it enters the viewport.
 * Framer Motion automatically respects prefers-reduced-motion via the
 * MotionConfig set in App.jsx, so reduced-motion users get an instant render.
 */
export function Reveal({ children, delay = 0, y = 24, className, as = 'div', ...rest }) {
  const MotionTag = motion[as] || motion.div
  return (
    <MotionTag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}
