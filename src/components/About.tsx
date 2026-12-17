import { MapPin } from 'lucide-react'
import { about, aboutPhoto } from '../data/site'
import { assetUrl } from '../lib/assets'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading index="01" eyebrow="About me" title="Curious by default, builder by habit." />

        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <Reveal>
            {aboutPhoto.src ? (
              <img
                src={assetUrl(aboutPhoto.src)}
                alt={aboutPhoto.alt}
                loading="lazy"
                className="mb-10 aspect-[4/5] w-full max-w-xs rounded-xl border border-neon-blue/60 object-cover object-[50%_38%] shadow-[0_0_30px_rgb(61_155_255/0.35)]"
              />
            ) : null}
            <p className="font-display text-2xl leading-snug text-white md:text-3xl">{about.lead}</p>

            <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line">
              {about.highlights.map((item) => (
                <div key={item.label} className="bg-navy p-5">
                  <dt className="label-mono mb-2 flex items-center gap-2 text-faint">
                    {item.label === 'Based in' ? <MapPin size={12} aria-hidden="true" /> : null}
                    {item.label}
                  </dt>
                  <dd className="font-display text-lg text-white">{item.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <div className="space-y-6">
            {about.paragraphs.map((text, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="flex gap-5">
                  <span
                    aria-hidden="true"
                    className="label-mono mt-1.5 w-6 shrink-0 text-amber"
                  >
                    0{i + 1}
                  </span>
                  <p className="text-lg text-muted">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
