import { MapPin, Target, Layers } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { ABOUT } from '../data'

const ICONS = [MapPin, Target, Layers]

export default function About() {
  return (
    <section id="about" className="px-5 md:px-8 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <div>
          <SectionHeading eyebrow="About me" title="Turning data into systems that learn." />
          <Reveal delay={0.1}>
            <p className="mt-8 text-base md:text-lg leading-relaxed text-muted">
              {ABOUT.paragraph}
            </p>
          </Reveal>
        </div>

        <div className="grid gap-4 content-start">
          {ABOUT.facts.map((fact, i) => {
            const Icon = ICONS[i % ICONS.length]
            return (
              <Reveal key={fact.label} delay={0.1 + i * 0.1}>
                <div className="flex items-start gap-4 rounded-2xl border border-line bg-surface/70 p-5 transition-colors duration-300 hover:border-gold/40">
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gold/10 text-gold">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-xs uppercase tracking-[0.18em] text-muted">
                      {fact.label}
                    </p>
                    <p className="mt-1 font-medium text-ink">{fact.value}</p>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
