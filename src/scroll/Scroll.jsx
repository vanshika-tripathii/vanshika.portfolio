import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { links } from '../data'
import AiWork from './AiWork'
import AskAi from './AskAi'
import CaseStudies from './CaseStudies'
import Contact from './Contact'
import Experience from './Experience'
import Hero from './Hero'
import Results from './Results'
import SideProject from './SideProject'
import Skills from './Skills'
import TechStack from './TechStack'

const ROLLER = 120
const PANELS = [
  { id: 'hero', label: 'Start' },
  { id: 'tech-stack', label: 'Tech stack' },
  { id: 'experience', label: 'Experience' },
  { id: 'case-studies', label: 'Case studies' },
  { id: 'ai-work', label: 'Working with AI' },
  { id: 'skills', label: 'Skills' },
  { id: 'results', label: 'Results' },
  { id: 'side-project', label: 'Side projects' },
  { id: 'ask-ai', label: 'Ask AI' },
  { id: 'contact', label: 'Contact' },
]
const NAV = [
  ['Experience', '#experience'],
  ['Work', '#case-studies'],
  ['Skills', '#skills'],
  ['Contact', '#contact'],
]

const Roller = ({ className = '' }) => (
  <img src="/ink/roller.svg" alt="" style={{ width: ROLLER }} className={`h-screen shrink-0 drop-shadow-[0_0_18px_rgb(44_43_39/0.55)] ${className}`} />
)

// Resolves once fonts and images are in, or after 5s on a slow connection.
const pageReady = () =>
  Promise.race([
    Promise.all([
      document.fonts.ready,
      ...[...document.images].map((img) => img.decode().catch(() => {})),
      new Promise((r) => setTimeout(r, 700)),
    ]),
    new Promise((r) => setTimeout(r, 5000)),
  ])

function Nav({ progress, panel, goTo }) {
  const item = 'font-brush text-[1.7rem] leading-none tracking-wide text-seal/75 uppercase transition-colors hover:text-seal'
  return (
    <header className="absolute top-[62px] right-10 z-20 flex items-center gap-12">
      <nav aria-label="Main" className="flex items-center gap-12">
        {NAV.map(([name, href]) => (
          <a key={href} href={href} className={item}>
            {name}
          </a>
        ))}
        {links.resume && (
          <a href={links.resume} className={item}>
            Resume
          </a>
        )}
      </nav>
      <button type="button" onClick={() => goTo('hero')} aria-label={`Now at ${panel.label}. Back to start`} className="paper relative size-16 cursor-pointer rounded-full shadow-[0_0_0_6px_var(--color-paper)]">
        <svg viewBox="0 0 64 64" className="absolute inset-0 -rotate-90" aria-hidden="true">
          <circle cx="32" cy="32" r="27" fill="none" stroke="#6b4226" strokeOpacity=".15" strokeWidth="6" />
          <motion.circle cx="32" cy="32" r="27" fill="none" stroke="#6b4226" strokeWidth="5" strokeLinecap="round" style={{ pathLength: progress }} />
        </svg>
        <motion.span key={panel.id} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} className="relative font-brush text-3xl leading-none text-seal">
          {PANELS.indexOf(panel) + 1}
        </motion.span>
      </button>
    </header>
  )
}

