import { motion } from 'motion/react'
import { useRef } from 'react'
import { skills } from '../data'
import { Panel } from './parts'

const TILT = [-3, 2, -1.5, 3, -2.5, 1.5, 2.5]

// Pick a tag up, throw it, and it springs back to its place.
export default function Skills() {
  const box = useRef(null)
  return (
    <Panel id="skills" title="Stuff I'm good at" className="wide:w-[66em]">
      <p className="mt-3 text-soft">Go on, throw them around.</p>
      <div ref={box} className="mt-8 space-y-9 wide:mt-[2.4em] wide:space-y-[2.2em]">
        {Object.entries(skills).map(([group, items], g) => (
          <div key={group}>
            <h3 className="font-brush text-[2em] leading-none text-seal first-letter:uppercase">{group}</h3>
            <ul className="mt-4 flex flex-wrap gap-3 wide:gap-[0.9em]">
              {items.map((s, i) => (
                <motion.li
                  key={s}
                  drag
                  dragSnapToOrigin
                  dragConstraints={box}
                  dragElastic={0.4}
                  dragTransition={{ bounceStiffness: 260, bounceDamping: 12 }}
                  initial={{ rotate: TILT[(i + g * 3) % TILT.length] }}
                  whileHover={{ y: -8, rotate: 0 }}
                  whileDrag={{ scale: 1.12, rotate: 8, zIndex: 10 }}
                  className="relative cursor-grab touch-pan-y rounded-full border-2 border-seal bg-[#fdfaee] px-5 py-2 shadow-[0_3px_8px_rgb(44_43_39/0.14)] select-none active:cursor-grabbing wide:px-[1.3em] wide:py-[0.55em] wide:text-[1.12em]"
                >
                  {s}
                </motion.li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Panel>
  )
}
