import { MotionConfig } from 'motion/react'
import { useSyncExternalStore } from 'react'
import InkTrail from './scroll/InkTrail'
import Mobile from './scroll/Mobile'
import Scroll from './scroll/Scroll'

// Keep this in step with the "wide" variant in index.css. The sideways scroll needs room. Phones and small windows get a plain vertical page.
const query = window.matchMedia('(min-width: 960px) and (min-height: 600px)')
const subscribe = (cb) => {
  query.addEventListener('change', cb)
  return () => query.removeEventListener('change', cb)
}

export default function App() {
  const wide = useSyncExternalStore(subscribe, () => query.matches)
  return (
    <MotionConfig reducedMotion="user">
      {wide ? <Scroll /> : <Mobile />}
      <InkTrail />
    </MotionConfig>
  )
}
