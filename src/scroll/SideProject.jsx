import { useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'
import { sideProjects } from '../data'
import { Panel } from './parts'

// Screenshots that slowly fade into each other. Hovering pauses them.
function Slides({ shots, alt }) {
  const [at, setAt] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced || paused || shots.length < 2) return
    const id = setInterval(() => setAt((n) => (n + 1) % shots.length), 3200)
    return () => clearInterval(id)
  }, [reduced, paused, shots.length])
  return (
    <div
      role="img"
      aria-label={alt}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative aspect-[2/1] overflow-hidden rounded-md bg-ink shadow-[inset_0_0_0_1px_rgb(0_0_0/0.4),0_2px_10px_rgb(0_0_0/0.35)]"
    >
      {shots.map((s, i) => (
        <img key={s} src={`/work/${s}.webp`} alt="" className={`absolute inset-0 size-full object-cover transition-opacity duration-1000 ${i === at ? 'opacity-100' : 'opacity-0'}`} />
      ))}
    </div>
  )
}

export default function SideProject() {
  return (
    <Panel id="side-project" title="Side projects">
      <div className="mt-8 flex flex-col gap-10 wide:mt-[2em] wide:flex-row wide:gap-[2.2em]">
        {sideProjects.map((p) => (
          <article key={p.name} className="wood rounded-xl p-4 text-paper shadow-[0_14px_30px_rgb(59_36_21/0.35)] transition-transform duration-300 hover:-translate-y-1 wide:w-[36em] wide:p-[1em]">
            <Slides shots={p.shots} alt={p.alt} />
            <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 wide:mt-[0.8em]">
              <h3 className="text-[1.6em] leading-tight font-medium">{p.name}</h3>
              <p className="flex gap-5">
                {[
                  ['Live demo', p.live],
                  ['Code', p.code],
                ].map(
                  ([label, href]) =>
                    href && (
                      <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={`${p.name}: ${label}`} className="font-medium underline decoration-paper/50 underline-offset-4 hover:decoration-paper focus-visible:outline-paper">
                        {label}
                      </a>
                    ),
                )}
              </p>
            </div>
            <p className="mt-2 leading-relaxed text-paper/90 wide:mt-[0.4em] wide:leading-[1.5]">{p.text}</p>
            <ul className="mt-3 flex flex-wrap gap-2 wide:mt-[0.7em] wide:gap-[0.4em]" aria-label="Built with">
              {p.stack.map((t) => (
                <li key={t} className="rounded-full border border-paper/45 px-3 py-0.5 text-[0.8em] wide:px-[0.8em]">
                  {t}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Panel>
  )
}
