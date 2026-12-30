import { stack } from '../data'
import AiWork from './AiWork'
import AskAi from './AskAi'
import CaseStudies from './CaseStudies'
import Robot from './Robot'
import Contact from './Contact'
import Experience from './Experience'
import { Intro } from './Hero'
import Results from './Results'
import SideProject from './SideProject'
import Skills from './Skills'
import { Seal } from './TechStack'

export default function Mobile() {
  return (
    <div className="paper min-h-screen overflow-x-clip">
      <div className="brocade h-[30px]" />
      <main className="mx-auto max-w-xl">
        <section aria-label="Introduction" className="relative px-6 pt-6 pb-10">
          <div className="relative mx-auto w-[78%]">
            <img src="/ink/sun.webp" alt="" className="absolute -top-2 -left-10 w-3/5" />
            <Robot className="relative w-full" />
          </div>
          <div className="mt-8">
            <Intro />
          </div>
        </section>
        <section id="tech-stack" className="px-6 py-14">
          <h2 className="font-brush text-6xl leading-none uppercase">Tech stack</h2>
          <ul className="mt-8 grid grid-cols-4 gap-3">
            {stack.map((name) => (
              <li key={name}>
                <Seal className="aspect-square w-full text-lg">{name}</Seal>
              </li>
            ))}
          </ul>
        </section>
        <Experience />
        <CaseStudies />
        <AiWork />
        <Skills />
        <Results />
        <SideProject />
        <AskAi />
        <Contact />
      </main>
      <img src="/ink/mountains.webp" alt="" className="h-40 w-full object-cover object-left-bottom" />
      <div className="brocade h-[30px]" />
    </div>
  )
}
