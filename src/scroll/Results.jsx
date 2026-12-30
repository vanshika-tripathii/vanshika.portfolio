import { motion, useTransform } from 'motion/react'
import { useRef } from 'react'
import { results } from '../data'
import { Panel } from './parts'
import { WAVE, waveY } from './wave'

// Where each result sits along the stroke, above or below it
const SPOTS = [
  { t: 0.13, top: '64%' },
  { t: 0.37, top: '12%' },
  { t: 0.57, top: '12%' },
  { t: 0.77, top: '64%' },
  { t: 0.94, top: '64%' },
]
const clamp = (n) => Math.max(0, Math.min(1, n))

function Result({ value, label }) {
  return (
    <>
      <span className="block font-brush text-5xl leading-[0.9] wide:text-[3em] wide:whitespace-nowrap">{value}</span>
      <span className="mt-1 block text-soft wide:text-[1.1em] wide:leading-snug">{label}</span>
    </>
  )
}

function Spot({ spot, drawn, children }) {
  const opacity = useTransform(drawn, [spot.t - 0.12, spot.t + 0.02], [0, 1])
  return (
    <motion.li style={{ left: `${spot.t * 100}%`, top: spot.top, opacity }} className="absolute w-[17em] -translate-x-1/2">
      {children}
    </motion.li>
  )
}

function Stroke({ x }) {
  const art = useRef(null)
  // Share of the stroke painted so far. The brush stays about 3/4 across the screen.
  const drawn = useTransform(x, () => {
    if (!art.current) return 0
    const r = art.current.getBoundingClientRect()
    return clamp((window.innerWidth * 0.76 - r.left) / r.width)
  })
  const clipPath = useTransform(drawn, (t) => `inset(-20% ${(1 - t) * 100}% -20% 0)`)
  const left = useTransform(drawn, (t) => `${t * 100}%`)
  const top = useTransform(drawn, (t) => `${(waveY(clamp((t * WAVE.width - 40) / (WAVE.width - 80))) / WAVE.height) * 100}%`)
  return (
    <div className="relative ml-[5vh] h-full w-[215vh] shrink-0">
      <div ref={art} className="absolute inset-x-0 top-1/2 aspect-[2400/560] -translate-y-1/2">
        <motion.img src="/ink/wave.webp" alt="" style={{ clipPath }} className="size-full max-w-none" />
        <motion.div style={{ left, top }} className="absolute">
          <img src="/ink/brush.webp" alt="" className="absolute bottom-0 left-0 h-[34vh] w-auto max-w-none origin-bottom -translate-x-1/2 rotate-[14deg]" />
        </motion.div>
      </div>
      <ul className="absolute inset-0">
        {results.map((r, i) => (
          <Spot key={r.value} spot={SPOTS[i]} drawn={drawn}>
            <Result {...r} />
          </Spot>
        ))}
      </ul>
    </div>
  )
}

export default function Results({ x }) {
  return (
    <Panel id="results" title="Results" vertical={Boolean(x)} className="wide:pr-[12vh]">
      {x ? (
        <Stroke x={x} />
      ) : (
        <ul className="mt-8 space-y-7">
          {results.map((r) => (
            <li key={r.value} className="border-l-4 border-seal pl-5">
              <Result {...r} />
            </li>
          ))}
        </ul>
      )}
    </Panel>
  )
}
