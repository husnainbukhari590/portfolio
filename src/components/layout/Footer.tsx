import { ArrowUp } from 'lucide-react'
import { navItems, person } from '../../data/portfolio'
import { GithubIcon, LinkedinIcon } from '../ui/SocialIcons'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative border-t border-line bg-ink">
      <div className="container-x py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="display text-3xl text-fg">{person.name}</p>
            <p className="mt-2 text-sm text-muted">
              {person.title} · {person.location}
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="eyebrow text-dim">Navigate</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-muted">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="transition-colors hover:text-accent">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow text-dim">Elsewhere</p>
            <ul className="mt-4 flex gap-3">
              <li>
                <a
                  href={person.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="grid h-10 w-10 place-items-center rounded-full border border-line-strong text-muted transition-colors hover:border-accent/60 hover:text-accent"
                >
                  <GithubIcon className="h-[18px] w-[18px]" />
                </a>
              </li>
              <li>
                <a
                  href={person.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="grid h-10 w-10 place-items-center rounded-full border border-line-strong text-muted transition-colors hover:border-accent/60 hover:text-accent"
                >
                  <LinkedinIcon className="h-[18px] w-[18px]" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col-reverse items-start justify-between gap-6 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="text-sm text-dim">
            © {year} {person.name}. All rights reserved.
          </p>
          <a
            href="#home"
            className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
          >
            Back to top
            <span className="grid h-9 w-9 place-items-center rounded-full border border-line-strong transition-all duration-300 group-hover:-translate-y-1 group-hover:border-accent/60">
              <ArrowUp size={15} aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  )
}
