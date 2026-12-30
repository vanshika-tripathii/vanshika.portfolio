// "wide:" styles apply to the sideways scroll, everything else is the phone page.
export function Panel({ id, title, className = '', children, vertical = false }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`relative px-6 py-14 wide:h-full wide:shrink-0 wide:px-[5em] wide:py-0 wide:text-[clamp(11px,1.85vh,19px)] ${vertical ? 'wide:flex wide:items-center' : 'wide:pt-[5.4em]'} ${className}`}
    >
      <h2
        id={`${id}-title`}
        className={`font-brush text-6xl leading-[0.85] uppercase wide:whitespace-nowrap ${
          vertical ? 'wide:rotate-180 wide:text-[7.4em] wide:[writing-mode:vertical-rl]' : 'wide:text-[5em]'
        }`}
      >
        {title}
      </h2>
      {children}
    </section>
  )
}

const Rod = () => <div className="relative z-10 -mx-3 h-3.5 rounded-full bg-linear-to-b from-[#9a6d45] via-[#6b4226] to-[#2e1a0c] shadow-md" />

// A hanging scroll used as a card
export function Hanging({ children, className = '', as: Tag = 'div' }) {
  return (
    <Tag className={`mx-3 flex flex-col ${className}`}>
      <Rod />
      <div className="mx-1 flex-1 border-x-[7px] border-[#e6d3a6] bg-[#fdfaee] px-6 py-6 shadow-[0_8px_24px_rgb(44_43_39/0.16)] wide:px-[1.5em] wide:py-[1.4em]">{children}</div>
      <Rod />
    </Tag>
  )
}

export const Points = ({ items }) => (
  <ul className="mt-4 space-y-2 leading-relaxed text-soft wide:mt-[0.9em] wide:space-y-[0.5em] wide:leading-[1.5]">
    {items.map((p) => (
      <li key={p} className="relative pl-5 before:absolute before:top-[0.6em] before:left-0 before:size-2 before:rounded-[2px] before:bg-seal">
        {p}
      </li>
    ))}
  </ul>
)

export const Tags = ({ items }) => (
  <ul className="mt-4 flex flex-wrap gap-2 wide:gap-[0.45em]" aria-label="Built with">
    {items.map((t) => (
      <li key={t} className="rounded-full border border-seal/35 px-3 py-0.5 text-[0.82em] text-seal">
        {t}
      </li>
    ))}
  </ul>
)
