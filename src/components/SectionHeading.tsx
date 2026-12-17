import { motion } from 'framer-motion'
import { ease } from '../lib/motion'

interface SectionHeadingProps {
  index: string
  eyebrow: string
  title: string
  description?: string
}

export function SectionHeading({ index, eyebrow, title, description }: SectionHeadingProps) {
  return (
    <header className="mb-12 md:mb-16">
      <div className="label-mono text-neon-yellow mb-5 flex items-center gap-4">
        <span>{index}</span>
        <motion.span
          aria-hidden="true"
          className="h-px w-14 origin-left bg-neon-yellow/80 shadow-[0_0_10px_rgb(255_210_63/0.8)]"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease }}
        />
        <span className="text-muted">{eyebrow}</span>
      </div>
      {/* The wrapper is the scroll trigger: a child fully clipped by overflow-hidden never intersects. */}
      <motion.div
        className="overflow-hidden pb-1"
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      >
        <motion.h2
          className="max-w-3xl text-4xl font-semibold text-white md:text-5xl"
          variants={{
            hidden: { y: '105%' },
            shown: { y: 0, transition: { duration: 0.95, ease } },
          }}
        >
          {title}
        </motion.h2>
      </motion.div>
      {description ? (
        <motion.p
          className="mt-5 max-w-2xl text-lg text-muted"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15, ease }}
        >
          {description}
        </motion.p>
      ) : null}
    </header>
  )
}
