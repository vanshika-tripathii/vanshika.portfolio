import { motion, useTransform } from 'motion/react'
import { stack } from '../data'

export function Seal({ children, className = '' }) {
  return (
    <span
      className={`flex items-center justify-center rounded-[14%] bg-seal text-center font-brush leading-none text-paper shadow-[0_4px_10px_rgb(44_43_39/0.25)] ring-2 ring-paper/80 ring-inset ${className}`}
    >
      {children}
    </span>
  )
}

function Spoke({ name, angle, turn }) {
  const upright = useTransform(turn, (t) => -angle - t)
  return (
    <li className="absolute inset-0" style={{ transform: `rotate(${angle}deg)` }}>
      <motion.div style={{ rotate: upright }} className="absolute top-[4.5%] left-1/2 -mt-[5.5vh] -ml-[5.5vh] size-[11vh]">
        <Seal className="size-full text-[3.3vh] transition-transform hover:scale-110">{name}</Seal>
      </motion.div>
    </li>
  )
}

// The ring turns as the scroll unrolls.
export default function TechStack({ x }) {
  const turn = useTransform(x, (v) => v * -0.05)
  return (
    <section id="tech-stack" aria-labelledby="stack-title" className="relative flex h-full w-[max(1000px,82vw)] shrink-0 items-center">
      <h2 id="stack-title" className="[writing-mode:vertical-rl] ml-[8vw] rotate-180 font-brush text-[clamp(4rem,13vh,8rem)] leading-none tracking-wide uppercase">
        Tech stack
      </h2>
      <div className="relative ml-[9vw] size-[66vh] shrink-0">
        <img src="/ink/enso.webp" alt="" className="absolute inset-0 size-full" />
        <span className="absolute inset-0 flex flex-col items-center justify-center font-brush leading-[0.8] text-ink/85 uppercase">
          <span className="text-[11vh]">Tools</span>
          <span className="mt-[1.5vh] text-[4.4vh] text-seal">of the trade</span>
        </span>
        <motion.ul style={{ rotate: turn }} className="absolute inset-0">
          {stack.map((name, i) => (
            <Spoke key={name} name={name} angle={(360 / stack.length) * i} turn={turn} />
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
