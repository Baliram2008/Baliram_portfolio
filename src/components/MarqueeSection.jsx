import { useEffect, useRef, useState } from 'react'
import { SiPython, SiNumpy, SiPandas, SiMysql, SiScikitlearn } from 'react-icons/si'
import { FaChartBar } from 'react-icons/fa'

const ROW1 = [
  { icon: SiPython, label: 'Python', color: '#4B8BBE' },
  { icon: SiNumpy, label: 'NumPy', color: '#4DABCF' },
  { icon: SiPandas, label: 'Pandas', color: '#E70488' },
]

const ROW2 = [
  { icon: FaChartBar, label: 'Matplotlib', color: '#11557C' },
  { icon: SiMysql, label: 'MySQL', color: '#00A3C4' },
  { icon: SiScikitlearn, label: 'Machine Learning', color: '#F7931E' },
]

function Tile({ icon: Icon, label, color }) {
  return (
    <div className="flex-shrink-0 w-[28vw] sm:w-[300px] h-[110px] sm:h-[170px] rounded-2xl border border-line bg-white/[0.02] flex flex-col items-center justify-center gap-2 sm:gap-3">
      <Icon className="w-7 h-7 sm:w-12 sm:h-12" style={{ color }} />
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
