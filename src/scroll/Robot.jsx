import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

const EYES = [244, 356]

export default function Robot({ className = '' }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const [blink, setBlink] = useState(false)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 160, damping: 20 })
  const sy = useSpring(y, { stiffness: 160, damping: 20 })

  // Eyes follow the cursor
  useEffect(() => {
    const move = (e) => {
      const r = ref.current.getBoundingClientRect()
      const dx = e.clientX - (r.left + r.width / 2)
      const dy = e.clientY - (r.top + r.height * 0.34)
      const reach = Math.min(1, Math.hypot(dx, dy) / 260)
      const a = Math.atan2(dy, dx)
      x.set(Math.cos(a) * reach * 12)
      y.set(Math.sin(a) * reach * 8)
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [x, y])

  useEffect(() => {
    if (reduced) return
    let off
    const every = setInterval(() => {
      setBlink(true)
      off = setTimeout(() => setBlink(false), 140)
    }, 3800)
    return () => {
      clearInterval(every)
      clearTimeout(off)
    }
  }, [reduced])

  return (
    <div ref={ref} className={`aspect-[6/7] ${className}`}>
      <img src="/ink/robot.webp" alt="Ink painting of a small brown robot wearing red headphones, sitting with a tiny laptop" className="absolute inset-0 size-full" />
      <svg viewBox="0 0 600 700" className="absolute inset-0 size-full" aria-hidden="true">
        <defs>
          <filter id="glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="7" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <circle cx="300" cy="56" r="17" fill="#ffd36b" stroke="#3a2010" strokeWidth="5" filter="url(#glow)" className="animate-pulse motion-reduce:animate-none" />
        <motion.g style={{ x: sx, y: sy }}>
          {EYES.map((cx) => (
            <g key={cx} style={{ transform: `scaleY(${blink ? 0.1 : 1})`, transformOrigin: `${cx}px 240px`, transition: 'transform 90ms' }}>
              <rect x={cx - 19} y="212" width="38" height="56" rx="19" fill="#ffe3a0" filter="url(#glow)" />
              <circle cx={cx + 6} cy="227" r="6" fill="#fffdf0" />
            </g>
          ))}
          <path d="M282 284Q300 302 318 284" fill="none" stroke="#ffe3a0" strokeWidth="6" strokeLinecap="round" />
          <g fill="#c25a4e" opacity=".75">
            <ellipse cx="212" cy="284" rx="14" ry="8" />
            <ellipse cx="388" cy="284" rx="14" ry="8" />
          </g>
        </motion.g>
      </svg>
    </div>
  )
}
