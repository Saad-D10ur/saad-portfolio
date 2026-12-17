import { motion } from 'framer-motion'
import { Check, ExternalLink, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import type { Project } from '../data/projects'
import { ease } from '../lib/motion'
import { GitHubIcon } from './icons'
import { ScreenshotPlaceholder } from './ScreenshotPlaceholder'
import { StatusBadge } from './StatusBadge'

interface ProjectModalProps {
  project: Project
  onClose: () => void
}

const assetUrl = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key !== 'Tab' || !panelRef.current) return
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus()
    }
  }, [onClose])

  const titleId = `project-title-${project.id}`

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div
        className="absolute inset-0 bg-navy-deep/85 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative max-h-[92svh] w-full max-w-4xl overflow-y-auto rounded-t-2xl border border-line-strong bg-navy shadow-2xl sm:rounded-2xl"
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.98 }}
        transition={{ duration: 0.55, ease }}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 z-10 grid h-10 w-10 place-items-center rounded-md border border-line-strong bg-navy/80 text-white backdrop-blur transition-colors hover:border-crimson hover:text-crimson"
        >
          <X size={18} />
        </button>

        <div className="grid gap-px bg-line">
          {project.screenshots.length > 0 ? (
            <div className="flex snap-x snap-mandatory gap-px overflow-x-auto bg-line">
              {project.screenshots.map((shot) => (
                <img
                  key={shot.src}
                  src={assetUrl(shot.src)}
                  alt={shot.alt}
                  loading="lazy"
                  className={`aspect-[16/10] w-full shrink-0 snap-center bg-[#06133F] ${
                    shot.fit === 'contain' ? 'object-contain' : 'object-cover object-top'
                  }`}
                />
              ))}
            </div>
          ) : (
            <ScreenshotPlaceholder name={project.name} className="h-56 w-full bg-[#06133F] sm:h-72" />
          )}
        </div>

        <div className="p-6 sm:p-10">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <StatusBadge status={project.status} />
            <span className="label-mono text-faint">{project.category}</span>
          </div>
          <h3 id={titleId} className="mb-4 text-3xl font-semibold text-white sm:text-4xl">
            {project.name}
          </h3>
          <p className="max-w-2xl text-lg text-muted">{project.description}</p>

          <div className="mt-10 grid gap-10 md:grid-cols-2">
            <div>
              <h4 className="label-mono mb-4 text-amber">Key features</h4>
              <ul className="space-y-3">
                {project.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-muted">
                    <Check size={16} className="mt-1.5 shrink-0 text-amber" aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-8">
              <div>
                <h4 className="label-mono mb-4 text-amber">Technologies</h4>
                <ul className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <li key={tech} className="rounded border border-line-strong px-3 py-1.5 text-sm text-ink">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="label-mono mb-4 text-amber">My contribution</h4>
                <p className="text-muted">{project.contribution}</p>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3 border-t border-line pt-8">
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="neon-btn inline-flex items-center gap-2.5 rounded-md bg-crimson px-5 py-3 font-medium text-white"
              >
                <GitHubIcon className="h-4 w-4" /> View repository
              </a>
            ) : (
              <span
                aria-disabled="true"
                className="inline-flex cursor-not-allowed items-center gap-2.5 rounded-md border border-line px-5 py-3 text-faint"
              >
                <GitHubIcon className="h-4 w-4" /> Repository coming soon
              </span>
            )}
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="neon-outline inline-flex items-center gap-2.5 rounded-md px-5 py-3 font-medium"
              >
                <ExternalLink size={16} /> Live demo
              </a>
            ) : (
              <span
                aria-disabled="true"
                className="inline-flex cursor-not-allowed items-center gap-2.5 rounded-md border border-line px-5 py-3 text-faint"
              >
                <ExternalLink size={16} /> Live demo not available yet
              </span>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
