import { motion } from 'motion/react'
import { GlowCard, Reveal, SectionHeading } from '../components/ui'
import { achievements, skills } from '../data'

export default function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-5 py-24">
      <SectionHeading label="04 · Skills" title="Tools of the trade." />
      <div className="grid gap-6 md:grid-cols-2">
        {Object.entries(skills).map(([group, items], gi) => (
          <Reveal key={group} delay={gi * 0.12}>
            <GlowCard className="h-full p-7">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-neon-cyan">{group}</p>
              <ul className="mt-6 flex flex-wrap gap-2.5">
                {items.map((s, i) => (
                  <motion.li
                    key={s}
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.04 }}
                    className="rounded-lg border border-line bg-white/[0.03] px-3.5 py-2 text-sm transition-all hover:-translate-y-0.5 hover:border-neon-pink/60 hover:shadow-[0_0_20px_-4px_rgb(244_114_208/0.6)]"
                  >
                    {s}
                  </motion.li>
                ))}
              </ul>
            </GlowCard>
          </Reveal>
        ))}
      </div>

      <div className="mt-20">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon-pink">Achievements</p>
        </Reveal>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {achievements.map((a, i) => (
            <Reveal key={a} delay={i * 0.1} className="h-full">
              <li className="h-full rounded-2xl border border-line bg-panel/60 p-6 text-[15px] leading-relaxed text-text/85">
                <span className="mb-4 block font-display text-2xl text-gradient" aria-hidden="true">
                  ★
                </span>
                {a}
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
