import { Mail, Send } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { contact, socials } from '../data/site'
import { GitHubIcon, LinkedInIcon } from './icons'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

type Values = { name: string; email: string; message: string }
type Errors = Partial<Record<keyof Values, string>>
type Status = 'idle' | 'sending' | 'sent' | 'mailto' | 'error'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const endpoint: string = contact.formEndpoint

function validate(values: Values): Errors {
  const errors: Errors = {}
  if (values.name.trim().length < 2) errors.name = 'Please enter your name.'
  if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'Please enter a valid email address.'
  if (values.message.trim().length < 10) errors.message = 'Please write at least 10 characters.'
  return errors
}

const fieldClass =
  'w-full rounded-md border bg-navy-deep/60 px-4 py-3 text-ink placeholder:text-faint transition-colors duration-300 focus:border-neon-yellow focus:shadow-[0_0_16px_rgb(255_210_63/0.35)] focus:outline-none'

export function Contact() {
  const [values, setValues] = useState<Values>({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')

  const update = (key: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [key]: e.target.value }))
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    if (endpoint) {
      setStatus('sending')
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(values),
        })
        if (!res.ok) throw new Error(String(res.status))
        setStatus('sent')
        setValues({ name: '', email: '', message: '' })
      } catch {
        setStatus('error')
      }
      return
    }

    // No backend configured: open the visitor's email app instead of pretending to send.
    const subject = encodeURIComponent(`Portfolio message from ${values.name.trim()}`)
    const body = encodeURIComponent(`${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`)
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`
    setStatus('mailto')
  }

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-96 bg-gradient-to-t from-techblue/20 to-transparent" />
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          index="07"
          eyebrow="Contact"
          title="Let's talk about software, AI or electronics."
          description="Questions, ideas or feedback on my projects are always welcome."
        />

        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <ul className="space-y-4">
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="surface neon-card group flex items-center gap-4 rounded-xl p-5"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-lg border border-line-strong text-amber">
                    <Mail size={20} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="label-mono block text-faint">Email</span>
                    <span className="text-white break-all">{contact.email}</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={socials.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface neon-card group flex items-center gap-4 rounded-xl p-5"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-lg border border-line-strong text-amber">
                    <GitHubIcon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="label-mono block text-faint">GitHub</span>
                    <span className="text-white">{socials.github.handle}</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={socials.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface neon-card group flex items-center gap-4 rounded-xl p-5"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-lg border border-line-strong text-amber">
                    <LinkedInIcon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="label-mono block text-faint">LinkedIn</span>
                    <span className="text-white">{socials.linkedin.handle}</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                </a>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} noValidate className="surface space-y-5 rounded-xl p-6 sm:p-8">
              <div>
                <label htmlFor="name" className="label-mono mb-2 block text-muted">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  onChange={update('name')}
                  aria-invalid={errors.name ? 'true' : undefined}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  className={`${fieldClass} ${errors.name ? 'border-crimson' : 'border-line'}`}
                />
                {errors.name ? (
                  <p id="name-error" role="alert" className="mt-2 text-sm text-[#ff6b8f]">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="email" className="label-mono mb-2 block text-muted">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={update('email')}
                  aria-invalid={errors.email ? 'true' : undefined}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  className={`${fieldClass} ${errors.email ? 'border-crimson' : 'border-line'}`}
                />
                {errors.email ? (
                  <p id="email-error" role="alert" className="mt-2 text-sm text-[#ff6b8f]">
                    {errors.email}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="message" className="label-mono mb-2 block text-muted">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={update('message')}
                  aria-invalid={errors.message ? 'true' : undefined}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  className={`${fieldClass} resize-y ${errors.message ? 'border-crimson' : 'border-line'}`}
                />
                {errors.message ? (
                  <p id="message-error" role="alert" className="mt-2 text-sm text-[#ff6b8f]">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="neon-btn group inline-flex items-center gap-3 rounded-md bg-crimson px-6 py-3.5 font-medium text-white active:scale-[0.98] disabled:opacity-60"
                >
                  {status === 'sending' ? 'Sending…' : endpoint ? 'Send message' : 'Open in my email app'}
                  <Send size={16} aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1" />
                </button>

                <p role="status" aria-live="polite" className="text-sm text-muted">
                  {status === 'sent' && 'Thanks! Your message was sent.'}
                  {status === 'mailto' && 'Your email app should open with the message ready to send.'}
                  {status === 'error' && `Something went wrong. Please email ${contact.email} directly.`}
                </p>
              </div>

              {!endpoint ? (
                <p className="text-sm text-faint">
                  This form prepares an email in your own mail app; it does not send messages from this website.
                </p>
              ) : null}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
