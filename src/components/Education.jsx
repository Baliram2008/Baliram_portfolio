import { GraduationCap } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { EDUCATION } from '../data'

export default function Education() {
  return (
    <section id="education" className="px-5 md:px-8 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Education" title="Where I am learning." />

        <div className="mt-14 grid gap-5">
          {EDUCATION.map((edu, i) => (
            <Reveal key={edu.degree} delay={i * 0.1}>
              <div className="flex flex-col gap-5 rounded-2xl border border-line bg-surface/70 p-6 transition-colors duration-300 hover:border-gold/40 sm:flex-row sm:items-center sm:p-8">
                <span className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-gold/10 text-gold">
                  <GraduationCap className="h-7 w-7" aria-hidden="true" />
                </span>
                <div className="flex-1">
                  <h3 className="font-display text-xl font-semibold text-ink sm:text-2xl">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-base text-muted">{edu.institution}</p>
                  <p className="mt-3 text-sm text-gold">{edu.status}</p>
                </div>
                <span className="self-start rounded-full border border-line px-4 py-1.5 text-xs uppercase tracking-wider text-muted sm:self-center">
                  Focus: {edu.focus}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
