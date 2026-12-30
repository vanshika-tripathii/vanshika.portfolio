import { links, profile } from '../data'
import { Panel } from './parts'

const FIELD = 'w-full rounded-md border border-ink/40 bg-[#fdfaee] px-4 py-3 text-ink placeholder:text-soft/80 focus:border-seal'

// Gmail's website can't open a filled-in message on phones, so phones use their own email app.
const PHONE = /Android|iPhone|iPod/i.test(navigator.userAgent)
const GMAIL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`

// There is no server behind the site, so the form writes the email for the visitor to send.
function compose(e) {
  e.preventDefault()
  const f = new FormData(e.currentTarget)
  const subject = encodeURIComponent(`Hello from ${f.get('name')}`)
  const body = encodeURIComponent(`${f.get('message')}\n\n${f.get('name')}`)
  if (PHONE) window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  else window.open(`${GMAIL}&su=${subject}&body=${body}`, '_blank', 'noopener')
}

export default function Contact() {
  const more = [
    ['LinkedIn', profile.linkedin],
    ['GitHub', profile.github],
    ['Email', PHONE ? `mailto:${profile.email}` : GMAIL],
    links.resume && ['Resume', links.resume],
    links.booking && ['Book a call', links.booking],
  ].filter(Boolean)
  return (
    <Panel id="contact" title="Let's work together" className="overflow-clip wide:w-[72em] wide:pl-[30em]">
      <img src="/ink/bamboo.webp" alt="" className="pointer-events-none absolute top-0 right-0 h-full w-auto max-w-none opacity-15 wide:right-auto wide:left-[3em] wide:opacity-80" />
      <form onSubmit={compose} className="relative mt-8 space-y-4 wide:mt-[2.2em] wide:w-[32em]">
        <label className="block">
          <span className="mb-1 block text-[0.9em] text-soft">Your name</span>
          <input name="name" required autoComplete="name" className={FIELD} />
        </label>
        <label className="block">
          <span className="mb-1 block text-[0.9em] text-soft">What do you need?</span>
          <textarea name="message" required rows="4" className={`${FIELD} resize-none`} />
        </label>
        <button type="submit" className="btn-stroke cursor-pointer px-12 py-4 font-brush text-3xl leading-none tracking-wide text-paper uppercase transition-transform hover:scale-105">
          Send it
        </button>
        <p className="text-[0.85em] text-soft">This opens {PHONE ? 'your email app' : 'Gmail'} with the message ready to send.</p>
      </form>
      <ul className="relative mt-8 flex flex-wrap gap-x-8 gap-y-3 wide:mt-[2em]">
        {more.map(([name, href]) => (
          <li key={name}>
            <a href={href} {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })} className="text-seal underline decoration-seal/40 underline-offset-4 hover:decoration-seal">
              {name}
            </a>
          </li>
        ))}
      </ul>
    </Panel>
  )
}
