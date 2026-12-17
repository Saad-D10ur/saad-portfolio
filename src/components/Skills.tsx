import { skillCategories, skillStatusLabel } from '../data/skills'
import type { SkillStatus } from '../data/skills'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const dot: Record<SkillStatus, string> = {
  used: 'bg-neon-yellow shadow-[0_0_8px_rgb(255_210_63/0.9)]',
  learning: 'bg-neon-blue shadow-[0_0_8px_rgb(61_155_255/0.9)]',
  exploring: 'border border-faint bg-transparent',
}

export function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          index="04"
          eyebrow="Skills & technologies"
          title="What I use, and what I am learning."
          description="No percentages and no inflated bars: each item shows an honest status."
        />

        <Reveal className="mb-10">
          <ul className="flex flex-wrap gap-x-7 gap-y-3" aria-label="Legend">
            {(Object.keys(skillStatusLabel) as SkillStatus[]).map((status) => (
              <li key={status} className="flex items-center gap-2.5 text-sm text-muted">
                <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${dot[status]}`} />
                {skillStatusLabel[status]}
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, i) => (
            <Reveal key={category.id} delay={(i % 3) * 0.08}>
              <section
                aria-labelledby={`skills-${category.id}`}
                className="surface neon-card h-full rounded-xl p-6"
              >
                <h3 id={`skills-${category.id}`} className="mb-1 text-xl font-semibold text-white">
                  {category.title}
                </h3>
                <p className="mb-5 text-sm text-faint">{category.note}</p>
                <ul className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="inline-flex items-center gap-2.5 rounded-md border border-line bg-navy/50 px-3 py-2 text-sm text-ink transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-neon-yellow/70 hover:shadow-[0_0_14px_rgb(255_210_63/0.3)]"
                    >
                      <span aria-hidden="true" className={`h-2 w-2 shrink-0 rounded-full ${dot[skill.status]}`} />
                      {skill.name}
                      <span className="sr-only"> ({skillStatusLabel[skill.status]})</span>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
