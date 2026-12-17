import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { profile } from '../data/site'
import { INTRO_KEY, introWillPlay } from '../lib/intro'
import { ease } from '../lib/motion'

/**
 * Cinematic intro (~2.5 s). It is a purely visual overlay:
 *  - the real page is already rendered underneath,
 *  - it is hidden from assistive tech,
 *  - any key press or click skips it,
 *  - a failsafe timer removes it even if an animation fails,
 *  - it plays once per browser session and never under reduced motion.
 */
export function Intro() {
  const [visible, setVisible] = useState(introWillPlay)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    if (!visible) return

    const finish = () => {
      try {
        sessionStorage.setItem(INTRO_KEY, '1')
      } catch {
        /* storage unavailable: the intro may replay, which is harmless */
      }
      setVisible(false)
    }

    const timers = [
      window.setTimeout(() => setExiting(true), 1700),
      window.setTimeout(finish, 2600),
      window.setTimeout(finish, 4000), // failsafe
    ]

    window.addEventListener('keydown', finish, { once: true })
    window.addEventListener('pointerdown', finish, { once: true })

    return () => {
      timers.forEach(window.clearTimeout)
      window.removeEventListener('keydown', finish)
      window.removeEventListener('pointerdown', finish)
    }
  }, [visible])

  if (!visible) return null

  const letters = profile.name.toUpperCase().split('')

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden" aria-hidden="true">
      {/* Two panels that part horizontally */}
      <motion.div
        className="absolute inset-y-0 left-0 w-1/2 bg-navy"
        animate={{ x: exiting ? '-101%' : '0%' }}
        transition={{ duration: 0.85, ease }}
      />
      <motion.div
        className="absolute inset-y-0 right-0 w-1/2 bg-navy"
        animate={{ x: exiting ? '101%' : '0%' }}
        transition={{ duration: 0.85, ease }}
      />
      {/* Seam line */}
      <motion.div
        className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-crimson"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: exiting ? 0 : 1, opacity: exiting ? 0 : 0.7 }}
        transition={{ duration: exiting ? 0.35 : 0.9, ease }}
      />

      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center gap-6"
        animate={{ opacity: exiting ? 0 : 1, scale: exiting ? 1.04 : 1 }}
        transition={{ duration: 0.45, ease }}
      >
        <svg viewBox="0 0 96 96" className="h-20 w-20 md:h-24 md:w-24" fill="none">
          <motion.path
            d="M48 6 84 27v42L48 90 12 69V27Z"
            stroke="#0B368C"
            strokeWidth="3"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9, ease }}
          />
          <motion.path
            d="M60 36H40a8 8 0 0 0 0 16h16a8 8 0 0 1 0 16H36"
            stroke="#F2B90F"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9, delay: 0.25, ease }}
          />
          <motion.circle
            cx="60"
            cy="36"
            r="4.5"
            fill="#D9073F"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.9, ease }}
          />
          <motion.circle
            cx="36"
            cy="68"
            r="4.5"
            fill="#D9073F"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 1.0, ease }}
          />
        </svg>

        <div className="flex overflow-hidden pb-1" style={{ gap: '0.18em' }}>
          {letters.map((letter, i) => (
            <motion.span
              key={`${letter}-${i}`}
              className="block font-display text-6xl font-semibold text-white md:text-8xl"
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.55 + i * 0.07, ease }}
            >
              {letter}
            </motion.span>
          ))}
        </div>

        <motion.p
          className="label-mono text-center text-muted"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.0, ease }}
        >
          {profile.subtitle}
        </motion.p>
      </motion.div>
    </div>
  )
}
