// Generates the ink artwork in public/ink. Run: node scripts/make-ink.mjs [name ...]
// The ink filters are too slow to run live in the browser, so filtered art is saved as WebP.
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { WAVE, waveY } from '../src/scroll/wave.js'

const VECTOR = ['brocade', 'roller'] // no filters, stay SVG
const SCALE = { paper: 1, wood: 1, mountains: 1, stroke: 1.5, enso: 1.5, robot: 2, sun: 2, plum: 1.8, wave: 1, brush: 2, mic: 1.5, phone: 1.5, verdict: 1.5, bamboo: 1.6 }
const only = process.argv.slice(2)
const jobs = []
const out = (name, svg) => {
  if (only.length && !only.includes(name)) return
  const file = (ext) => fileURLToPath(new URL(`../public/ink/${name}.${ext}`, import.meta.url))
  if (VECTOR.includes(name)) return writeFileSync(file('svg'), svg)
  let img = sharp(Buffer.from(svg), { density: 72 * SCALE[name] })
  // The wash fades at the picture's edge. Trim it so mirrored copies join cleanly.
  if (name === 'mountains') img = img.extract({ left: 50, top: 0, width: 3100, height: 420 })
  jobs.push(img.webp({ quality: 82 }).toFile(file('webp')))
}
let seed = 7
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)

// Rough, bleeding edge plus dry-brush streaks.
const brush = (id, { rough = 10, freq = 0.03, dry = 0.5, sx = 0.01, sy = 0.25, s = 3 } = {}) => `
<filter id="${id}" x="-15%" y="-15%" width="130%" height="130%">
  <feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="4" seed="${s}" result="n"/>
  <feDisplacementMap in="SourceGraphic" in2="n" scale="${rough}" xChannelSelector="R" yChannelSelector="G" result="d"/>
  <feTurbulence type="fractalNoise" baseFrequency="${sx} ${sy}" numOctaves="3" seed="${s + 4}" result="g"/>
  <feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -7 ${3.6 + (1 - dry) * 2}" result="m"/>
  <feComposite in="d" in2="m" operator="in"/>
</filter>`
const wash = (id, s = 5, blur = 7) => `
<filter id="${id}" x="-20%" y="-20%" width="140%" height="140%">
  <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="4" seed="${s}" result="n"/>
  <feDisplacementMap in="SourceGraphic" in2="n" scale="50" xChannelSelector="R" yChannelSelector="G"/>
  <feGaussianBlur stdDeviation="${blur}"/>
</filter>`

// Paper grain
out('paper', `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><filter id="p" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="5" seed="8" stitchTiles="stitch"/><feDiffuseLighting lighting-color="#fffdf0" surfaceScale="1.1" diffuseConstant="1.02"><feDistantLight azimuth="50" elevation="66"/></feDiffuseLighting></filter><rect width="400" height="400" fill="#f6f1df"/><rect width="400" height="400" filter="url(#p)" opacity=".55"/></svg>`)

