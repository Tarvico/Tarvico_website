// A roadmap drawn as a horizon: the current phase is lit, later phases are
// outlines on the line ahead. Phases are statements of intent, not dates.
export default function Roadmap({ items, label = 'Roadmap' }: { items: { phase: string; title: string; desc: string }[]; label?: string }) {
  return (
    <ol className="k-roadmap" aria-label={label} data-draw="">
      <svg className="k-roadmap-line" viewBox="0 0 100 2" preserveAspectRatio="none" aria-hidden="true">
        <path className="k-draw" pathLength={1} d="M0 1H100" />
      </svg>
      {items.map((r, i) => (
        <li key={r.phase} data-reveal="" style={{ ['--i' as string]: i + 1 }} data-current={i === 0 ? '' : undefined}>
          <span className="k-roadmap-node" aria-hidden="true" />
          <p className="k-mono">{r.phase}</p>
          <h3 className="k-h3">{r.title}</h3>
          <p>{r.desc}</p>
        </li>
      ))}
    </ol>
  )
}
