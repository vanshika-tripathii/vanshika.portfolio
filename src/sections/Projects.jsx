import { Bullets, GlowCard, Reveal, SectionHeading, Tag } from '../components/ui'
import { projects } from '../data'

export default function Projects() {
  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-5 py-24">
      <SectionHeading label="03 · Projects" title="Things I've shipped." />
      <div className="grid gap-6 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.12} className="h-full">
            <GlowCard className="flex h-full flex-col p-7">
              <div className="flex items-center justify-between">
                <span className="font-display text-5xl font-extrabold text-white/[0.06]">0{i + 1}</span>
                <span className="size-2.5 rounded-full bg-gradient shadow-[0_0_14px_rgb(34_211_238/0.9)]" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold">{p.name}</h3>
              <p className="mt-1 text-sm text-gradient font-semibold">{p.tagline}</p>
              <div className="mt-6 flex-1">
                <Bullets items={p.points} />
              </div>
              <ul className="mt-7 flex flex-wrap gap-2">
                {p.stack.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </ul>
            </GlowCard>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
