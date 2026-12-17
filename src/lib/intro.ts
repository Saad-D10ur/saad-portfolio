export const INTRO_KEY = 'saad-portfolio:intro-seen'

/**
 * Evaluated once at load: the intro plays only on the first visit of a
 * browser session, and never for visitors who prefer reduced motion.
 * Any failure (privacy modes, blocked storage) simply skips the intro.
 */
export const introWillPlay: boolean = (() => {
  try {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    return !reduced && sessionStorage.getItem(INTRO_KEY) !== '1'
  } catch {
    return false
  }
})()

/** Hero reveals start while the intro panels are opening. */
export const heroBaseDelay = introWillPlay ? 1.9 : 0.1
