import { useState } from 'react'
import { Mail, MapPin, Send, ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { PROFILE } from '../data'

const INPUT =
  'w-full rounded-xl border border-line bg-white/[0.03] px-4 py-3 text-ink placeholder:text-muted/60 transition-colors focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30'

function ContactRow({ icon: Icon, label, value, href }) {
  const content = (
    <>
      <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gold/10 text-gold">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-display text-xs uppercase tracking-[0.18em] text-muted">
          {label}
        </span>
        <span className="block truncate text-ink">{value}</span>
      </span>
      {href && (
        <ArrowUpRight
          className="h-5 w-5 flex-shrink-0 text-muted transition-colors group-hover:text-gold"
          aria-hidden="true"
        />
      )}
    </>
  )

  const base =
    'group flex items-center gap-4 rounded-2xl border border-line bg-surface/70 p-4 transition-colors duration-300'

  return href ? (
    <a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noreferrer' : undefined}
      className={`${base} hover:border-gold/40`}
    >
      {content}
    </a>
  ) : (
    <div className={base}>{content}</div>
  )
}

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  async function handleSubmit(e) {
    e.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    const form = e.currentTarget
    try {
      const res = await fetch(PROFILE.formEndpoint, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      })
      if (res.ok) {
        setStatus('sent')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="px-5 md:px-8 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let's connect."
          subtitle="Have an opportunity, a question, or just want to say hello? Send a message and I will reply as soon as I can."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="grid content-start gap-4">
            <ContactRow
              icon={Mail}
              label="Email"
              value={PROFILE.email}
              href={`mailto:${PROFILE.email}`}
            />
            <ContactRow
              icon={FaLinkedinIn}
              label="LinkedIn"
              value="Baliram Pawar"
              href={PROFILE.linkedin}
            />
            <ContactRow
              icon={FaGithub}
              label="GitHub"
              value="Baliram2008"
              href={PROFILE.github}
            />
            <ContactRow icon={MapPin} label="Location" value={PROFILE.location} />
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-line bg-surface/70 p-6 sm:p-8">
              {status === 'sent' ? (
                <div
                  role="status"
                  className="flex flex-col items-center justify-center gap-4 py-10 text-center"
                >
                  <CheckCircle2 className="h-12 w-12 text-gold" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-semibold text-ink">Message sent</h3>
                  <p className="max-w-sm text-muted">
                    Thank you for reaching out. I will get back to you soon.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="mt-2 rounded-full border border-line px-6 py-2.5 font-display text-sm uppercase tracking-wider text-ink transition-colors hover:border-gold hover:text-gold"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <input type="hidden" name="_subject" value="New message from your portfolio" />
                  <input
                    type="text"
                    name="_gotcha"
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-2 block font-display text-xs uppercase tracking-[0.18em] text-muted"
                      >
                        Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Your name"
                        className={INPUT}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block font-display text-xs uppercase tracking-[0.18em] text-muted"
                      >
                        Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="you@example.com"
                        className={INPUT}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block font-display text-xs uppercase tracking-[0.18em] text-muted"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      placeholder="How can I help?"
                      className={`${INPUT} resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="inline-flex items-center gap-2 rounded-full bg-gold-grad px-8 py-3 font-display text-sm font-semibold uppercase tracking-wider text-bg shadow-glow transition-transform duration-200 hover:scale-[1.03] active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100"
                  >
                    {status === 'sending' ? 'Sending…' : 'Send message'}
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </button>

                  {status === 'error' && (
                    <p role="alert" className="text-sm text-red-400">
                      Something went wrong. Please try again, or email me directly at{' '}
                      <a href={`mailto:${PROFILE.email}`} className="underline">
                        {PROFILE.email}
                      </a>
                      .
                    </p>
                  )}
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
