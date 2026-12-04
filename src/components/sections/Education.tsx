import { GraduationCap } from 'lucide-react'
import { education } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="relative py-24 sm:py-28">
      <div className="container-x grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-20">
        <SectionHeading index="06" eyebrow="Education" title={<span id="education-title">Where it started.</span>} />
        <Reveal delay={0.1}>
          <div className="flex gap-5 rounded-3xl border border-line bg-surface p-6 sm:gap-6 sm:p-8">
            <span className="hidden h-14 w-14 shrink-0 place-items-center rounded-2xl border border-line-strong bg-white/[0.03] text-accent sm:grid">
              <GraduationCap size={26} aria-hidden="true" />
            </span>
            <div className="flex-1">
              <p className="eyebrow text-accent">{education.period}</p>
              <h3 className="display mt-3 text-3xl text-fg sm:text-[2.1rem]">{education.degree}</h3>
              <p className="mt-2 text-muted">{education.school}</p>
              <p className="mt-5 inline-flex rounded-full border border-line-strong px-3.5 py-1.5 font-mono text-xs text-fg">
                {education.detail}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
