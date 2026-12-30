import { education, experience } from '../data'
import { Hanging, Panel, Points } from './parts'

export default function Experience() {
  return (
    <Panel id="experience" title="Experience">
      <div className="mt-8 flex flex-col gap-10 wide:mt-[2.2em] wide:flex-row wide:items-start wide:gap-[2em]">
        {experience.map((job) => (
          <Hanging key={job.company + job.title} as="article" className={job.points.length > 5 ? 'wide:w-[46em]' : 'wide:w-[37em]'}>
            <p className="text-[0.85em] text-seal">
              {[job.period, job.type].filter(Boolean).join(' · ')}
            </p>
            <h3 className="mt-1 text-[1.3em] leading-tight font-medium">{job.title}</h3>
            <p className="font-brush text-[1.9em] leading-none text-seal">{job.company}</p>
            <Points items={job.points} />
          </Hanging>
        ))}
        <Hanging as="article" className="wide:w-[19em]">
          <p className="text-[0.85em] text-seal">{education.period} · Education</p>
          <h3 className="mt-1 text-[1.3em] leading-tight font-medium">{education.degree}</h3>
          <p className="mt-2 text-soft">{education.institute}</p>
          <p className="mt-4 font-brush text-[3em] leading-none text-seal">{education.cgpa}</p>
          <p className="text-soft">CGPA</p>
        </Hanging>
      </div>
    </Panel>
  )
}
