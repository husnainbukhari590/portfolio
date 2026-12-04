import { Award, Bot, Boxes, Building2, Globe2, Users } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { achievements } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const icons: LucideIcon[] = [Award, Building2, Boxes, Bot, Globe2, Users]

export function Achievements() {
  return (
    <section id="achievements" aria-labelledby="achievements-title" className="relative border-t border-line bg-surface py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          index="05"
          eyebrow="Achievements & highlights"
          title={
            <span id="achievements-title">
              Recognition earned <em className="text-accent">through delivery.</em>
            </span>
          }
        />

        <ul className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-6">
          {achievements.map((a, i) => {
            const Icon = icons[i] ?? Award
            const large = i < 2
            return (
              <Reveal
                as="li"
                key={a.title}
                delay={(i % 3) * 0.08}
                className={large ? 'md:col-span-3' : 'md:col-span-2'}
              >
                <div
                  className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-ink p-6 transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-accent/40 sm:p-8 ${
                    large ? 'min-h-[17rem]' : 'min-h-[14rem]'
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[radial-gradient(closest-side,rgb(227_183_120/0.14),transparent)] opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                  />
                  <div className="flex items-start justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-line-strong bg-white/[0.03] text-accent">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    {a.stat && (
                      <p className="text-right">
                        <span className="display block text-6xl leading-none text-fg sm:text-7xl">{a.stat}</span>
                        <span className="eyebrow mt-2 block text-[0.62rem] text-dim">{a.statLabel}</span>
                      </p>
                    )}
                  </div>
                  <h3 className="mt-auto pt-8 text-lg font-semibold tracking-tight text-fg">{a.title}</h3>
                  <p className="mt-2 text-[0.93rem] leading-relaxed text-muted">{a.detail}</p>
                </div>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