// Brocade border: overlapping wave scales
const scale = (x, y) => [30, 22, 14, 6].map((r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e6d3a6" stroke="#c0a062" stroke-width="1.3"/>`).join('')
out('brocade', `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="30" viewBox="0 0 60 30"><rect width="60" height="30" fill="#e6d3a6"/>${scale(0, 15)}${scale(60, 15)}${scale(30, 30)}${scale(0, 45)}${scale(60, 45)}</svg>`)

// Wood grain for the project cards
out('wood', `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="800"><filter id="g" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.035 0.0018" numOctaves="5" seed="23"/><feColorMatrix type="matrix" values="0 0 0 0 0.16  0 0 0 0 0.08  0 0 0 0 0.03  0 0 0 5.5 -2.35"/></filter><rect width="900" height="800" fill="#80512f"/><rect width="900" height="800" filter="url(#g)" opacity=".62"/></svg>`)

// Mountain range, one long painting behind every panel
const W = 3200, H = 420
const ridge = (base, amp, step) => {
  const pts = []
  const ph = rnd() * 9
  for (let x = -60; x <= W + 60; x += step) {
    const y = base - amp * (0.5 + 0.5 * Math.sin(x / 310 + ph)) * (0.55 + 0.45 * Math.sin(x / 127 + ph * 2)) - rnd() * amp * 0.22
    pts.push([x, y])
  }
  return pts
}
const area = (pts) => `M${pts.map((p) => p.map((n) => n.toFixed(1)).join(' ')).join('L')}L${W + 60} ${H}L-60 ${H}Z`
const layers = [[210, 150, 34, 0.2], [290, 150, 28, 0.3], [370, 130, 24, 0.42]].map(([b, a, st, o], i) => {
  const p = ridge(b, a, st)
  return `<path d="${area(p)}" fill="url(#f${i})" filter="url(#w)"/><path d="M${p.map((q) => q.map((n) => n.toFixed(1)).join(' ')).join('L')}" fill="none" stroke="#4a2f1b" stroke-width="${2 + i * 1.5}" opacity="${o}" filter="url(#b)"/>`
})
const grads = [0.24, 0.32, 0.44].map((o, i) => `<linearGradient id="f${i}" gradientUnits="userSpaceOnUse" x1="0" y1="${60 + i * 80}" x2="0" y2="${270 + i * 70}"><stop stop-color="#5e4028" stop-opacity="${o}"/><stop offset="1" stop-color="#5e4028" stop-opacity="0"/></linearGradient>`).join('')
out('mountains', `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs>${grads}${wash('w', 5, 3)}${brush('b', { rough: 14, dry: 0.7 })}</defs>${layers.join('')}</svg>`)

// Ink sun, darkest at the top so the robot stands out
out('sun', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><defs><linearGradient id="s" x2="0" y2="1"><stop stop-color="#6b4226"/><stop offset=".45" stop-color="#8a5c35"/><stop offset="1" stop-color="#bd9468"/></linearGradient>${brush('b', { rough: 14, dry: 0.08, sx: 0.012, sy: 0.09, s: 11 })}</defs><circle cx="200" cy="200" r="160" fill="url(#s)" filter="url(#b)"/></svg>`)

// Enso ring
out('enso', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800"><defs>${brush('b', { rough: 16, dry: -0.05, sx: 0.03, sy: 0.05, s: 21 })}</defs><g fill="none" stroke="#4a2f1b" stroke-linecap="round" filter="url(#b)"><path d="M250 118A318 318 0 1 0 420 83" stroke-width="30"/><path d="M262 128A306 306 0 0 0 200 634" stroke-width="22"/></g></svg>`)

// Brush stroke used behind buttons
out('stroke', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 90" preserveAspectRatio="none"><defs>${brush('b', { rough: 14, dry: -0.25, sx: 0.006, sy: 0.12, s: 14 })}</defs><path d="M18 26Q200 10 384 22L376 66Q190 80 24 68Z" fill="#6b4226" filter="url(#b)"/></svg>`)

// Plum branch
const blossoms = [[150, 92], [232, 150], [318, 128], [392, 214], [470, 196], [286, 226], [540, 268], [96, 40]]
const flower = ([x, y], i) => {
  const r = 11 + (i % 3) * 3
  const petals = [0, 1, 2, 3, 4].map((k) => {
    const a = (k * 72 + i * 25) * Math.PI / 180
    return `<circle cx="${(x + Math.cos(a) * r).toFixed(1)}" cy="${(y + Math.sin(a) * r).toFixed(1)}" r="${r * 0.72}" fill="#7f5534" opacity=".78"/>`
  }).join('')
  return `${petals}<circle cx="${x}" cy="${y}" r="${r * 0.3}" fill="#f0d9a0"/>`
}
out('plum', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><defs>${brush('b', { rough: 12, dry: 0.5, sx: 0.03, sy: 0.12, s: 9 })}${brush('f', { rough: 6, dry: 0.05, s: 4 })}</defs><g fill="none" stroke="#4a2f1b" stroke-linecap="round" filter="url(#b)"><path d="M-10 20Q110 50 200 120T400 200" stroke-width="17"/><path d="M390 198Q470 220 580 290" stroke-width="8"/><path d="M200 120Q270 100 340 122" stroke-width="7"/><path d="M270 165Q280 200 292 250" stroke-width="6"/><path d="M400 202Q440 200 490 184" stroke-width="5"/></g><g filter="url(#f)">${blossoms.map(flower).join('')}</g></svg>`)

// Ink robot with headphones and a tiny laptop. The eyes and antenna light are drawn live in Robot.jsx.
out('robot', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 700"><defs>
${brush('b', { rough: 9, freq: 0.03, dry: -0.2, sx: 0.05, sy: 0.02, s: 6 })}${brush('l', { rough: 5, dry: -0.1, s: 2 })}${brush('r', { rough: 6, dry: 0, sx: 0.02, sy: 0.1, s: 12 })}${wash('w', 9, 9)}
<radialGradient id="body" cx=".42" cy=".3" r=".8"><stop stop-color="#b07d4e"/><stop offset=".45" stop-color="#7a4d2c"/><stop offset="1" stop-color="#432714"/></radialGradient>
<linearGradient id="lid" x2="1" y2="1"><stop stop-color="#f6efd9"/><stop offset="1" stop-color="#d3c6a2"/></linearGradient></defs>
<ellipse cx="300" cy="668" rx="250" ry="20" fill="#4a2f1b" opacity=".28" filter="url(#w)"/>
<rect x="293" y="58" width="14" height="80" rx="6" fill="#3a2010" filter="url(#l)"/>
<path d="M222 376Q190 430 196 520Q204 610 300 612Q396 610 404 520Q410 430 378 376Z" fill="url(#body)" filter="url(#b)"/>
<g filter="url(#b)" fill="none" stroke="#5f3a20" stroke-linecap="round"><path d="M250 590Q200 596 150 622" stroke-width="54"/><path d="M350 590Q400 596 450 622" stroke-width="54"/></g>
<g filter="url(#b)"><rect x="82" y="542" width="82" height="126" rx="38" transform="rotate(-14 123 605)" fill="url(#body)"/><rect x="436" y="542" width="82" height="126" rx="38" transform="rotate(14 477 605)" fill="url(#body)"/></g>
<g filter="url(#l)" fill="none" stroke="#f3ecd6" opacity=".55" stroke-width="5"><g transform="rotate(-14 123 605)"><rect x="98" y="560" width="50" height="90" rx="24"/><path d="M110 592h26M110 608h26M110 624h26"/></g><g transform="rotate(14 477 605)"><rect x="452" y="560" width="50" height="90" rx="24"/><path d="M464 592h26M464 608h26M464 624h26"/></g></g>
<g filter="url(#b)" fill="none" stroke="#5a361d" stroke-linecap="round" stroke-width="36"><path d="M214 420Q156 480 202 560"/><path d="M386 420Q444 480 398 560"/></g>
<path d="M268 392h64" stroke="#a3322a" stroke-width="13" stroke-linecap="round" filter="url(#l)"/>
<rect x="136" y="122" width="328" height="250" rx="104" fill="url(#body)" filter="url(#b)"/>
<rect x="176" y="168" width="248" height="164" rx="70" fill="#1c0f07" stroke="#c9a478" stroke-width="4" filter="url(#l)"/>
<path d="M212 190Q236 178 268 178" fill="none" stroke="#f3ecd6" stroke-width="7" stroke-linecap="round" opacity=".35" filter="url(#l)"/>
<g filter="url(#r)"><path d="M122 236C118 62 482 62 478 236" fill="none" stroke="#f3ecd6" stroke-width="34" stroke-linecap="round"/><rect x="82" y="184" width="74" height="130" rx="34" fill="#f3ecd6"/><rect x="444" y="184" width="74" height="130" rx="34" fill="#f3ecd6"/><path d="M122 236C118 62 482 62 478 236" fill="none" stroke="#a3322a" stroke-width="22" stroke-linecap="round"/><rect x="88" y="190" width="62" height="118" rx="29" fill="#8b2a22"/><rect x="450" y="190" width="62" height="118" rx="29" fill="#8b2a22"/></g>
<g filter="url(#l)"><path d="M226 486H374Q383 486 384 495L391 596H209L216 495Q217 486 226 486Z" fill="url(#lid)" stroke="#3a2010" stroke-width="6"/><path d="M194 596H406Q408 613 390 613H210Q192 613 194 596Z" fill="#e6dbbb" stroke="#3a2010" stroke-width="6"/></g>
<g fill="#a3322a" opacity=".92" filter="url(#l)">${[0, 1, 2, 3, 4].map((k) => { const a = ((k * 72 - 90) * Math.PI) / 180; return `<circle cx="${(300 + Math.cos(a) * 14).toFixed(1)}" cy="${(542 + Math.sin(a) * 14).toFixed(1)}" r="10"/>` }).join('')}</g><circle cx="300" cy="542" r="5" fill="#f0d9a0"/>
<g filter="url(#b)" fill="#5a361d"><circle cx="206" cy="566" r="22"/><circle cx="394" cy="566" r="22"/></g>
</svg>`)

// Lacquer roller with gold clouds
const cloud = (x, y, w) => `<path d="M${x} ${y}h${w}M${x + 16} ${y + 9}h${w * 0.7}M${x - 8} ${y + 18}h${w * 0.55}" />`
const plum = (x, y, r) => [0, 1, 2, 3, 4].map((k) => { const a = (k * 72 - 90) * Math.PI / 180; return `<circle cx="${x + Math.cos(a) * r}" cy="${y + Math.sin(a) * r}" r="${r * 0.62}"/>` }).join('') + `<circle cx="${x}" cy="${y}" r="${r * 0.25}"/>`
// Flying crane, about 110 wide, facing left
const crane = (x, y, s, r) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})" stroke="#c9a04e" stroke-width="1" stroke-linejoin="round" stroke-linecap="round">
<path d="M82 45L112 53M82 47L110 57" stroke="#d9b45e" stroke-width="1.6"/>
<path d="M44 41Q30 24 34 -6Q39 0 41 4Q43 0 46 -2Q47 6 49 10Q52 7 55 7Q58 24 62 40Z" fill="#e9dcc0"/><path d="M34 -6Q39 0 41 4Q43 0 46 -2Q47 6 49 10Q52 7 55 7L56 14Q44 10 33 6Z" fill="#33211a"/>
<path d="M38 45Q48 35 64 38Q78 40 92 44Q78 54 60 54Q44 54 38 45Z" fill="#fbf4e2"/>
<path d="M42 45Q28 50 20 41Q14 34 7 36" fill="none" stroke="#fbf4e2" stroke-width="5"/><path d="M36 47Q27 48 21 41" fill="none" stroke="#33211a" stroke-width="3"/>
<circle cx="7" cy="36" r="3.6" fill="#fbf4e2" stroke="none"/><path d="M4.5 33.5Q7 31 10 33.5" fill="none" stroke="#a3322a" stroke-width="2.6"/><path d="M4 36.5L-7 39" stroke="#d9b45e" stroke-width="2"/>
<path d="M50 44Q58 16 92 -4Q90 3 87 7Q93 6 99 7Q95 14 90 17Q96 18 101 21Q94 27 88 28Q92 30 95 33Q82 42 66 46Q56 49 50 44Z" fill="#fbf4e2"/><path d="M92 -4Q90 3 87 7Q93 6 99 7Q95 14 90 17Q96 18 101 21Q94 27 88 28Q92 30 95 33L86 38Q84 18 78 6Z" fill="#33211a"/>
<path d="M57 41Q64 26 78 13M64 42Q72 30 82 22M71 42Q78 36 85 31" fill="none" stroke-width=".9"/></g>`
out('roller', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 900" preserveAspectRatio="none"><defs>
<linearGradient id="g"><stop stop-color="#1e1109"/><stop offset=".18" stop-color="#52301a"/><stop offset=".36" stop-color="#96693f"/><stop offset=".5" stop-color="#6b4226"/><stop offset=".82" stop-color="#3c2210"/><stop offset="1" stop-color="#150b05"/></linearGradient>
<linearGradient id="k"><stop stop-color="#0d0907"/><stop offset=".35" stop-color="#5a4337"/><stop offset="1" stop-color="#0d0907"/></linearGradient></defs>
<rect y="14" width="120" height="872" fill="url(#g)"/><rect x="3" width="114" height="30" rx="8" fill="url(#k)"/><rect x="3" y="870" width="114" height="30" rx="8" fill="url(#k)"/>
<g fill="none" stroke="#d9b45e" stroke-width="2.2" stroke-linecap="round" opacity=".85">${cloud(28, 110, 70)}${cloud(14, 330, 60)}${cloud(36, 560, 66)}${cloud(20, 770, 74)}</g>
<g fill="none" stroke="#e3c477" stroke-width="1.8" opacity=".9">${plum(62, 175, 13)}${plum(78, 475, 15)}${plum(40, 850 - 40, 11)}</g>${crane(12, 228, 0.92, -6)}${crane(34, 640, 0.76, 8)}</svg>`)