export default function Scroll() {
  const track = useRef(null)
  const reduced = useReducedMotion()
  const [distance, setDistance] = useState(0)
  const [phase, setPhase] = useState('loading') // loading -> opening -> open
  const [panel, setPanel] = useState(PANELS[0])

  const { scrollY } = useScroll()
  const eased = useSpring(scrollY, { stiffness: 130, damping: 28, mass: 0.4 })
  const x = useTransform(reduced ? scrollY : eased, (v) => -Math.max(0, Math.min(v, distance)))
  const progress = useTransform(x, (v) => (distance ? -v / distance : 0))
  const far = useTransform(x, (v) => v * -0.35)

  // One pixel scrolled down is one pixel moved sideways.
  useLayoutEffect(() => {
    const measure = () => setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(track.current)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  useEffect(() => {
    let live = true
    history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
    pageReady().then(() => live && setPhase('opening'))
    return () => {
      live = false
      history.scrollRestoration = 'auto'
    }
  }, [])

  useEffect(() => {
    document.documentElement.style.overflow = phase === 'open' ? '' : 'hidden'
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [phase])

  useMotionValueEvent(x, 'change', (v) => {
    const mid = -v + window.innerWidth / 2
    const now = PANELS.findLast((p) => (document.getElementById(p.id)?.offsetLeft ?? 0) + ROLLER <= mid) ?? PANELS[0]
    setPanel(now)
  })

  const goTo = useCallback(
    (id) => {
      const el = document.getElementById(id)
      if (!el) return
      const left = id === 'hero' ? 0 : el.offsetLeft + ROLLER
      window.scrollTo({ top: left, behavior: reduced ? 'auto' : 'smooth' })
    },
    [reduced],
  )

  const onClick = (e) => {
    const id = e.target.closest('a[href^="#"]')?.getAttribute('href').slice(1)
    if (!id) return
    e.preventDefault()
    goTo(id)
  }

  // Tabbing to something off screen brings its panel into view.
  const onFocus = (e) => {
    const r = e.target.getBoundingClientRect()
    if (!e.target.matches(':focus-visible') || (r.left >= 0 && r.right <= window.innerWidth)) return
    const start = track.current.getBoundingClientRect().left
    window.scrollTo({ top: r.left - start - (window.innerWidth - r.width) / 2, behavior: reduced ? 'auto' : 'smooth' })
  }

  const open = phase !== 'loading'
  const unroll = { duration: reduced ? 0 : 1.6, ease: [0.7, 0, 0.2, 1] }

  return (
    <div onClick={onClick} style={{ height: `calc(100vh + ${distance}px)` }}>
      <div className="fixed inset-0 overflow-clip">
        <motion.div
          initial={{ clipPath: 'inset(0 50% 0 50%)' }}
          animate={{ clipPath: open ? 'inset(0 0% 0 0%)' : 'inset(0 50% 0 50%)' }}
          transition={unroll}
          className="absolute inset-0"
          inert={phase !== 'open'}
        >
          <motion.main ref={track} style={{ x }} onFocus={onFocus} className="absolute inset-y-0 left-0 flex w-max will-change-transform">
            <Roller className="relative z-10" />
            <div className="relative flex">
              <div className="brocade absolute inset-x-0 top-[14px] bottom-[14px]" />
              <div className="paper absolute inset-x-0 top-[44px] bottom-[44px] shadow-[0_0_10px_rgb(44_43_39/0.3)]" />
              <div className="absolute inset-x-0 top-[44px] bottom-[44px] overflow-clip" aria-hidden="true">
                <motion.div style={{ x: far }} className="absolute bottom-0 left-0 flex w-max opacity-80">
                  {/* Every other copy is mirrored so the ridges join up */}
                  {Array.from({ length: 6 }, (_, i) => (
                    <img key={i} src="/ink/mountains.webp" alt="" className={`h-[46vh] w-auto max-w-none ${i % 2 ? '-scale-x-100' : ''}`} />
                  ))}
                </motion.div>
              </div>
              <div className="relative my-[44px] flex h-[calc(100vh-88px)]">
                <Hero />
                <TechStack x={x} />
                <Experience />
                <CaseStudies />
                <AiWork />
                <Skills />
                <Results x={x} />
                <SideProject />
                <AskAi />
                <Contact />
              </div>
            </div>
            <Roller className="relative z-10" />
          </motion.main>
          <Nav progress={progress} panel={panel} goTo={goTo} />
        </motion.div>

        {phase !== 'open' && (
          <div aria-hidden="true">
            <motion.div initial={{ x: `calc(50vw - ${ROLLER}px)` }} animate={{ x: open ? '0vw' : `calc(50vw - ${ROLLER}px)` }} transition={unroll} className="absolute top-0 left-0">
              <Roller />
            </motion.div>
            <motion.div
              initial={{ x: '50vw' }}
              animate={{ x: open ? '102vw' : '50vw' }}
              transition={unroll}
              onAnimationComplete={() => phase === 'opening' && setPhase('open')}
              className="absolute top-0 left-0"
            >
              <Roller />
            </motion.div>
          </div>
        )}
      </div>
    </div>
  )
}
