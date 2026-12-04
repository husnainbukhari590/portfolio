import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import { useRef, useState } from 'react'
import { experience } from '../../data/portfolio'
import type { Experience as ExperienceItem } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

function Entry({ item, index }: { item: ExperienceItem; index: number }) {
  const [expanded, setExpanded] = useState(false)
  const panelId = `exp-more-${index}`
  const current = index === 0

  return (
    <li className="relative pl-9 sm:pl-14">
      {/* node on the rail */}
      <span
        aria-hidden="true"
        className={`absolute left-0 top-7 grid h-[15px] w-[15px] -translate-x-1/2 place-items-center rounded-full border bg-ink ${
          current ? 'border-accent' : 'border-line-strong'
        }`}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${current ? 'bg-accent' : 'bg-dim'}`} />
      </span>

      <Reveal as="article">
        <div className="group rounded-3xl border border-line bg-surface p-6 transition-colors duration-500 hover:border-line-strong sm:p-8">
          <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="eyebrow text-accent">{item.period}</p>
              <h3 className="display mt-3 text-3xl text-fg sm:text-4xl">{item.role}</h3>
              <p className="mt-1.5 text-muted">
                <span className="text-fg">{item.company}</span> · {item.location}
              </p>
            </div>
            {current && (
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                Current role
              </span>
            )}
          </header>

          <ul className="mt-6 space-y-3.5 text-[0.95rem] leading-relaxed text-muted">
            {item.highlights.map((line) => (
              <li key={line} className="flex gap-3">
                <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-accent/70" />
                <span>{line}</span>
              </li>
            ))}
          </ul>

          {item.more && (
            <>
              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.div
                    id={panelId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <ul className="space-y-3.5 pt-3.5 text-[0.95rem] leading-relaxed text-muted">
                      {item.more.map((line) => (
                        <li key={line} className="flex gap-3">
                          <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-accent/70" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setExpanded((v) => !v)}
                className="mt-5 inline-flex items-center gap-1.5 text-sm text-fg/80 transition-colors hover:text-accent"
              >
                {expanded ? 'Show less' : `Show ${item.more.length} more`}
                <ChevronDown
                  size={15}
                  aria-hidden="true"
                  className={`transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
                />
              </button>
            </>
          )}

          <ul className="mt-7 flex flex-wrap gap-2 border-t border-line pt-6" aria-label="Technologies used">
            {item.tech.map((t) => (
              <li key={t} className="rounded-full border border-line bg-white/[0.03] px-3 py-1 font-mono text-[0.72rem] text-muted">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </li>
  )
}

const allTech = Array.from(new Set(experience.flatMap((e) => e.tech)))

export function Experience() {
  const rail = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: rail, offset: ['start 70%', 'end 55%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  return (
    <section id="experience" aria-labelledby="experience-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          index="02"
          eyebrow="Experience"
          title={
            <span id="experience-title">
              From components to <em className="text-accent">enterprise</em> architecture.
            </span>
          }
          description="From React components to the architecture behind multi-module enterprise platforms."
        />

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-16">
          <div className="relative">
            <div aria-hidden="true" className="absolute bottom-0 left-0 top-0 w-px -translate-x-1/2 bg-line" />
            <motion.div
              aria-hidden="true"
              style={{ scaleY: progress }}
              className="absolute bottom-0 left-0 top-0 w-px origin-top -translate-x-1/2 bg-gradient-to-b from-accent to-accent-strong"
            />
            <ol ref={rail} className="space-y-8">
              {experience.map((item, i) => (
                <Entry key={item.company} item={item} index={i} />
              ))}
            </ol>
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-28 rounded-3xl border border-line bg-surface p-6">
              <p className="eyebrow text-dim">Across all roles</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {allTech.map((t) => (
                  <li key={t} className="rounded-full border border-line bg-white/[0.03] px-3 py-1 font-mono text-[0.72rem] text-muted">
                    {t}
                  </li>
                ))}
              </ul>
              <dl className="mt-7 space-y-4 border-t border-line pt-6 text-sm">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-muted">Companies</dt>
                  <dd className="display text-3xl text-fg">{experience.length}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-muted">Working in industry since</dt>
                  <dd className="display text-3xl text-fg">2022</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
