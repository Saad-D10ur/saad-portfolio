import { BookOpen, Camera, Cpu, Gamepad2 } from 'lucide-react'
import type { ComponentType } from 'react'
import { beyondItems, photographyGallery } from '../data/beyond'
import type { BeyondItem } from '../data/beyond'
import { assetUrl } from '../lib/assets'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const icons: Record<BeyondItem['icon'], ComponentType<{ size?: number; strokeWidth?: number }>> = {
  camera: Camera,
  cpu: Cpu,
  gamepad: Gamepad2,
  book: BookOpen,
}

export function Beyond() {
  return (
    <section id="beyond" className="relative py-24 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading index="06" eyebrow="Beyond code" title="Outside the editor." />

        <ul className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {beyondItems.map((item, i) => {
            const Icon = icons[item.icon]
            return (
              <li key={item.id} className="bg-navy">
                <Reveal delay={i * 0.08} y={16} className="h-full">
                  <div className="group h-full p-6 transition-colors duration-500 hover:bg-navy-raised">
                    <span className="text-neon-yellow inline-block transition-transform duration-500 group-hover:-translate-y-0.5">
                      <Icon size={22} strokeWidth={1.6} />
                    </span>
                    <h3 className="mt-5 mb-2 text-lg font-semibold text-white">{item.title}</h3>
                    <p className="text-sm text-muted">{item.text}</p>
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ul>

        {photographyGallery.length > 0 ? (
          <div className="mt-12">
            <h3 className="label-mono text-neon-yellow mb-6">Through my lens</h3>
            <ul className="grid grid-cols-2 gap-4 lg:grid-cols-6">
              {photographyGallery.map((photo, i) => (
                <li key={photo.src} className={i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'}>
                  <Reveal delay={(i % 3) * 0.08} y={16}>
                    <div className="neon-card overflow-hidden rounded-xl border border-line">
                      <img
                        src={assetUrl(photo.src)}
                        alt={photo.alt}
                        loading="lazy"
                        className={`w-full object-cover transition-transform ${
                          i < 3 ? 'aspect-[3/4]' : 'aspect-[3/4] lg:aspect-[4/3]'
                        } duration-[900ms] ease-[var(--ease-cine)] hover:scale-[1.05]`}
                      />
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  )
}
