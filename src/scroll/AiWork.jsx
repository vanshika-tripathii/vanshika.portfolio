import { aiWork } from '../data'
import { Hanging, Panel, Points } from './parts'

export default function AiWork() {
  return (
    <Panel id="ai-work" title="Working with AI">
      <div className="mt-8 flex flex-col gap-10 wide:mt-[2.6em] wide:flex-row wide:items-start wide:gap-[2.2em]">
        {aiWork.map((a) => (
          <Hanging key={a.title} className="wide:w-[20em]">
            <img src={`/ink/${a.art}.webp`} alt="" className="mx-auto h-40 w-auto max-w-full object-contain wide:h-[8.5em]" />
            <h3 className="mt-2 text-center font-brush text-[2em] leading-none text-seal">{a.title}</h3>
            <Points items={a.points} />
          </Hanging>
        ))}
      </div>
    </Panel>
  )
}
