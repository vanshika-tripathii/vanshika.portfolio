import { aiWork, caseStudies, experience, profile, sideProjects } from '../data'
import { Panel } from './parts'

const prompt = `I'm considering hiring ${profile.name}, a ${profile.role.toLowerCase()} based in ${profile.location}.

From their portfolio:
- Roles: ${experience.map((e) => `${e.title} at ${e.company} (${e.period})`).join('; ')}
- Projects: ${caseStudies.map((c) => `${c.name} (${c.tagline})`).join('; ')}
- Side projects: ${sideProjects.map((p) => `${p.name} (${p.live})`).join('; ')}
- AI work: ${aiWork.flatMap((a) => a.points).join('; ')}
- LinkedIn: ${profile.linkedin}
- GitHub: ${profile.github}

Give me an honest, short assessment: what they are strong at and the evidence for it, which roles fit, and three questions to ask on a first call. If you can't verify something, say so instead of guessing.`

const ASSISTANTS = [
  { name: 'Claude', href: `https://claude.ai/new?q=${encodeURIComponent(prompt)}` },
  { name: 'ChatGPT', href: `https://chatgpt.com/?q=${encodeURIComponent(prompt)}` },
]

export default function AskAi() {
  return (
    <Panel id="ask-ai" title="Still unsure? Ask AI">
      <p className="mt-3 max-w-md text-soft wide:max-w-none">Opens a chat with my details filled in, so you can get a second opinion.</p>
      <div className="mt-8 flex gap-6 wide:mt-[3em] wide:justify-center wide:gap-[5em]">
        {ASSISTANTS.map((a) => (
          <a key={a.name} href={a.href} target="_blank" rel="noreferrer" className="group relative flex aspect-square w-1/2 max-w-56 items-center justify-center wide:w-[19em] wide:max-w-none">
            <img src="/ink/enso.webp" alt="" className="absolute inset-0 size-full transition-transform duration-700 group-hover:rotate-45" />
            <span className="relative font-brush text-3xl leading-none text-seal wide:text-[3em]">{a.name}</span>
          </a>
        ))}
      </div>
    </Panel>
  )
}
