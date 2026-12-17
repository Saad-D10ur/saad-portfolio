import { AnimatePresence, motion, useScroll } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { nav } from '../data/site'
import { ease } from '../lib/motion'
import { Monogram } from './icons'
import { useScrollSpy } from './useScrollSpy'

const sectionIds = nav.map((item) => item.id)

export function Navbar() {
  const active = useScrollSpy(sectionIds)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ${
        scrolled || open
          ? 'border-b border-line bg-navy/85 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8"
      >
        <a
          href="#top"
          className="group flex items-center gap-3"
          aria-label="Saad, back to top"
          onClick={() => setOpen(false)}
        >
          <Monogram className="h-8 w-8 transition-transform duration-500 group-hover:rotate-[30deg]" />
          <span className="font-display text-lg font-semibold tracking-[0.18em] text-white">
            SAAD
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {nav.map((item) => {
            const isActive = active === item.id
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative block px-3 py-2 text-sm transition-colors duration-300 ${
                    isActive ? 'text-white' : 'text-muted hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute inset-x-3 -bottom-px h-0.5 bg-neon-pink shadow-[0_0_10px_2px_rgb(255_45_107/0.85)]"
                      transition={{ duration: 0.5, ease }}
                    />
                  ) : null}
                </a>
              </li>
            )
          })}
        </ul>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-md border border-line text-white transition-colors hover:border-line-strong md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="overflow-hidden border-t border-line md:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease }}
          >
            <ul className="mx-auto flex max-w-6xl flex-col px-5 py-3">
              {nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={active === item.id ? 'true' : undefined}
                    className={`flex items-center justify-between border-b border-line py-3.5 text-base ${
                      active === item.id ? 'text-white' : 'text-muted'
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full ${
                        active === item.id ? 'bg-crimson' : 'bg-transparent'
                      }`}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-neon-yellow shadow-[0_0_8px_1px_rgb(255_210_63/0.8)]"
        style={{ scaleX: scrollYProgress }}
      />
    </header>
  )
}
