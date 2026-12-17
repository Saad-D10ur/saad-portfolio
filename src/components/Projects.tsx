import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useCallback, useState } from 'react'
import { projectCategories, projects } from '../data/projects'
import type { Project, ProjectFilter } from '../data/projects'
import { ease } from '../lib/motion'
import { ProjectModal } from './ProjectModal'
import { Reveal } from './Reveal'
import { ScreenshotPlaceholder } from './ScreenshotPlaceholder'
import { SectionHeading } from './SectionHeading'
import { StatusBadge } from './StatusBadge'

const assetUrl = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const cover = project.screenshots[0]

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.6, ease }}
      onPointerMove={onPointerMove}
      className="surface neon-card spotlight group relative flex flex-col overflow-hidden rounded-xl hover:-translate-y-1"
    >
      <div className="relative overflow-hidden border-b border-line">
        <div className="transition-transform duration-[900ms] ease-[var(--ease-cine)] group-hover:scale-[1.05]">
          {cover ? (
            <img
              src={assetUrl(cover.src)}
              alt={cover.alt}
              loading="lazy"
              className={`aspect-[16/10] w-full bg-[#06133F] ${
                cover.fit === 'contain' ? 'object-contain' : 'object-cover object-top'
              }`}
            />
          ) : (
            <ScreenshotPlaceholder name={project.name} className="aspect-[16/10] w-full" />
          )}
        </div>
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-neon-pink shadow-[0_0_12px_2px_rgb(255_45_107/0.9)] transition-transform duration-700 ease-[var(--ease-cine)] group-hover:scale-x-100"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <StatusBadge status={project.status} />
          <span className="label-mono text-faint">{project.category}</span>
        </div>
        <h3 className="mb-2 text-2xl font-semibold text-white">{project.name}</h3>
        <p className="mb-5 text-muted">{project.tagline}</p>

        <ul className="mb-6 flex flex-wrap gap-2">
          {project.technologies.slice(0, 5).map((tech) => (
            <li key={tech} className="rounded border border-line px-2.5 py-1 text-xs text-muted">
              {tech}
            </li>
          ))}
          {project.technologies.length > 5 ? (
            <li className="rounded border border-line px-2.5 py-1 text-xs text-faint">
              +{project.technologies.length - 5}
            </li>
          ) : null}
        </ul>

        <button
          type="button"
          onClick={onOpen}
          aria-haspopup="dialog"
          className="mt-auto inline-flex items-center gap-2 self-start font-medium text-white transition-colors after:absolute after:inset-0 after:content-[''] group-hover:text-neon-yellow"
        >
          View details
          <ArrowUpRight
            size={18}
            aria-hidden="true"
            className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
          <span className="sr-only">of {project.name}</span>
        </button>
      </div>
    </motion.article>
  )
}

export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>('All')
  const [selected, setSelected] = useState<Project | null>(null)
  const close = useCallback(() => setSelected(null), [])

  const visible = projects.filter((p) => filter === 'All' || p.category === filter)

  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          index="03"
          eyebrow="Featured projects"
          title="Things I am building and learning with."
          description="Each project shows its real development status. Open a card for features, technologies and my personal contribution."
        />

        {/* The filter only shows once there is more than one category to filter by. */}
        {projectCategories.length > 2 ? (
        <Reveal className="mb-10">
          <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
            {projectCategories.map((category) => {
              const active = filter === category
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(category)}
                  className={`relative rounded-md border px-4 py-2 text-sm transition-colors duration-300 ${
                    active
                      ? 'border-transparent text-white'
                      : 'border-line text-muted hover:border-line-strong hover:text-white'
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="filter-pill"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-md bg-techblue shadow-[0_0_18px_rgb(61_155_255/0.65)]"
                      transition={{ duration: 0.5, ease }}
                    />
                  ) : null}
                  <span className="relative">{category}</span>
                </button>
              )
            })}
          </div>
        </Reveal>
        ) : null}

        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <ProjectCard key={project.id} project={project} onOpen={() => setSelected(project)} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selected ? <ProjectModal key={selected.id} project={selected} onClose={close} /> : null}
      </AnimatePresence>
    </section>
  )
}
