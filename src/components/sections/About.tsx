import { motion, useScroll, useTransform } from 'motion/react'
import { Gauge, Layers, Users } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useRef } from 'react'
import { about, person } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const pillarIcons: Record<string, LucideIcon> = { layers: Layers, gauge: Gauge, users: Users }

export function About() {
  const figure = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: figure, offset: ['start end', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])

  return (
    <section id="about" aria-labelledby="about-title" className="on-paper relative bg-paper py-24 text-paper-ink sm:py-32">
      <div className="container-x grid grid-cols-1 gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <div ref={figure} className="relative mx-auto w-full max-w-sm lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute inset-0 -translate-x-3 translate-y-3 rounded-[1.75rem] border border-paper-ink/20"
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-paper-2">
                <motion.img
                  src={person.images.about}
                  width={771}
                  height={900}
                  alt={person.images.aboutAlt}
                  loading="lazy"
                  decoding="async"
                  style={{ y: imageY, scale: 1.14 }}
                  className="h-full w-full object-cover object-[50%_30%]"
                />
              </div>
              <div className="absolute -bottom-5 right-4 rounded-2xl bg-paper-ink px-5 py-3.5 text-paper shadow-xl sm:-right-6">
                <p className="eyebrow text-[0.62rem] text-accent">Based in</p>
                <p className="mt-0.5 text-sm font-medium">{person.location}</p>
              </div>
            </div>
          </Reveal>
        </div>

        <div>
          <SectionHeading
            tone="light"
            index="01"
            eyebrow={about.eyebrow}
            title={<span id="about-title">{about.heading}</span>}
          />

          <div className="mt-10 space-y-6 text-[1.05rem] leading-[1.75] text-paper-muted">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <p className={i === 0 ? 'text-xl leading-relaxed text-paper-ink sm:text-[1.35rem]' : ''}>{p}</p>
              </Reveal>
            ))}
          </div>

          <ul className="mt-12 grid gap-4 sm:grid-cols-3">
            {about.pillars.map((pillar, i) => {
              const Icon = pillarIcons[pillar.icon] ?? Layers
              return (
                <Reveal as="li" key={pillar.title} delay={i * 0.08}>
                  <div className="h-full rounded-2xl border border-paper-line bg-white/55 p-5 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_24px_50px_-28px_rgb(21_20_18/0.45)]">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-paper-ink text-accent">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-[0.98rem] font-semibold">{pillar.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-paper-muted">{pillar.text}</p>
                  </div>
                </Reveal>
              )
            })}
          </ul>

          <Reveal>
            <dl className="mt-12 divide-y divide-paper-line border-y border-paper-line">
              {about.focus.map((row) => (
                <div key={row.label} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
                  <dt className="eyebrow text-accent-strong">{row.label}</dt>
                  <dd className="text-[0.95rem] text-paper-ink">{row.text}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
