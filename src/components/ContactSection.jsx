import { useState } from 'react'
import { Github, Linkedin, Mail } from 'lucide-react'
import FadeIn from './FadeIn'

// TODO: replace with your Formspree endpoint once you create one at formspree.io
const FORM_ENDPOINT = 'https://formspree.io/f/mkodvajv'

export default function ContactSection() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('sending')
    const form = e.target
    try {
      const res = await fetch(FORM_ENDPOINT, {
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
    <section
      id="contact"
      className="bg-bg px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 border-t"
      style={{ borderColor: 'rgba(215,226,234,0.12)' }}
    >
      <div className="max-w-2xl mx-auto">
        <FadeIn delay={0} y={40}>
          <h2 className="hero-heading font-black uppercase text-center mb-6" style={{ fontSize: 'clamp(2.5rem, 9vw, 100px)' }}>
            Contact
          </h2>
          <p className="text-center text-ink/70 mb-12">
            Send a message, or reach me directly below.
          </p>
        </FadeIn>

        {status === 'sent' ? (
          <FadeIn delay={0}>
            <div className="rounded-2xl border border-line p-6 text-center text-ink">
              Thanks — your message is in. I'll reply soon.
            </div>
          </FadeIn>
        ) : (
          <FadeIn delay={0.1}>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-xs uppercase tracking-widest text-ink/60 mb-2">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="w-full rounded-lg px-4 py-3 bg-white/[0.03] border border-line text-ink placeholder:text-ink/30 focus-ring focus:border-ink/40 transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-xs uppercase tracking-widest text-ink/60 mb-2">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full rounded-lg px-4 py-3 bg-white/[0.03] border border-line text-ink placeholder:text-ink/30 focus-ring focus:border-ink/40 transition-colors"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-xs uppercase tracking-widest text-ink/60 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="w-full rounded-lg px-4 py-3 bg-white/[0.03] border border-line text-ink placeholder:text-ink/30 focus-ring focus:border-ink/40 transition-colors resize-none"
                  placeholder="What's on your mind?"
                />
              </div>
              <button
                type="submit"
                disabled={status === 'sending'}
                className="rounded-full px-8 py-3 uppercase tracking-widest text-sm text-white font-medium focus-ring disabled:opacity-60"
                style={{
                  background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                }}
              >
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </button>
              {status === 'error' && (
                <p className="text-sm text-red-400">
                  Something went wrong — make sure the Formspree endpoint is set, then try again.
                </p>
              )}
            </form>
          </FadeIn>
        )}

        <FadeIn delay={0.2}>
          <div className="flex items-center justify-center gap-8 mt-14 pt-8 border-t border-line">
            <a href="https://github.com/Baliram2008" target="_blank" rel="noreferrer" aria-label="GitHub" className="text-ink/60 hover:text-ink transition-colors focus-ring">
              <Github className="w-5 h-5" strokeWidth={1.5} />
            </a>
            <a href="https://linkedin.com/in/baliram-pawar-014706367" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-ink/60 hover:text-ink transition-colors focus-ring">
              <Linkedin className="w-5 h-5" strokeWidth={1.5} />
            </a>
            <a href="mailto:balirampawar2008@gmail.com" aria-label="Email" className="text-ink/60 hover:text-ink transition-colors focus-ring">
              <Mail className="w-5 h-5" strokeWidth={1.5} />
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
