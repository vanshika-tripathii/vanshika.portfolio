import { useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'

const LIFE = 520 // how long the ink stays wet, in ms
const INK = '59, 36, 21'

// A brush stroke that follows the mouse and dries away. Slow strokes are thick, fast ones thin.
export default function InkTrail() {
  const canvas = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const el = canvas.current
    const ctx = el.getContext('2d')
    let points = []
    let frame = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2)
      el.width = window.innerWidth * dpr
      el.height = window.innerHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = () => {
      const now = performance.now()
      points = points.filter((p) => now - p.t < LIFE)
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      if (points.length > 2) {
        // Half widths along the stroke: tapered at the tail, pointed at the tip
        const edge = points.map((p, i) => {
          const a = points[Math.max(0, i - 1)]
          const b = points[Math.min(points.length - 1, i + 1)]
          const len = Math.hypot(b.x - a.x, b.y - a.y) || 1
          const w = p.w * (1 - (now - p.t) / LIFE) * Math.min(1, (points.length - i) / 3)
          return { x: p.x, y: p.y, nx: (-(b.y - a.y) / len) * w, ny: ((b.x - a.x) / len) * w }
        })
        const line = (k) => edge.map((e) => [e.x + e.nx * k, e.y + e.ny * k])
        const trace = (pts, start) => {
          if (start) ctx.moveTo(...pts[0])
          else ctx.lineTo(...pts[0])
          for (let i = 1; i < pts.length - 1; i++) ctx.quadraticCurveTo(...pts[i], (pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2)
          ctx.lineTo(...pts.at(-1))
        }
        ctx.beginPath()
        trace(line(1), true)
        trace(line(-1).reverse())
        ctx.closePath()
        ctx.fillStyle = `rgba(${INK}, 0.62)`
        ctx.shadowColor = `rgba(${INK}, 0.5)`
        ctx.shadowBlur = 9
        ctx.fill()
        ctx.shadowBlur = 0
        // Loose bristles
        ctx.strokeStyle = `rgba(${INK}, 0.4)`
        ctx.lineWidth = 1
        for (const k of [-1.3, -0.55, 0.4, 1.22]) {
          ctx.beginPath()
          trace(line(k), true)
          ctx.stroke()
        }
      }
      frame = points.length ? requestAnimationFrame(draw) : 0
    }

    const move = (e) => {
      if (e.pointerType !== 'mouse') return
      const last = points.at(-1)
      const t = performance.now()
      const dist = last ? Math.hypot(e.clientX - last.x, e.clientY - last.y) : 0
      if (last && dist < 3) return
      const speed = last ? dist / Math.max(1, t - last.t) : 0
      const target = Math.max(3.5, 12 - speed * 3.2)
      points.push({ x: e.clientX, y: e.clientY, t, w: last ? last.w * 0.7 + target * 0.3 : 6 })
      if (!frame) frame = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
    }
  }, [reduced])

  return <canvas ref={canvas} aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 size-full mix-blend-multiply" />
}
