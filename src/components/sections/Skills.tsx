import { AnimatePresence, motion } from 'motion/react'
import { useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { coreExpertise, skillCategories, softSkills } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { TechIcon, techColor } from '../ui/TechIcon'

export function Skills() {
  const [activeId, setActiveId] = useState(skillCategories[0].id)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const activeIndex = skillCategories.findIndex((c) => c.id === activeId)
  const category = skillCategories[activeIndex]

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const keys = ['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft', 'Home', 'End']
    if (!keys.includes(e.key)) return
    e.preventDefault()
    const last = skillCategories.length - 1
    let next = activeIndex
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = activeIndex === last ? 0 : activeIndex + 1
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = activeIndex === 0 ? last : activeIndex - 1
    if (e.key === 'Home') next = 0
    if (e.key === 'End') next = last
    setActiveId(skillCategories[next].id)
    tabRefs.current[next]?.focus()
  }

  return (
    <section id="skills" aria-labelledby="skills-title" className="on-paper relative bg-paper py-24 text-paper-ink sm:py-32">
      <div className="container-x">
        <SectionHeading
          tone="light"
          index="03"
          eyebrow="Technical skills"
          title={<span id="skills-title">The tools I reach for.</span>}
          description="A practical stack for building, scaling and shipping enterprise web applications — grouped by what each tool does for the product."
        />

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12">
          <div
            role="tablist"
            aria-label="Skill categories"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden"
          >
            {skillCategories.map((c, i) => {
              const selected = c.id === activeId
              return (
                <button
                  key={c.id}
                  ref={(el) => {
                    tabRefs.current[i] = el
                  }}
                  role="tab"
                  id={`tab-${c.id}`}
                  type="button"
                  aria-selected={selected}
                  aria-controls={`panel-${c.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveId(c.id)}
                  className={`relative flex shrink-0 items-center justify-between gap-4 rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors duration-300 ${
                    selected ? 'text-paper' : 'text-paper-muted hover:text-paper-ink'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="skill-tab"
                      className="absolute inset-0 rounded-xl bg-paper-ink"
                      transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                    />
                  )}
                  <span className="relative whitespace-nowrap">{c.title}</span>
                  <span className={`relative font-mono text-[0.7rem] ${selected ? 'text-accent' : 'text-paper-muted/70'}`}>
                    {String(c.skills.length).padStart(2, '0')}
                  </span>
                </button>
              )
            })}
          </div>

          <div role="tabpanel" id={`panel-${category.id}`} aria-labelledby={`tab-${category.id}`} tabIndex={0} className="min-h-[22rem] outline-offset-8">
            <p className="text-sm text-paper-muted">{category.blurb}</p>
            <AnimatePresence mode="wait" initial={false}>
              <motion.ul
                key={category.id}
                initial="hidden"
                animate="show"
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
                variants={{ show: { transition: { staggerChildren: 0.05 } } }}
                className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
              >
                {category.skills.map((skill) => {
                  const color = techColor(skill.icon)
                  return (
                    <motion.li
                      key={skill.name}
                      variants={{
                        hidden: { opacity: 0, y: 16 },
                        show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
                      }}
                    >
                      <div className="group h-full rounded-2xl border border-paper-line bg-white/60 p-5 transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1 hover:border-paper-ink/25 hover:shadow-[0_26px_50px_-30px_rgb(21_20_18/0.5)]">
                        <span
                          className="grid h-12 w-12 place-items-center rounded-xl transition-transform duration-500 group-hover:scale-105"
                          style={{ backgroundColor: `color-mix(in srgb, ${color} 11%, white)` }}
                        >
                          <TechIcon name={skill.icon} size={24} />
                        </span>
                        <h3 className="mt-4 text-[1rem] font-semibold tracking-tight">{skill.name}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-paper-muted">{skill.note}</p>
                      </div>
                    </motion.li>
                  )
                })}
              </motion.ul>
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-16 grid gap-10 border-t border-paper-line pt-10 md:grid-cols-2">
          <Reveal>
            <h3 className="eyebrow text-accent-strong">Core expertise</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {coreExpertise.map((item) => (
                <li key={item} className="rounded-full border border-paper-ink/15 bg-white/50 px-3.5 py-1.5 text-sm">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08}>
            <h3 className="eyebrow text-accent-strong">Working style</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {softSkills.map((item) => (
                <li key={item} className="rounded-full border border-paper-ink/15 px-3.5 py-1.5 text-sm text-paper-muted">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
