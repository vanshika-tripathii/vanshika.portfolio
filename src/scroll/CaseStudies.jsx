import { motion } from 'motion/react'
import { useState } from 'react'
import { caseStudies } from '../data'
import { Panel, Points, Tags } from './parts'

export default function CaseStudies() {
  const [slug, setSlug] = useState(caseStudies[0].slug)
  const study = caseStudies.find((c) => c.slug === slug)
  return (
    <Panel id="case-studies" title="Case studies">
      <div className="mt-8 flex flex-col-reverse gap-8 wide:mt-[2em] wide:flex-row wide:gap-[3em]">
        <motion.article
          key={slug}
          id="case-study"
          aria-live="polite"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col gap-6 wide:w-[62em] wide:flex-row wide:gap-[2.4em]"
        >
          <figure className="shrink-0">
            <img src={`/work/${study.art}.webp`} alt="" className="torn aspect-[8/5] w-full wide:h-[20em] wide:w-auto" />
            <figcaption className="mt-2 text-[0.78em] text-soft">Illustration with sample data</figcaption>
          </figure>
          <div>
            <p className="text-[0.85em] font-medium tracking-wide text-seal">{study.tagline}</p>
            <h3 className="mt-1 text-[1.9em] leading-tight font-medium">{study.name}</h3>
            <Points items={study.points} />
            <Tags items={study.stack} />
          </div>
        </motion.article>
        <div className="flex flex-col gap-3 wide:w-[21em] wide:gap-[0.9em]" role="group" aria-label="Choose a case study">
          {caseStudies.map((c) => {
            const on = c.slug === slug
            return (
              <button
                key={c.slug}
                type="button"
                aria-pressed={on}
                aria-controls="case-study"
                onClick={() => setSlug(c.slug)}
                className={`flex cursor-pointer items-center gap-4 border-l-4 p-2 text-left transition-colors ${on ? 'border-seal bg-seal/8' : 'border-transparent hover:bg-seal/5'}`}
              >
                <img src={`/work/${c.art}.webp`} alt="" className={`h-14 w-auto transition wide:h-[4.4em] ${on ? '' : 'grayscale'}`} />
                <span>
                  <span className="block leading-tight font-medium">{c.name}</span>
                  <span className="mt-0.5 block text-[0.82em] leading-snug text-soft">{c.tagline}</span>
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </Panel>
  )
}
