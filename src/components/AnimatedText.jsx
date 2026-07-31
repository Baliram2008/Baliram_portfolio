import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

function Char({ char, index, total, scrollYProgress }) {
  const start = index / total
  const end = start + 1 / total
  const opacity = useTransform(scrollYProgress, [start, end], [0.2, 1])
  return (
    <motion.span style={{ opacity }} className="inline-block">
      {char === ' ' ? '\u00A0' : char}
    </motion.span>
  )
}

export default function AnimatedText({ text, className = '' }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  })

  const chars = text.split('')

  return (
    <p ref={ref} className={className}>
      {chars.map((char, i) => (
        <Char key={i} char={char} index={i} total={chars.length} scrollYProgress={scrollYProgress} />
      ))}
    </p>
  )
}
