import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Download } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { PROFILE } from '../data'

const LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

function scrollToSection(href) {
  const el = document.querySelector(href)
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  if (window.history && window.history.replaceState) {
    window.history.replaceState(null, '', href)
  }
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  // Header background + active section highlight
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

  // While the side menu is open: Esc closes it, page behind does not scroll
  useEffect(() => {
    if (!open) return undefined
    function onKey(e) {
      if (e.key === 'Escape') setOpen(false)
    }
    function onResize() {
      if (window.innerWidth >= 1024) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  function handleMobileNav(e, href) {
    e.preventDefault()
    setOpen(false)
    // wait a moment so the page scroll is unlocked before we scroll
    window.setTimeout(() => scrollToSection(href), 150)
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? 'glass shadow-card' : 'bg-transparent'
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

          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden touch-manipulation rounded-lg p-2 text-ink transition-colors hover:text-gold"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </button>
        </nav>
      </header>

      {/* Mobile side menu. It lives OUTSIDE the header on purpose: the header uses
          backdrop-filter, which would otherwise break position: fixed on phones. */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="overlay"
            className="fixed inset-0 z-[60] bg-black/70 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
        )}
        {open && (
          <motion.aside
            key="drawer"
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed right-0 top-0 z-[70] flex h-full w-[82%] max-w-sm flex-col overflow-y-auto border-l border-line bg-[#0e0e11] px-6 pb-8 pt-5 shadow-card lg:hidden"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-ink">
                Menu
              </span>
              <button
                type="button"
                autoFocus
                className="touch-manipulation rounded-lg p-2 text-ink transition-colors hover:text-gold"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="mt-6">
              <ul className="flex flex-col">
                {LINKS.map((link) => (
                  <li key={link.href} className="border-b border-line">
                    <a
                      href={link.href}
                      onClick={(e) => handleMobileNav(e, link.href)}
                      className={`block touch-manipulation py-4 font-display text-lg uppercase tracking-wider transition-colors ${
                        active === link.href ? 'text-gold' : 'text-ink/80 active:text-gold'
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {PROFILE.resumeUrl && (
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full border border-gold/50 px-5 py-3 font-display text-sm uppercase tracking-wider text-gold"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Resume
              </a>
            )}

            <div className="mt-auto flex items-center gap-3 pt-8">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-gold hover:text-gold"
              >
                <FaGithub className="h-5 w-5" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-gold hover:text-gold"
              >
                <FaLinkedinIn className="h-5 w-5" />
              </a>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  )
}
