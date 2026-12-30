import { animate, motion, useInView, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { ease } from './ease'

// Soft glow that follows the cursor across the whole page (mouse devices only)
export function Spotlight() {
  const x = useMotionValue(-500)
  const y = useMotionValue(-500)
  const bg = useMotionTemplate`radial-gradient(520px circle at ${x}px ${y}px, rgb(167 139 250 / 0.11), transparent 70%)`
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [x, y])
  return <motion.div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0" style={{ background: bg }} />
}

export function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeading({ label, title }) {
  return (
    <Reveal className="mb-12">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon-cyan">{label}</p>
      <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-balance">{title}</h2>
    </Reveal>
  )
}

// Card that tilts toward the cursor and lights up under it
export function GlowCard({ children, className = '' }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const mx = useMotionValue(50)
  const my = useMotionValue(50)
  const rx = useSpring(0, { stiffness: 200, damping: 20 })
  const ry = useSpring(0, { stiffness: 200, damping: 20 })
  const glow = useMotionTemplate`radial-gradient(380px circle at ${mx}% ${my}%, rgb(244 114 208 / 0.16), transparent 65%)`

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    const px = ((e.clientX - r.left) / r.width) * 100
    const py = ((e.clientY - r.top) / r.height) * 100
    mx.set(px)
    my.set(py)
    if (!reduce) {
      ry.set((px - 50) / 10)
      rx.set(-(py - 50) / 10)
    }
  }
  const onLeave = () => {
    rx.set(0)
    ry.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className={`group relative overflow-hidden rounded-2xl border border-line bg-panel/80 backdrop-blur transition-colors duration-300 hover:border-neon-violet/40 ${className}`}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: glow }}
      />
      <div className="relative">{children}</div>
    </motion.div>
  )
}

export function CountUp({ to, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const reduce = useReducedMotion()
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!inView || reduce) return
    const controls = animate(0, to, { duration: 1.6, ease, onUpdate: (v) => setVal(Math.round(v)) })
    return () => controls.stop()
  }, [inView, reduce, to])
  return (
    <span ref={ref}>
      {(reduce ? to : val).toLocaleString()}
      {suffix}
    </span>
  )
}

export function Tag({ children }) {
  return (
    <li className="rounded-full border border-line bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-muted transition-colors hover:border-neon-cyan/50 hover:text-neon-cyan">
      {children}
    </li>
  )
}

export function Bullets({ items }) {
  return (
    <ul className="space-y-2.5">
      {items.map((p) => (
        <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-text/85">
          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gradient" aria-hidden="true" />
          <span>{p}</span>
        </li>
      ))}
    </ul>
  )
}
