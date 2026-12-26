import { useEffect, useRef, useState } from 'react'
import { Code2, Palette, Server, Database, Brain } from 'lucide-react'

const ROW1 = [
  { icon: Code2, label: 'Python' },
  { icon: Palette, label: 'Numpy' },
  { icon: Code2, label: 'Pandas' },
]

const ROW2 = [
  { icon: Server, label: 'Machine Learning' },
  { icon: Database, label: 'Matplotlib' },
  { icon: Brain, label: 'MySQL' },
]

function Tile({ icon: Icon, label }) {
  return (
    <div className="flex-shrink-0 w-[28vw] sm:w-[300px] h-[110px] sm:h-[170px] rounded-2xl border border-line bg-white/[0.02] flex flex-col items-center justify-center gap-2 sm:gap-3">
      <Icon className="w-7 h-7 sm:w-10 sm:h-10 text-ink" strokeWidth={1.3} />
      <span className="text-ink text-[10px] sm:text-sm uppercase tracking-wider font-medium text-center px-1">
        {label}
      </span>
    </div>
  )
}

export default function MarqueeSection() {
  const sectionRef = useRef(null)
  const [move, setMove] = useState(0)

  useEffect(() => {
    function handleScroll() {
      const el = sectionRef.current
      if (!el) return
      const sectionTop = el.getBoundingClientRect().top + window.scrollY
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.3
      const value = (offset - 200) * 0.2
      setMove(Math.max(-50, Math.min(50, value)))
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section ref={sectionRef} className="bg-bg pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden">
      <div
        className="flex justify-center gap-3 mb-3"
        style={{ transform: `translateX(${move}px)`, willChange: 'transform' }}
      >
        {ROW1.map((item) => (
          <Tile key={item.label} {...item} />
        ))}
      </div>
      <div
        className="flex justify-center gap-3"
        style={{ transform: `translateX(${-move}px)`, willChange: 'transform' }}
      >
        {ROW2.map((item) => (
          <Tile key={item.label} {...item} />
        ))}
      </div>
    </section>
  )
}
