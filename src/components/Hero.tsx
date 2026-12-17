import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useRef } from 'react'
import { profile, socials } from '../data/site'
import { heroBaseDelay } from '../lib/intro'
import { ease } from '../lib/motion'
import { CircuitArt } from './CircuitArt'
import { GitHubIcon, LinkedInIcon } from './icons'

const words = profile.headline.split(' ')
const ACCENT_FROM = 5 // "Software, AI & Engineering."

export function Hero() {
  const artRef = useRef<HTMLDivElement>(null)
  const frame = useRef(0)

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || !artRef.current) return
    const { clientX, clientY } = e
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      const px = (clientX / window.innerWidth - 0.5) * 2
      const py = (clientY / window.innerHeight - 0.5) * 2
      artRef.current?.style.setProperty('--px', px.toFixed(3))
      artRef.current?.style.setProperty('--py', py.toFixed(3))
    })
  }

  const d = heroBaseDelay

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16"
      onPointerMove={onPointerMove}
    >
      {/* Technical background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="grid-pattern absolute inset-0" />
        <div className="absolute -top-40 right-[-10%] h-[40rem] w-[40rem] rounded-full bg-techblue/25 blur-[140px]" />
        <div className="absolute bottom-[-12rem] left-[-8%] h-[26rem] w-[26rem] rounded-full bg-crimson/10 blur-[140px]" />
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.div
            className="mb-8 inline-flex items-center gap-3 rounded-full border border-line bg-navy-raised/60 px-4 py-2"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: d, ease }}
          >
            <span aria-hidden="true" className="status-dot h-2 w-2 rounded-full bg-amber" />
            <span className="label-mono text-muted">
              {profile.status} · {profile.location}
            </span>
          </motion.div>

          <motion.p
            className="text-neon-yellow mb-5 font-display text-xl md:text-2xl"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: d + 0.08, ease }}
          >
            {profile.greeting}
          </motion.p>

          <h1 className="text-[2.6rem] font-semibold leading-[1.04] text-white sm:text-6xl lg:text-[4.4rem]">
            <span className="sr-only">{profile.headline}</span>
            <span
              aria-hidden="true"
              className="flex flex-wrap gap-x-[0.28em] drop-shadow-[0_0_20px_rgb(61_155_255/0.45)]"
            >
              {words.map((word, i) => (
                <span key={`${word}-${i}`} className="inline-block overflow-hidden pb-[0.12em]">
                  <motion.span
                    className={`inline-block ${i >= ACCENT_FROM ? 'text-white' : 'text-ink/80'}`}
                    initial={{ y: '112%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1, delay: d + 0.2 + i * 0.07, ease }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </span>
          </h1>

          <motion.p
            className="mt-8 max-w-xl text-lg text-muted md:text-xl"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: d + 0.95, ease }}
          >
            {profile.intro}
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap items-center gap-4"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: d + 1.15, ease }}
          >
            <a
              href="#projects"
              className="neon-btn group inline-flex items-center gap-3 rounded-md bg-crimson px-6 py-3.5 font-medium text-white active:scale-[0.98]"
            >
              Explore My Work
              <ArrowRight
                size={18}
                className="transition-transform duration-500 group-hover:translate-x-1.5"
              />
            </a>
            <a
              href="#contact"
              className="neon-outline inline-flex items-center gap-3 rounded-md px-6 py-3.5 font-medium"
            >
              Get In Touch
            </a>
          </motion.div>

          <motion.ul
            className="mt-10 flex items-center gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: d + 1.35, ease }}
          >
            <li>
              <a
                href={socials.github.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Saad on GitHub (opens in a new tab)"
                className="neon-icon grid h-11 w-11 place-items-center rounded-md border text-neon-blue transition-[color,border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-neon-yellow hover:text-neon-yellow"
              >
                <GitHubIcon className="h-5 w-5" />
              </a>
            </li>
            <li>
              <a
                href={socials.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Saad on LinkedIn (opens in a new tab)"
                className="neon-icon grid h-11 w-11 place-items-center rounded-md border text-neon-blue transition-[color,border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-neon-yellow hover:text-neon-yellow"
              >
                <LinkedInIcon className="h-5 w-5" />
              </a>
            </li>
          </motion.ul>
        </div>

        <motion.div
          ref={artRef}
          className="relative mx-auto hidden aspect-square w-full max-w-[34rem] sm:block"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: d + 0.3, ease }}
        >
          <CircuitArt />
        </motion.div>
      </div>
    </section>
  )
}
