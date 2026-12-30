import { links, profile } from '../data'
import Robot from './Robot'

const LINES = ['Listen closely.', 'Weave the words.', 'Give them form.']

export function Intro() {
  return (
    <div>
      <p className="text-xl font-light lg:text-2xl">Hello! I am</p>
      <h1 className="mt-2 font-brush text-[clamp(3.5rem,6.2vw,6.5rem)] leading-[0.85] uppercase">{profile.name}</h1>
      <p className="mt-2 font-brush text-[clamp(2.4rem,4.4vw,4.6rem)] leading-[0.9] text-seal uppercase">a {profile.role}</p>
      <p className="mt-4 text-xl font-light lg:text-2xl">who teaches machines to talk</p>
      <div className="mt-9 flex flex-wrap items-center gap-8">
        <a href="#case-studies" className="btn-stroke px-10 py-4 font-brush text-3xl leading-none tracking-wide text-paper uppercase transition-transform hover:scale-105">
          See my work
        </a>
        <a
          href={links.resume || `mailto:${profile.email}`}
          className="border-b-2 border-seal/40 font-brush text-3xl leading-none tracking-wide text-seal uppercase transition-colors hover:border-seal"
        >
          {links.resume ? 'Resume' : 'Email me'}
        </a>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="hero" aria-label="Introduction" className="relative h-full w-[calc(100vw-120px)] shrink-0">
      <img src="/ink/plum.webp" alt="" className="absolute top-0 left-0 h-[34vh]" />
      <div className="absolute top-[40vh] left-[2.5vw] w-[11vw] space-y-[0.5em] font-brush text-[clamp(1.2rem,2vw,2.3rem)] leading-[0.95] text-gold">
        {LINES.map((l) => (
          <p key={l}>{l}</p>
        ))}
      </div>
      <img src="/ink/sun.webp" alt="" className="absolute top-[15vh] left-[13vw] h-[min(38vh,27vw)]" />
      <Robot className="absolute bottom-[2vh] left-[17vw] h-[min(60vh,34vw)]" />
      <div className="absolute top-[55%] left-[52%] w-[45%] -translate-y-1/2">
        <Intro />
      </div>
    </section>
  )
}
