import { useRef, useState } from 'react'

export default function Magnet({ children, padding = 150, strength = 3, className = '' }) {
  const ref = useRef(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [active, setActive] = useState(false)

  function handleMouseMove(e) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dx = e.clientX - cx
    const dy = e.clientY - cy
    const dist = Math.hypot(dx, dy)
    const reach = Math.max(rect.width, rect.height) / 2 + padding

    if (dist < reach) {
      setActive(true)
      setPos({ x: dx / strength, y: dy / strength })
    } else if (active) {
      setActive(false)
      setPos({ x: 0, y: 0 })
    }
  }

  function handleMouseLeave() {
    setActive(false)
    setPos({ x: 0, y: 0 })
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
        transition: active ? 'transform 0.3s ease-out' : 'transform 0.6s ease-in-out',
        willChange: 'transform',
      }}
    >
      {children}
    </div>
  )
}
