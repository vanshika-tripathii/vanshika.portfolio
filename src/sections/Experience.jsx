import { motion, useScroll, useSpring } from 'motion/react'
import { useRef } from 'react'
import { Bullets, Reveal, SectionHeading, Tag } from '../components/ui'
import { experience } from '../data'

export default function Experience() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <section id="experience" className="relative mx-auto max-w-6xl px-5 py-24">
      <SectionHeading label="02 · Experience" title="Where I've been building." />
      <div ref={ref} className="relative pl-8 sm:pl-12">
        <div aria-hidden="true" className="absolute left-[7px] top-2 bottom-2 w-px bg-line sm:left-[11px]" />
        <motion.div
          aria-hidden="true"
          style={{ scaleY: fill }}
          className="absolute left-[7px] top-2 bottom-2 w-px origin-top bg-gradient shadow-[0_0_12px_rgb(244_114_208/0.8)] sm:left-[11px]"
        />
        <ol className="space-y-16">
          {experience.map((job, i) => (
            <li key={job.title} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-8 top-1.5 size-4 rounded-full border-2 border-neon-pink bg-ink shadow-[0_0_16px_rgb(244_114_208/0.9)] sm:-left-12 sm:size-6"
              />
              <Reveal delay={i * 0.05}>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-neon-cyan">
                  {job.period} · {job.type}
                </p>
                <h3 className="mt-3 font-display text-2xl font-bold sm:text-3xl">{job.title}</h3>
                <p className="mt-1 text-muted">@ {job.company}</p>
                <div className="mt-6 max-w-3xl">
                  <Bullets items={job.points} />
                </div>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {job.stack.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
