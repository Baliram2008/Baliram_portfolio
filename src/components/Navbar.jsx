import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Download } from 'lucide-react'
import { PROFILE } from '../data'

const LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 16)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const ids = ['home', ...LINKS.map((l) => l.href.slice(1))]
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id === 'home' ? '' : `#${entry.target.id}`)
          }
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => observer.observe(s))

    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!open) return undefined
    function onKey(e) {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'glass shadow-card' : 'bg-transparent'
      }`}
    >
      <nav
        className="mx-auto flex h-16 md:h-20 max-w-6xl items-center justify-between px-5 md:px-8"
        aria-label="Main navigation"
      >
        <a
          href="#home"
          className="font-display text-base md:text-lg font-semibold uppercase tracking-[0.18em] text-ink transition-colors hover:text-gold"
        >
          Baliram Pawar
        </a>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-1">
          {LINKS.map((link) => (
            <li key={link.href} className="relative">
              <a
                href={link.href}
                className={`relative z-10 block rounded-full px-4 py-2 font-display text-sm uppercase tracking-wider transition-colors ${
                  active === link.href ? 'text-bg font-medium' : 'text-muted hover:text-ink'
                }`}
              >
                {link.label}
              </a>
              {active === link.href && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-gold-grad"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
            </li>
          ))}
          {PROFILE.resumeUrl && (
            <li className="ml-3">
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-gold/50 px-4 py-2 font-display text-sm uppercase tracking-wider text-gold transition-colors hover:bg-gold hover:text-bg"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Resume
              </a>
            </li>
          )}
        </ul>

        {/* Mobile toggle */}
        <button
          type="button"
          className="lg:hidden rounded-lg p-2 text-ink transition-colors hover:text-gold"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden border-t border-line"
          >
            <ul className="flex flex-col px-5 py-4">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`block py-3 font-display text-base uppercase tracking-wider transition-colors ${
                      active === link.href ? 'text-gold' : 'text-muted hover:text-ink'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              {PROFILE.resumeUrl && (
                <li className="pt-2">
                  <a
                    href={PROFILE.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-gold/50 px-5 py-2.5 font-display text-sm uppercase tracking-wider text-gold"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Resume
                  </a>
                </li>
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
