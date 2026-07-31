import { useEffect, useRef, useState } from 'react'
import { Code2, Palette, Database, Server, Brain, LineChart, Terminal, Layers } from 'lucide-react'

const ROW1 = [
  { icon: Code2, label: 'JavaScript' },
  { icon: Palette, label: 'HTML & CSS' },
  { icon: Code2, label: 'React.js' },
  { icon: Server, label: 'Node.js' },
]

const ROW2 = [
  { icon: Database, label: 'MySQL' },
  { icon: Brain, label: 'Python' },
  { icon: LineChart, label: 'Machine Learning' },
  { icon: Terminal, label: 'VS Code' },
  
]

function Tile({ icon: Icon, label }) {
  return (
    <div className="flex-shrink-0 w-[220px] sm:w-[300px] h-[140px] sm:h-[170px] rounded-2xl border border-line bg-white/[0.02] flex flex-col items-center justify-center gap-3">
      <Icon className="w-8 h-8 sm:w-10 sm:h-10 text-ink" strokeWidth={1.3} />
      <span className="text-ink text-xs sm:text-sm uppercase tracking-wider font-medium">
        {label}
      </span>
    </div>
  )
}

export default function MarqueeSection() {
  const sectionRef = useRef(null)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    function handleScroll() {
      const el = sectionRef.current
      if (!el) return
      const sectionTop = el.getBoundingClientRect().top + window.scrollY
      const value = (window.scrollY - sectionTop + window.innerHeight) * 0.3
      setOffset(value)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const row1Items = [...ROW1, ...ROW1, ...ROW1]
  const row2Items = [...ROW2, ...ROW2, ...ROW2]

  return (
    <section ref={sectionRef} className="bg-bg pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden">
      <div
        className="flex gap-3 mb-3"
        style={{ transform: `translateX(${offset - 200}px)`, willChange: 'transform' }}
      >
        {row1Items.map((item, i) => (
          <Tile key={`r1-${i}`} {...item} />
        ))}
      </div>
      <div
        className="flex gap-3"
        style={{ transform: `translateX(${-(offset - 200)}px)`, willChange: 'transform' }}
      >
        {row2Items.map((item, i) => (
          <Tile key={`r2-${i}`} {...item} />
        ))}
      </div>
    </section>
  )
}