// Long brush stroke behind the results
const edge = (sign) => Array.from({ length: 81 }, (_, i) => {
  const t = i / 80
  const w = 8 + 46 * Math.sin(Math.PI * Math.min(1, t * 1.15 + 0.05)) ** 0.7 * (0.75 + rnd() * 0.25)
  return `${(40 + t * (WAVE.width - 80)).toFixed(1)} ${(waveY(t) + sign * w).toFixed(1)}`
})
const splats = Array.from({ length: 46 }, () => {
  const t = rnd()
  return `<circle cx="${(40 + t * (WAVE.width - 80)).toFixed(0)}" cy="${(waveY(t) + (rnd() - 0.5) * 230).toFixed(0)}" r="${(2 + rnd() ** 3 * 12).toFixed(1)}"/>`
}).join('')
out('wave', `<svg xmlns="http://www.w3.org/2000/svg" width="${WAVE.width}" height="${WAVE.height}" viewBox="0 0 ${WAVE.width} ${WAVE.height}"><defs>${brush('b', { rough: 22, freq: 0.025, dry: 0.15, sx: 0.004, sy: 0.09, s: 31 })}${wash('w', 3, 10)}</defs><g fill="#4a2f1b"><path d="M${edge(-1).join('L')}L${edge(1).reverse().join('L')}Z" opacity=".25" filter="url(#w)"/><path d="M${edge(-1).join('L')}L${edge(1).reverse().join('L')}Z" opacity=".86" filter="url(#b)"/><g opacity=".7">${splats}</g></g></svg>`)

