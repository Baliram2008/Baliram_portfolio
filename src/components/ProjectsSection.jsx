import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ImageIcon } from 'lucide-react'
import FadeIn from './FadeIn'

const PROJECTS = [
  { num: '01', category: 'Personal', name: 'First project' },
  { num: '02', category: 'Personal', name: 'Second project' },
  { num: '03', category: 'Personal', name: 'Third project' },
]

function PlaceholderImage({ className = '', style = {} }) {
  return (
    <div
      style={style}
      className={`rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border border-line flex items-center justify-center bg-white/[0.03] ${className}`}
    >
      <ImageIcon className="w-8 h-8 text-ink/40" strokeWidth={1.2} />
    </div>
  )
}

function ProjectCard({ project, index, total, progress }) {
  const targetScale = 1 - (total - 1 - index) * 0.03
  const scale = useTransform(progress, [index * (1 / total), 1], [1, targetScale])

  return (
    <div className="h-[85vh] sticky mb-8" style={{ top: `${96 + index * 28}px` }}>
      <motion.div
        style={{ scale, border: '2px solid #D7E2EA', background: '#0C0C0C' }}
        className="w-full h-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] p-4 sm:p-6 md:p-8 flex flex-col gap-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4 sm:gap-6">
            <span
              className="font-black"
              style={{ fontSize: 'clamp(3rem, 10vw, 140px)', lineHeight: 1, color: '#D7E2EA' }}
            >
              {project.num}
            </span>
            <div>
              <p className="text-xs sm:text-sm uppercase tracking-widest text-ink/60 mb-1">
                {project.category}
              </p>
              <h3 className="text-lg sm:text-2xl md:text-3xl font-medium uppercase text-ink">
                {project.name}
              </h3>
            </div>
          </div>
          {/* <span className="rounded-full border-2 border-line px-6 py-2 uppercase tracking-widest text-xs sm:text-sm text-ink">
            Add link
          </span> */}
        </div>

        <div className="flex-1 flex gap-3">
          <div className="w-[40%] flex flex-col gap-3">
            <PlaceholderImage className="flex-1" style={{ height: 'clamp(130px, 16vw, 230px)' }} />
            <PlaceholderImage className="flex-1" style={{ height: 'clamp(160px, 22vw, 340px)' }} />
          </div>
          <PlaceholderImage className="w-[60%]" />
        </div>
      </motion.div>
    </div>
  )
}

export default function ProjectsSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  return (
    <section
      id="projects"
      ref={ref}
      className="bg-bg rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 relative z-10 px-5 sm:px-8 md:px-10 pt-20 pb-10"
    >
      <FadeIn delay={0} y={40}>
        <h2 className="hero-heading font-black uppercase text-center mb-16" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>
          Project
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto">
        {PROJECTS.map((project, i) => (
          <ProjectCard
            key={project.num}
            project={project}
            index={i}
            total={PROJECTS.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
{/* 
      <p className="text-center text-ink/50 text-sm mt-4 max-w-md mx-auto">
        Send me your real project names, links and screenshots — I'll drop them in here.
      </p> */}
    </section>
  )
}
