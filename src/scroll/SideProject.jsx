import { sideProjects } from '../data'
import { Hanging, Panel, Tags } from './parts'

const FRAME = 'h-40 rounded-md bg-ink wide:h-[9em]'

const Code = () => (
  <div aria-hidden="true" className={`${FRAME} flex flex-col justify-center px-5 font-mono leading-relaxed text-paper/85 *:text-[0.85em]`}>
    <p className="text-paper/50">// before</p>
    <p className="text-paper/70">- if (user = null) return</p>
    <p className="mt-2 text-paper/50">// after</p>
    <p className="text-[#b9d8a5]">+ if (user === null) return</p>
  </div>
)

// "3 + 4 = 7" drawn in the air, with the tracked finger at the end of the last stroke
const Air = () => (
  <svg viewBox="0 0 480 150" className={`${FRAME} w-full`} aria-hidden="true">
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="7">
      <path stroke="#f3ecd6" d="M52 50Q84 34 86 58Q86 74 66 75Q92 76 90 98Q84 122 50 106M122 78h36M140 60v36M212 42Q194 70 188 86Q212 84 238 86M224 66Q222 92 222 116M268 70h38M268 88h38" />
      <path stroke="#ffd36b" d="M338 48Q362 44 386 46Q368 78 358 116" />
    </g>
    <g stroke="#c9c2ac" strokeWidth="2.5" fill="#c9c2ac">
      <path fill="none" d="M358 116L386 122L410 128L436 140M410 128L416 106L428 96M416 106L440 108" />
      {[[358, 116, 7], [386, 122, 4.5], [410, 128, 4.5], [436, 140, 4.5], [416, 106, 4.5], [428, 96, 4.5], [440, 108, 4.5]].map(([x, y, r]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
      ))}
    </g>
  </svg>
)

const ART = { code: Code, air: Air }

export default function SideProject() {
  return (
    <Panel id="side-project" title="Side projects">
      <div className="mt-8 flex flex-col gap-10 wide:mt-[2.2em] wide:flex-row wide:gap-[2.2em]">
        {sideProjects.map((p) => {
          const Art = ART[p.art]
          return (
            <Hanging key={p.name} as="article" className="wide:w-[34em]">
              <Art />
              <p className="mt-5 text-[0.85em] font-medium text-seal wide:mt-[1.2em]">{p.tagline}</p>
              <h3 className="mt-1 text-[1.7em] leading-tight font-medium">{p.name}</h3>
              <p className="mt-2 leading-relaxed text-soft wide:leading-[1.5]">{p.text}</p>
              <Tags items={p.stack} />
              <p className="mt-4 flex gap-6 wide:mt-[1em]">
                {[
                  ['Live demo', p.live],
                  ['Code', p.code],
                ].map(
                  ([label, href]) =>
                    href && (
                      <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={`${p.name}: ${label}`} className="font-medium text-seal underline decoration-seal/40 underline-offset-4 hover:decoration-seal">
                        {label}
                      </a>
                    ),
                )}
              </p>
            </Hanging>
          )
        })}
      </div>
    </Panel>
  )
}
