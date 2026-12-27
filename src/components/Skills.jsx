import { useRef } from 'react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { SKILLS } from '../data'

function SkillCard({ skill }) {
  const ref = useRef(null)
  const Icon = skill.icon

  function onMove(e) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--x', `${e.clientX - rect.left}px`)
    el.style.setProperty('--y', `${e.clientY - rect.top}px`)
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className="group relative h-full overflow-hidden rounded-2xl border border-line bg-surface/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-glow"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(320px circle at var(--x, 50%) var(--y, 50%), rgba(245,181,68,0.12), transparent 45%)',
        }}
        aria-hidden="true"
      />
      <div className="relative">
        <div className="mb-5 flex items-center gap-4">
          <span
            className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl"
            style={{ backgroundColor: `${skill.color}1F`, color: skill.color }}
          >
            <Icon className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-display text-lg font-semibold text-ink">{skill.name}</h3>
            <p className="text-xs uppercase tracking-wider text-gold">{skill.category}</p>
          </div>
        </div>
        <p className="text-sm leading-relaxed text-muted">{skill.desc}</p>
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="px-5 md:px-8 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Skills"
          title="The tools I am building with."
          subtitle="The foundation of my work in data and machine learning."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((skill, i) => (
            <Reveal key={skill.name} delay={i * 0.07}>
              <SkillCard skill={skill} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
