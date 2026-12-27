import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, subtitle, center = false }) {
  return (
    <Reveal className={center ? 'text-center' : ''}>
      <div className={`flex items-center gap-3 mb-4 ${center ? 'justify-center' : ''}`}>
        <span className="h-px w-8 bg-gold" aria-hidden="true" />
        <p className="font-display text-xs sm:text-sm uppercase tracking-[0.25em] text-gold">
          {eyebrow}
        </p>
      </div>
      <h2 className="font-display font-bold text-silver text-3xl sm:text-4xl md:text-5xl leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-muted text-base md:text-lg max-w-2xl ${center ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </Reveal>
  )
}
