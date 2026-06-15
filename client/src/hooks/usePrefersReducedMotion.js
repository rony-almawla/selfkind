import { useMediaQuery } from './useMediaQuery'

/**
 * Returns true when the user has requested reduced motion.
 * Use this to skip or shorten JS-driven animations.
 */
export function usePrefersReducedMotion() {
  return useMediaQuery('(prefers-reduced-motion: reduce)')
}
