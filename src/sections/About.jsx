import { GlowCard, Reveal, SectionHeading } from '../components/ui'
import { education, profile } from '../data'

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-5 py-24">
      <SectionHeading label="01 · About" title="Engineer behind the voice." />
      <div className="grid gap-8 md:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <p className="text-xl leading-relaxed text-text/90 sm:text-2xl">{profile.summary}</p>
          <p className="mt-6 text-base leading-relaxed text-muted">
            Currently a {profile.role} at Cloudhire, working across real-time audio, LLM integrations and the
            Node.js services behind them.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <GlowCard className="p-7">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-neon-pink">Education</p>
            <h3 className="mt-4 font-display text-lg font-bold">{education.degree}</h3>
            <p className="mt-2 text-sm text-muted">{education.institute}</p>
            <div className="mt-6 flex items-end justify-between border-t border-line pt-5">
              <span className="font-mono text-xs text-muted">{education.period}</span>
              <span className="text-right">
                <span className="block font-mono text-[10px] uppercase tracking-widest text-muted">CGPA</span>
                <span className="font-display text-2xl font-bold text-gradient">{education.cgpa}</span>
              </span>
            </div>
          </GlowCard>
        </Reveal>
      </div>
    </section>
  )
}
