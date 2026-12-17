import { motion } from 'framer-motion'
import { Award, ExternalLink, GraduationCap } from 'lucide-react'
import { certifications, education } from '../data/education'
import { ease } from '../lib/motion'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Education() {
  return (
    <section id="education" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          index="05"
          eyebrow="Education & certifications"
          title="Academic path and continued learning."
        />

        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Academic timeline */}
          <div>
            <h3 className="label-mono mb-8 flex items-center gap-3 text-amber">
              <GraduationCap size={16} aria-hidden="true" /> Academic background
            </h3>
            <ol className="relative ml-2 space-y-10 pl-8">
              <motion.span
                aria-hidden="true"
                className="absolute top-1 bottom-1 left-0 w-px origin-top bg-gradient-to-b from-crimson via-techblue to-transparent"
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, margin: '0px 0px -120px 0px' }}
                transition={{ duration: 1.4, ease }}
              />
              {education.map((entry, i) => (
                <li key={entry.id} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute top-2 -left-[2.4rem] h-3 w-3 rounded-full border-2 border-navy ${
                      entry.status === 'In progress'
                        ? 'bg-neon-yellow shadow-[0_0_12px_rgb(255_210_63/0.9)]'
                        : 'bg-neon-pink shadow-[0_0_12px_rgb(255_45_107/0.9)]'
                    }`}
                  />
                  <Reveal delay={i * 0.12} y={18}>
                    <div className="surface rounded-xl p-6">
                      <p className="label-mono mb-3 text-faint">{entry.status}</p>
                      <h4 className="mb-1 text-xl font-semibold text-white">{entry.title}</h4>
                      <p className="mb-3 text-amber">{entry.detail}</p>
                      <ul className="space-y-1.5 text-muted">
                        {entry.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="label-mono mb-8 flex items-center gap-3 text-amber">
              <Award size={16} aria-hidden="true" /> Certificates
            </h3>
            <ul className="space-y-4">
              {certifications.map((cert, i) => (
                <li key={cert.id}>
                  <Reveal delay={i * 0.1} y={18}>
                    <div className="surface neon-card group flex items-start justify-between gap-4 rounded-xl p-5">
                      <div>
                        <h4 className="text-lg font-semibold text-white">{cert.title}</h4>
                        <p className="text-muted">{cert.issuer}</p>
                        {cert.date || cert.credentialId ? (
                          <p className="label-mono mt-3 text-faint">
                            {[cert.date, cert.credentialId && `ID ${cert.credentialId}`]
                              .filter(Boolean)
                              .join(' · ')}
                          </p>
                        ) : null}
                      </div>
                      {cert.url ? (
                        <a
                          href={cert.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View credential for ${cert.title} (opens in a new tab)`}
                          className="grid h-10 w-10 shrink-0 place-items-center rounded-md border border-line text-muted transition-colors hover:border-amber hover:text-amber"
                        >
                          <ExternalLink size={16} />
                        </a>
                      ) : (
                        <Award
                          size={22}
                          aria-hidden="true"
                          className="mt-1 shrink-0 text-line-strong transition-colors duration-500 group-hover:text-amber"
                        />
                      )}
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