// Bamboo brush, tip at the bottom centre
out('brush', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 420"><defs><linearGradient id="g"><stop stop-color="#5a4a2c"/><stop offset=".4" stop-color="#d8be84"/><stop offset="1" stop-color="#6b5834"/></linearGradient>${brush('b', { rough: 6, dry: -0.1, sx: 0.12, sy: 0.02, s: 5 })}</defs><path d="M60 6q-12 10 0 20q12-10 0-20" fill="none" stroke="#6b4226" stroke-width="4"/><rect x="49" y="24" width="22" height="236" rx="6" fill="url(#g)"/><g stroke="#4a3b20" stroke-width="3" opacity=".7"><path d="M48 90h24M48 165h24"/></g><rect x="45" y="250" width="30" height="34" rx="4" fill="#6b4226"/><path d="M45 282Q30 340 60 416Q90 340 75 282Z" fill="#52301a" filter="url(#b)"/></svg>`)

// Case study paintings
const scene = (name, s, body) => out(name, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400"><defs>${brush('b', { rough: 8, dry: 0.05, sx: 0.03, sy: 0.07, s })}${brush('r', { rough: 12, dry: 0.12, sx: 0.012, sy: 0.09, s: s + 3 })}${wash('w', s, 12)}</defs><rect width="640" height="400" fill="#ece4cb"/><path d="M0 300Q120 210 240 280T460 250T640 290V400H0Z" fill="#5e4028" opacity=".2" filter="url(#w)"/>${body}</svg>`)
const wavesAt = (x, y, dir, n) => Array.from({ length: n }, (_, i) => { const r = 40 + i * 34; return `<path d="M${x + dir * r * 0.7} ${y - r * 0.7}A${r} ${r} 0 0 ${dir > 0 ? 1 : 0} ${x + dir * r * 0.7} ${y + r * 0.7}" stroke-width="${9 - i * 1.6}"/>` }).join('')
scene('mic', 41, `<circle cx="320" cy="180" r="128" fill="#c9a478" opacity=".9" filter="url(#r)"/><g filter="url(#b)"><rect x="276" y="64" width="88" height="164" rx="44" fill="#3f2816"/><g stroke="#ece4cb" stroke-width="5" stroke-linecap="round"><path d="M296 112h48M296 138h48M296 164h48"/></g><path d="M248 172Q248 262 320 262T392 172M320 262V330M268 334H372" fill="none" stroke="#3f2816" stroke-width="15" stroke-linecap="round"/></g><g fill="none" stroke="#3f2816" stroke-linecap="round" filter="url(#b)">${wavesAt(410, 160, 1, 4)}${wavesAt(230, 160, -1, 4)}</g>`)
scene('phone', 52, `<circle cx="450" cy="130" r="84" fill="#c9a478" opacity=".9" filter="url(#r)"/><g filter="url(#b)" fill="none" stroke="#3f2816" stroke-linecap="round"><path d="M190 128Q196 262 330 296" stroke-width="42"/><path d="M168 116L226 104" stroke-width="54"/><path d="M340 318L352 262" stroke-width="54"/>${wavesAt(262, 176, 1, 5)}</g>`)
scene('verdict', 63, `<g filter="url(#b)"><path d="M196 62H430V330H196Z" fill="#fbf6e4" stroke="#3f2816" stroke-width="8"/><path d="M178 58H448M178 334H448" stroke="#3f2816" stroke-width="18" stroke-linecap="round"/><g stroke="#3f2816" stroke-linecap="round" fill="none"><path d="M286 118H396M286 172H380M286 226H392" stroke-width="9"/><path d="M226 116l12 14l24-30M226 170l12 14l24-30M226 224l12 14l24-30" stroke="#4a2f1b" stroke-width="9"/></g></g><g filter="url(#r)"><rect x="372" y="242" width="92" height="92" rx="12" fill="#4a2f1b"/></g><path d="M394 290l18 20l32-42" fill="none" stroke="#fbf6e4" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`)

// Bamboo grove
const stalk = (x, w, lean, o) => {
  const parts = []
  for (let i = 0; i < 7; i++) parts.push(`<path d="M${x + lean * i} ${885 - i * 128}L${x + lean * (i + 1)} ${769 - i * 128}" stroke-width="${w}"/>`)
  return `<g opacity="${o}">${parts.join('')}</g>`
}
const leaf = () => {
  const x = 60 + rnd() * 330, y = 40 + rnd() * 560, a = 20 + rnd() * 140, l = 50 + rnd() * 60
  return `<path transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${a.toFixed(0)})" d="M0 0Q${l / 2} -11 ${l} 0Q${l / 2} 9 0 0Z" opacity="${(0.35 + rnd() * 0.5).toFixed(2)}"/>`
}
out('bamboo', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 900"><defs>${brush('b', { rough: 7, dry: 0.15, sx: 0.09, sy: 0.012, s: 17 })}</defs><g fill="none" stroke="#5e4028" filter="url(#b)">${stalk(110, 15, 9, 0.35)}${stalk(210, 27, 3, 0.75)}${stalk(300, 20, -5, 0.5)}</g><g fill="#5e4028" filter="url(#b)">${Array.from({ length: 58 }, leaf).join('')}</g></svg>`)

await Promise.all(jobs)
