import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { ease } from '../lib/motion'

interface RevealProps {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}

/**
 * Scroll reveal: fade + slide + subtle scale, once. Transform and opacity only.
 * Reduced motion is handled globally by <MotionConfig reducedMotion="user">.
 */
export function Reveal({ children, delay = 0, y = 28, className }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration: 0.85, delay, ease }}
    >
      {children}
    </motion.div>
  )
}
