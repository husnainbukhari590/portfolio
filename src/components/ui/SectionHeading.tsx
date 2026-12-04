import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

interface SectionHeadingProps {
  eyebrow: string
  index?: string
  title: ReactNode
  description?: ReactNode
  tone?: 'dark' | 'light'
  className?: string
}

export function SectionHeading({ eyebrow, index, title, description, tone = 'dark', className = '' }: SectionHeadingProps) {
  const light = tone === 'light'
  return (
    <div className={`max-w-3xl ${className}`}>
      <Reveal>
        <p className={`eyebrow flex items-center gap-3 ${light ? 'text-accent-strong' : 'text-accent'}`}>
          {index && <span className={light ? 'text-paper-muted' : 'text-dim'}>{index}</span>}
          <span aria-hidden="true" className={`h-px w-8 ${light ? 'bg-paper-ink/25' : 'bg-white/25'}`} />
          {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className={`display mt-5 text-[clamp(2.4rem,5.4vw,4.2rem)] ${light ? 'text-paper-ink' : 'text-fg'}`}>{title}</h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p className={`mt-5 max-w-2xl text-base leading-relaxed sm:text-lg ${light ? 'text-paper-muted' : 'text-muted'}`}>
            {description}
          </p>
        </Reveal>
      )}
    </div>
  )
}
