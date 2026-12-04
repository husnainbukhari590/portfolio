import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '../../data/portfolio'
import type { Project } from '../../data/portfolio'
import { Button } from '../ui/Button'
import { GithubIcon } from '../ui/SocialIcons'
import { ProjectVisual } from '../ui/ProjectVisual'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

function ProjectCard({ project, index, total }: { project: Project; index: number; total: number }) {
  const flip = index % 2 === 1
  const labelId = `project-${project.id}`
  return (
    <Reveal as="article" className="relative">
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ type: 'spring', stiffness: 260, damping: 28 }}
        className="group grid grid-cols-1 gap-8 rounded-[2rem] border border-line bg-surface p-4 transition-colors duration-500 hover:border-line-strong sm:p-6 lg:grid-cols-2 lg:gap-12 lg:p-8"
      >
        <div className={`lg:self-center ${flip ? 'lg:order-2' : ''}`}>
          <div className="relative">
            <ProjectVisual id={project.id} />
            <p className="mt-3 font-mono text-[0.65rem] uppercase tracking-widest text-dim">
              Illustrative visual · not a screenshot
            </p>
          </div>
        </div>

        <div className={`flex flex-col py-2 lg:py-4 ${flip ? 'lg:order-1' : ''}`}>
          <div className="flex items-center justify-between">
            <p className="eyebrow text-accent">
              {String(index + 1).padStart(2, '0')} <span className="text-dim">/ {String(total).padStart(2, '0')}</span>
            </p>
            <div className="flex items-center gap-2">
              {project.featured && (
                <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs text-accent">
                  Hero project
                </span>
              )}
              <span className="rounded-full border border-line px-3 py-1 text-xs text-muted">{project.category}</span>
            </div>
          </div>

          <h3 id={labelId} className="display mt-6 text-[clamp(2.4rem,4.6vw,3.6rem)] text-fg">
            {project.name}
          </h3>
          <p className="mt-1 text-lg text-muted">{project.tagline}</p>
          <p className="mt-5 leading-relaxed text-muted">{project.description}</p>

          <div className="mt-6 rounded-2xl border border-line bg-white/[0.02] p-4">
            <p className="eyebrow text-[0.65rem] text-dim">My role</p>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-fg">{project.role}</p>
          </div>

          <ul className="mt-6 space-y-2.5 text-[0.93rem] text-muted">
            {project.features.map((f) => (
              <li key={f} className="flex gap-3">
                <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-accent/70" />
                {f}
              </li>
            ))}
          </ul>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technology stack">
            {project.tech.map((t) => (
              <li key={t} className="rounded-full border border-line bg-white/[0.03] px-3 py-1 font-mono text-[0.72rem] text-muted">
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3 lg:mt-auto lg:pt-8">
            {project.links?.live && (
              <Button href={project.links.live} external icon={<ArrowUpRight size={16} aria-hidden="true" />} size="sm">
                Live demo
              </Button>
            )}
            {project.links?.github && (
              <Button href={project.links.github} external variant="secondary" size="sm" icon={<GithubIcon className="h-4 w-4" />}>
                Source
              </Button>
            )}
            {!project.links?.live && !project.links?.github && (
              <Button href="#contact" variant="secondary" size="sm" icon={<ArrowUpRight size={16} aria-hidden="true" />}>
                Ask me about this project
              </Button>
            )}
          </div>
        </div>
      </motion.div>
    </Reveal>
  )
}

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          index="04"
          eyebrow="Featured projects"
          title={
            <span id="projects-title">
              Systems people use <em className="text-accent">all day.</em>
            </span>
          }
          description="Three production-grade products — a construction SaaS, a restaurant POS and an HR platform. The visuals below are illustrative rather than screenshots — get in touch and I’ll gladly walk you through the details."
        />
        <div className="mt-16 space-y-8 sm:space-y-10">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} total={projects.length} />
          ))}
        </div>
      </div>
    </section>
  )
}
