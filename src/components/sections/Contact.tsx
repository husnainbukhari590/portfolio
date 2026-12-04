import { motion } from 'motion/react'
import { ArrowUpRight, Check, Copy, Loader2, MapPin, Phone, Send } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { contact, person } from '../../data/portfolio'
import { Button } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { GithubIcon, LinkedinIcon } from '../ui/SocialIcons'

type Status =
  | { kind: 'idle' }
  | { kind: 'sending' }
  | { kind: 'success' }
  | { kind: 'error'; message: string }

const fieldClass =
  'w-full rounded-xl border border-line-strong bg-white/[0.03] px-4 py-3 text-[0.95rem] text-fg placeholder:text-dim transition-colors duration-300 focus:border-accent/60 focus:bg-white/[0.05] focus:outline-none'

export function Contact() {
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(person.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard unavailable — the mailto link still works */
    }
  }

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget

    // Netlify only processes form posts on a deployed site; never pretend otherwise locally.
    if (import.meta.env.DEV) {
      setStatus({
        kind: 'error',
        message: `The form is handled by Netlify Forms and only works on the deployed site. For now, email ${person.email}.`,
      })
      return
    }

    setStatus({ kind: 'sending' })
    const data = new URLSearchParams()
    new FormData(form).forEach((value, key) => {
      if (typeof value === 'string') data.append(key, value)
    })

    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: data.toString(),
      })
      if (!res.ok) throw new Error(`Request failed (${res.status})`)
      form.reset()
      setStatus({ kind: 'success' })
    } catch {
      setStatus({
        kind: 'error',
        message: `Your message could not be sent. Please try again, or email ${person.email} directly.`,
      })
    }
  }

  const sending = status.kind === 'sending'

  return (
    <section id="contact" aria-labelledby="contact-title" className="grain relative isolate overflow-hidden border-t border-line py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[40rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(227_183_120/0.13),transparent)]" />
      </div>

      <div className="container-x">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div>
            <Reveal>
              <p className="eyebrow flex items-center gap-3 text-accent">
                <span className="text-dim">07</span>
                <span aria-hidden="true" className="h-px w-8 bg-white/25" />
                Contact
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 id="contact-title" className="display mt-5 text-[clamp(2.8rem,6.6vw,5.4rem)] text-fg">
                Let’s build <em className="text-accent">something solid.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg">{contact.text}</p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Button href={`mailto:${person.email}`} icon={<ArrowUpRight size={17} aria-hidden="true" />}>
                  {person.email}
                </Button>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-line-strong px-5 text-sm text-fg transition-colors hover:bg-white/[0.06]"
                >
                  {copied ? <Check size={15} className="text-accent" aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                  <span aria-live="polite">{copied ? 'Copied' : 'Copy email'}</span>
                </button>
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <ul className="mt-12 divide-y divide-line border-y border-line">
                <li>
                  <a
                    href={person.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-accent"
                  >
                    <span className="flex items-center gap-4">
                      <LinkedinIcon className="h-[18px] w-[18px] text-muted group-hover:text-accent" />
                      LinkedIn
                    </span>
                    <ArrowUpRight size={16} className="text-dim transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={person.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-accent"
                  >
                    <span className="flex items-center gap-4">
                      <GithubIcon className="h-[18px] w-[18px] text-muted group-hover:text-accent" />
                      GitHub
                    </span>
                    <ArrowUpRight size={16} className="text-dim transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={person.phoneHref}
                    className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-accent"
                  >
                    <span className="flex items-center gap-4">
                      <Phone size={18} className="text-muted group-hover:text-accent" aria-hidden="true" />
                      {person.phone}
                    </span>
                    <ArrowUpRight size={16} className="text-dim transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </a>
                </li>
                <li className="flex items-center gap-4 py-4 text-muted">
                  <MapPin size={18} aria-hidden="true" />
                  {person.location}
                </li>
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <form
              name="contact"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={onSubmit}
              className="rounded-3xl border border-line bg-surface/80 p-6 backdrop-blur sm:p-8"
            >
              <input type="hidden" name="form-name" value="contact" />
              <p className="hidden">
                <label>
                  Don’t fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" />
                </label>
              </p>

              <h3 className="display text-3xl text-fg">Send a message</h3>
              <p className="mt-2 text-sm text-muted">All fields are required.</p>

              <div className="mt-6 space-y-4">
                <div>
                  <label htmlFor="cf-name" className="mb-2 block text-sm text-muted">
                    Name
                  </label>
                  <input id="cf-name" name="name" type="text" required autoComplete="name" placeholder="Your name" className={fieldClass} />
                </div>
                <div>
                  <label htmlFor="cf-email" className="mb-2 block text-sm text-muted">
                    Email
                  </label>
                  <input id="cf-email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={fieldClass} />
                </div>
                <div>
                  <label htmlFor="cf-message" className="mb-2 block text-sm text-muted">
                    Message
                  </label>
                  <textarea
                    id="cf-message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell me about the role or project…"
                    className={`${fieldClass} resize-y`}
                  />
                </div>
              </div>

              <motion.button
                type="submit"
                disabled={sending}
                whileHover={sending ? undefined : { y: -2 }}
                whileTap={sending ? undefined : { scale: 0.98 }}
                className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-accent font-medium text-accent-ink transition-colors hover:bg-[#f0c88f] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {sending ? (
                  <>
                    <Loader2 size={17} className="animate-spin" aria-hidden="true" /> Sending…
                  </>
                ) : (
                  <>
                    Send message <Send size={16} aria-hidden="true" />
                  </>
                )}
              </motion.button>

              <div role="status" aria-live="polite" className="mt-4 min-h-6 text-sm">
                {status.kind === 'success' && (
                  <p className="flex items-start gap-2 text-accent">
                    <Check size={17} className="mt-0.5 shrink-0" aria-hidden="true" />
                    Thanks — your message has been sent. I’ll reply to the email you provided.
                  </p>
                )}
                {status.kind === 'error' && <p className="text-[#f0a898]">{status.message}</p>}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
