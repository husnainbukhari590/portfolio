import { motion } from 'motion/react'
import { ArrowDownRight, Download, MapPin } from 'lucide-react'
import { heroStackChips, heroStats, person } from '../../data/portfolio'
import { Button } from '../ui/Button'
import { GithubIcon, LinkedinIcon } from '../ui/SocialIcons'
import { TechIcon } from '../ui/TechIcon'

const ease = [0.22, 1, 0.36, 1] as const

const headlineWords: { text: string; accent?: boolean }[] = [
  { text: 'I build' },
  { text: 'enterprise' },
  { text: 'SaaS' },
  { text: 'platforms' },
  { text: 'that' },
  { text: 'scale.', accent: true },
]

const chipIcons: Record<string, string> = {
  React: 'react',
  'Next.js': 'nextjs',
  'Node.js': 'nodejs',
  TypeScript: 'typescript',
}

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="grain relative isolate overflow-hidden">
      {/* Ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-[10%] -top-[18%] h-[46rem] w-[46rem] animate-drift-a rounded-full bg-[radial-gradient(closest-side,rgb(227_183_120/0.20),transparent)] will-change-transform" />
        <div className="absolute -bottom-[22%] -left-[14%] h-[44rem] w-[44rem] animate-drift-b rounded-full bg-[radial-gradient(closest-side,rgb(88_112_160/0.16),transparent)] will-change-transform" />
        <div className="grid-lines absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="container-x grid min-h-[100svh] grid-cols-1 items-center gap-12 pb-24 pt-28 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10 lg:pb-24 lg:pt-28">
        {/* Copy */}
        <div className="order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease }}
            className="inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-white/[0.04] py-1.5 pl-3 pr-4 text-[0.8rem] text-muted backdrop-blur"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 [animation-duration:2.4s]" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {person.status}
          </motion.div>

          <h1 id="hero-title" className="mt-7">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35, ease }}
              className="eyebrow block text-accent"
            >
              Hi, I’m {person.name}.
            </motion.span>
            <span className="display mt-5 block text-[clamp(2.7rem,6.4vw,5.1rem)] text-fg">
              {headlineWords.map((word, i) => (
                <span key={word.text} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
                  <motion.span
                    className={`inline-block ${word.accent ? 'italic text-accent' : ''}`}
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.9, delay: 0.45 + i * 0.07, ease }}
                  >
                    {word.text}
                    {i < headlineWords.length - 1 ? ' ' : ''}
                  </motion.span>
                </span>
              ))}
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1, ease }}
            className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {person.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1, ease }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Button href="#projects" icon={<ArrowDownRight size={17} aria-hidden="true" />}>
              View My Work
            </Button>
            <Button
              href={person.resume.href}
              download={person.resume.fileName}
              variant="secondary"
              icon={<Download size={16} aria-hidden="true" />}
            >
              Download Resume
            </Button>
            <span className="ml-1 hidden h-6 w-px bg-line-strong sm:block" aria-hidden="true" />
            <div className="flex items-center gap-2">
              <a
                href={person.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="grid h-11 w-11 place-items-center rounded-full text-muted transition-colors duration-300 hover:bg-white/[0.06] hover:text-fg"
              >
                <GithubIcon className="h-5 w-5" />
              </a>
              <a
                href={person.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="grid h-11 w-11 place-items-center rounded-full text-muted transition-colors duration-300 hover:bg-white/[0.06] hover:text-fg"
              >
                <LinkedinIcon className="h-5 w-5" />
              </a>
            </div>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.25, ease }}
            className="mt-10 grid max-w-xl grid-cols-3 gap-6 border-t border-line pt-6"
          >
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="display block text-4xl text-fg sm:text-5xl">{stat.value}</span>
                  <span className="mt-1.5 block text-[0.78rem] leading-snug text-dim">{stat.label}</span>
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Portrait */}
        <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease }}
            className="relative w-full max-w-[19rem] sm:max-w-[23rem] lg:max-w-[26rem]"
          >
            {/* offset outline frame */}
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] border border-accent/35 sm:translate-x-5 sm:translate-y-5"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line-strong bg-raised shadow-[0_40px_90px_-30px_rgb(0_0_0/0.8)]">
              <motion.img
                src={person.images.hero}
                srcSet={`${person.images.heroSmall} 448w, ${person.images.hero} 800w`}
                sizes="(min-width: 1024px) 26rem, (min-width: 640px) 23rem, 19rem"
                width={800}
                height={1000}
                alt={person.images.heroAlt}
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover object-[50%_22%]"
                initial={{ scale: 1.15, clipPath: 'inset(100% 0% 0% 0%)' }}
                animate={{ scale: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                transition={{ duration: 1.3, delay: 0.45, ease }}
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
              <div aria-hidden="true" className="absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/10" />
            </div>

            {/* floating stack card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.3, ease }}
              className="absolute -bottom-6 -left-4 sm:-left-12"
            >
              <div className="animate-float rounded-2xl border border-line-strong bg-ink/70 p-3.5 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.9)] backdrop-blur-xl">
                <p className="eyebrow mb-2.5 text-[0.62rem] text-dim">Core stack</p>
                <ul className="flex gap-2">
                  {heroStackChips.map((chip) => (
                    <li
                      key={chip}
                      title={chip}
                      className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-white/[0.05]"
                    >
                      <TechIcon name={chipIcons[chip]} size={18} color="#f3efe8" />
                      <span className="sr-only">{chip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* location chip */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.5, ease }}
              className="absolute -right-2 top-6 sm:-right-8"
            >
              <div className="flex items-center gap-2 rounded-full border border-line-strong bg-ink/70 py-2 pl-3 pr-4 text-xs text-fg backdrop-blur-xl">
                <MapPin size={14} className="text-accent" aria-hidden="true" />
                {person.location}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-dim transition-colors hover:text-fg lg:flex"
      >
        <span className="eyebrow text-[0.62rem]">Scroll</span>
        <span className="relative block h-10 w-px overflow-hidden bg-line-strong">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-scroll-cue bg-accent" />
        </span>
      </motion.a>
    </section>
  )
}
