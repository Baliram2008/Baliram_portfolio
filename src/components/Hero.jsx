import { useEffect, useState } from 'react'
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import { Mail, Download, ArrowDown } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { SiPython, SiScikitlearn } from 'react-icons/si'
import { PROFILE } from '../data'

// Optional profile photo: put it at src/assets/baliram.png (or .jpg / .jpeg / .webp)
const photos = import.meta.glob('../assets/baliram.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
})
const PHOTO = Object.values(photos)[0]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}

function RotatingWord({ words }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), 2600)
    return () => clearInterval(id)
  }, [words.length])

  return (
    <span className="relative inline-block min-w-[1ch]">
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.35 }}
          className="inline-block text-gold-grad font-medium"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

function PhotoCard() {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 180, damping: 20 })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 180, damping: 20 })

  function onMove(e) {
    const rect = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }
  function onLeave() {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-[250px] sm:w-[320px] lg:w-[390px]"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ perspective: 900 }}
    >
      <motion.div style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }} className="relative">
        {/* soft glow */}
        <div
          className="absolute -inset-10 rounded-full opacity-25 blur-3xl"
          style={{ background: 'radial-gradient(circle, #f5b544 0%, transparent 70%)' }}
          aria-hidden="true"
        />

        <div className="relative aspect-square">
          {/* spinning ring */}
          <div className="photo-ring absolute -inset-[3px] rounded-full" aria-hidden="true" />
          {/* photo */}
          <div className="absolute inset-0 overflow-hidden rounded-full border-4 border-bg bg-surface">
            {PHOTO ? (
              <img
                src={PHOTO}
                alt="Portrait of Baliram Pawar"
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <span className="font-display text-7xl font-bold text-silver">BP</span>
              </div>
            )}
          </div>
        </div>

        {/* floating chips */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="glass absolute -left-2 top-8 flex items-center gap-2 rounded-2xl px-3 py-2 shadow-card sm:-left-8"
        >
          <SiPython className="h-5 w-5" style={{ color: '#4B8BBE' }} aria-hidden="true" />
          <span className="font-display text-xs sm:text-sm text-ink">Python</span>
        </motion.div>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="glass absolute -right-2 bottom-10 flex items-center gap-2 rounded-2xl px-3 py-2 shadow-card sm:-right-8"
        >
          <SiScikitlearn className="h-5 w-5" style={{ color: '#F7931E' }} aria-hidden="true" />
          <span className="font-display text-xs sm:text-sm text-ink">Machine Learning</span>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center px-5 md:px-8 pt-28 pb-16 lg:pt-24"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div
            variants={item}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-4 py-1.5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
            <span className="font-display text-xs sm:text-sm uppercase tracking-[0.18em] text-muted">
              {PROFILE.badge}
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display font-bold leading-[1.05] text-[2.5rem] sm:text-6xl lg:text-7xl"
          >
            <span className="text-silver">Hi, I&apos;m</span>
            <br />
            <span className="text-gold-grad">{PROFILE.name}</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-4 font-display text-xl sm:text-2xl text-ink/90"
          >
            {PROFILE.role}
          </motion.p>

          <motion.p variants={item} className="mt-3 text-base sm:text-lg text-muted">
            Exploring <RotatingWord words={PROFILE.exploring} />
          </motion.p>

          <motion.p variants={item} className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-muted">
            {PROFILE.intro}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#skills"
              className="inline-flex items-center gap-2 rounded-full bg-gold-grad px-7 py-3 font-display text-sm font-semibold uppercase tracking-wider text-bg shadow-glow transition-transform duration-200 hover:scale-[1.04] active:scale-95"
            >
              View Skills
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-line px-7 py-3 font-display text-sm uppercase tracking-wider text-ink transition-colors duration-200 hover:border-gold hover:text-gold"
            >
              Get in touch
            </a>
            {PROFILE.resumeUrl && (
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-gold/50 px-7 py-3 font-display text-sm uppercase tracking-wider text-gold transition-colors duration-200 hover:bg-gold hover:text-bg"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Resume
              </a>
            )}
          </motion.div>

          <motion.div variants={item} className="mt-8 flex items-center gap-3">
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
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Send an email"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-gold hover:text-gold"
            >
              <Mail className="h-5 w-5" />
            </a>
          </motion.div>
        </motion.div>

        <PhotoCard />
      </div>
    </section>
  )
}
