import { useState } from 'react'
import { Reveal } from '../components/ui'
import { profile } from '../data'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const links = [
    { label: 'LinkedIn', value: 'in/vanshika-tripathi', href: profile.linkedin, external: true },
    { label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
  ]

  return (
    <section id="contact" className="relative overflow-hidden px-5 py-32">
      <div
        aria-hidden="true"
        className="orb absolute left-1/2 top-1/2 size-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon-violet/15 blur-[140px]"
      />
      <div className="relative mx-auto max-w-4xl text-center">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon-cyan">05 · Contact</p>
          <h2 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-balance sm:text-7xl">
            Let's <span className="text-gradient">talk.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <a
            href={`mailto:${profile.email}`}
            className="mt-10 inline-block break-all font-display text-lg font-medium underline decoration-neon-pink/40 decoration-2 underline-offset-8 transition-colors hover:decoration-neon-pink sm:text-2xl"
          >
            {profile.email}
          </a>
          <div className="mt-6">
            <button
              type="button"
              onClick={copy}
              className="rounded-full border border-line px-5 py-2 font-mono text-xs text-muted transition-colors hover:border-neon-cyan/60 hover:text-neon-cyan"
            >
              {copied ? 'Copied ✓' : 'Copy email'}
            </button>
          </div>
        </Reveal>
        <Reveal delay={0.25}>
          <ul className="mt-14 flex flex-wrap justify-center gap-4">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target={l.external ? '_blank' : undefined}
                  rel={l.external ? 'noreferrer' : undefined}
                  className="group flex items-center gap-3 rounded-full border border-line bg-panel/70 px-6 py-3 transition-all hover:border-neon-pink/50 hover:shadow-[0_0_30px_-8px_rgb(244_114_208/0.7)]"
                >
                  <span className="font-mono text-[11px] uppercase tracking-widest text-muted">{l.label}</span>
                  <span className="text-sm">{l.value}</span>
                  <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
