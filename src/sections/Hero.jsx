import { motion } from 'motion/react'
import { ease } from '../components/ease'
import { CountUp } from '../components/ui'
import { experience, profile, projects } from '../data'

const STATS = [
  { value: 1000, suffix: '+', label: 'concurrent AI calls' },
  { value: projects.length, label: 'shipped AI products' },
  { value: experience.length, label: 'roles at Cloudhire' },
]

function RisingWord({ word, delay }) {
  return (
    <span className="inline-block overflow-hidden pb-2 align-bottom">
      {word.split('').map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ y: '110%' }}
          animate={{ y: 0 }}
          transition={{ duration: 0.9, delay: delay + i * 0.045, ease }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  )
}

export default function Hero() {
  const [first, last] = profile.name.toUpperCase().split(' ')
  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-24 sm:pt-44 sm:pb-32">
      <div aria-hidden="true" className="grid-bg absolute inset-0" />
      <div aria-hidden="true" className="orb absolute -top-40 -left-32 size-[34rem] rounded-full bg-neon-pink/25 blur-[120px]" />
      <div
        aria-hidden="true"
        className="orb absolute -top-20 right-[-10rem] size-[30rem] rounded-full bg-neon-cyan/20 blur-[120px] [animation-delay:-7s]"
      />

      <div className="relative mx-auto max-w-6xl px-5">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-4 py-1.5 font-mono text-xs text-muted"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-neon-cyan opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2 rounded-full bg-neon-cyan" />
          </span>
          {profile.location}
        </motion.p>

        <h1 className="mt-8 font-display text-[clamp(2.75rem,11vw,8.5rem)] font-extrabold leading-[0.92] tracking-tight">
          <RisingWord word={first} delay={0.15} />
          <br />
          <span className="text-gradient drop-shadow-[0_0_40px_rgb(167_139_250/0.35)]">
            <RisingWord word={last} delay={0.45} />
          </span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0, ease }}
        >
          <p className="mt-8 font-display text-lg font-medium sm:text-2xl">
            {profile.role} <span className="text-muted">·</span> <span className="text-gradient">Voice AI</span>
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Building real-time voice AI, LLM integrations and full-stack web apps — from WebRTC interview platforms to
            AI dialers handling 1000+ concurrent calls.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full bg-gradient px-7 py-3.5 text-sm font-semibold text-ink shadow-[0_0_40px_-8px_rgb(244_114_208/0.7)] transition-transform hover:scale-[1.04] active:scale-100"
            >
              View my work
            </a>
            <a
              href="#contact"
              className="rounded-full border border-line px-7 py-3.5 text-sm font-semibold transition-colors hover:border-neon-cyan/60 hover:text-neon-cyan"
            >
              Contact me
            </a>
          </div>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="mt-20 grid max-w-3xl grid-cols-3 gap-4 border-t border-line pt-8"
        >
          {STATS.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-3xl font-bold sm:text-5xl text-gradient">
                <CountUp to={s.value} suffix={s.suffix} />
              </dd>
              <dd className="mt-2 text-xs text-muted sm:text-sm">{s.label}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}
