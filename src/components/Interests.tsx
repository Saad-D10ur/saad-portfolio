import { Brain, Code, Cpu, Wrench } from 'lucide-react'
import type { ComponentType } from 'react'
import { interests } from '../data/interests'
import type { InterestIcon } from '../data/interests'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const icons: Record<InterestIcon, ComponentType<{ size?: number; strokeWidth?: number }>> = {
  brain: Brain,
  code: Code,
  cpu: Cpu,
  wrench: Wrench,
}

export function Interests() {
  return (
    <section id="interests" className="relative py-24 md:py-32">
      <div aria-hidden="true" className="dot-pattern pointer-events-none absolute inset-0 opacity-30 [mask-image:linear-gradient(to_bottom,transparent,#000_30%,#000_70%,transparent)]" />
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          index="02"
          eyebrow="Technical interests"
          title="Where my curiosity goes."
          description="These are areas I am exploring and learning, not claims of professional expertise. What I actually use in projects is listed under Skills."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {interests.map((item, i) => {
            const Icon = icons[item.icon]
            return (
              <Reveal key={item.id} delay={(i % 2) * 0.1}>
                <article className="surface neon-card group relative h-full overflow-hidden rounded-xl p-7 hover:-translate-y-1">
                  {/* Corner registration marks */}
                  <span aria-hidden="true" className="absolute top-3 left-3 h-2.5 w-2.5 border-t border-l border-line-strong transition-colors duration-500 group-hover:border-amber" />
                  <span aria-hidden="true" className="absolute right-3 bottom-3 h-2.5 w-2.5 border-r border-b border-line-strong transition-colors duration-500 group-hover:border-amber" />

                  <div className="mb-6 flex items-start justify-between">
                    <div className="grid h-12 w-12 place-items-center rounded-lg border border-line-strong bg-navy/60 text-neon-yellow shadow-[0_0_16px_rgb(255_210_63/0.25)] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105">
                      <Icon size={24} strokeWidth={1.6} />
                    </div>
                    <span className="label-mono text-faint">{item.code}</span>
                  </div>
                  <h3 className="mb-3 text-2xl font-semibold text-white">{item.title}</h3>
                  <p className="mb-6 text-muted">{item.description}</p>
                  <ul className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <li
                        key={tag}
                        className="label-mono rounded border border-line px-2.5 py-1 text-[0.65rem] text-muted"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
