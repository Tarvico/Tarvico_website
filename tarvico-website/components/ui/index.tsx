// Keystone UI primitives. Server components: they emit markup and data
// attributes; components/motion/MotionRuntime.tsx brings them to life.

import Link from 'next/link'
import type { CSSProperties, ElementType, ReactNode } from 'react'
import type { MaturityTier } from '@/lib/businesses'

const idx = (i: number) => ({ '--i': i } as CSSProperties)

// ─── Lines: masked line rise (the typographic signature) ─────────────────────
// On load (hero) it runs on CSS alone; with `reveal` it waits for the viewport.
export function Lines({ lines, as: Tag = 'h2', className, id, reveal, start = 0 }: {
  lines: ReactNode[]; as?: ElementType; className?: string; id?: string; reveal?: boolean; start?: number
}) {
  return (
    <Tag id={id} className={`k-lines ${className ?? ''}`} data-reveal={reveal ? 'lines' : undefined}>
      {lines.map((line, i) => (
        <span className="k-line" key={i}><span style={idx(start + i)}>{line}</span>{i < lines.length - 1 ? ' ' : null}</span>
      ))}
    </Tag>
  )
}

// ─── Illuminate: words lit by scroll (Meridian reading rhythm) ────────────────
export function Illuminate({ text, as: Tag = 'p', className }: { text: string; as?: ElementType; className?: string }) {
  const words = text.split(/\s+/)
  return (
    <Tag className={className} data-illuminate="">
      {words.map((w, i) => (
        <span className="k-w" key={i} style={{ '--wi': (i / words.length).toFixed(3) } as CSSProperties}>{w}{i < words.length - 1 ? ' ' : ''}</span>
      ))}
    </Tag>
  )
}

// ─── Reveal: block entrance ───────────────────────────────────────────────────
export function Reveal({ as: Tag = 'div', i = 0, className, children, style, id }: {
  as?: ElementType; i?: number; className?: string; children: ReactNode; style?: CSSProperties; id?: string
}) {
  return <Tag id={id} className={className} data-reveal="" style={{ ...idx(i), ...style }}>{children}</Tag>
}

// ─── Buttons and links ───────────────────────────────────────────────────────
export function Button({ children, href, variant = 'ghost', magnetic, external }: {
  children: ReactNode; href: string; variant?: 'primary' | 'ghost'; magnetic?: boolean; external?: boolean
}) {
  const props = { className: `k-btn${variant === 'primary' ? ' k-btn--primary' : ''}`, 'data-magnetic': magnetic ? '' : undefined }
  const inner = <>{children}<span className="k-tri" aria-hidden="true" /></>
  if (external || /^(https?:|mailto:|tel:)/.test(href)) return <a href={href} {...props}>{inner}</a>
  return <Link href={href} {...props}>{inner}</Link>
}

export function ArrowLink({ href, children, external }: { href: string; children: ReactNode; external?: boolean }) {
  const inner = <>{children}<span className="k-arrow" aria-hidden="true">↗</span></>
  if (external || /^(https?:|mailto:|tel:)/.test(href)) return <a className="k-link" href={href}>{inner}</a>
  return <Link className="k-link" href={href}>{inner}</Link>
}

// ─── Labels ──────────────────────────────────────────────────────────────────
export function Eyebrow({ children, as: Tag = 'p', className }: { children: ReactNode; as?: ElementType; className?: string }) {
  return <Tag className={`k-eyebrow ${className ?? ''}`}>{children}</Tag>
}

// Running head: a ruled line in the manner of an annual report. The rule draws
// first, then the number and the label set on it. When the heading below says
// the same thing, the label is left out and the number stands alone.
export function Chapter({ n, label }: { n: string; label?: string }) {
  return (
    <p className="k-chapter" data-reveal="chapter">
      <span className="k-index">{n}</span>
      {label && <span className="k-chapter-label">{label}</span>}
      <span className="k-chapter-rule" aria-hidden="true" />
    </p>
  )
}

export function SectionHead({ eyebrow, title, children, id }: { eyebrow?: string; title: ReactNode; children?: ReactNode; id?: string }) {
  return (
    <div className="k-section-head">
      <div>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h2 id={id} className="k-h2" style={{ marginTop: eyebrow ? '1.1rem' : 0 }} data-reveal="">{title}</h2>
      </div>
      {children && <div className="k-body" data-reveal="" style={idx(1)}>{children}</div>}
    </div>
  )
}

// ─── Maturity (Lattice glyph language) ───────────────────────────────────────
// solid = operational · half = public beta · outline = in development · dotted = long-term
const maturityLabels: Record<MaturityTier, string> = {
  operational: 'Operational',
  'public-beta': 'Public beta',
  'in-development': 'In development',
  'long-term': 'Long-term vision',
}
const TRI = 'M6 .7 11.3 9.8H.7Z'

export function MaturityGlyph({ tier }: { tier: MaturityTier }) {
  return (
    <svg className={`k-glyph${tier === 'long-term' ? ' k-glyph--dotted' : ''}`} viewBox="0 0 12 10.5" aria-hidden="true">
      {tier === 'operational' && <path d={TRI} data-fill="" />}
      {tier === 'public-beta' && <path d="M6 .7V9.8H.7Z" data-fill="" />}
      <path d={TRI} />
    </svg>
  )
}

export function MaturityTag({ tier, label }: { tier: MaturityTier; label?: string }) {
  return <span className="k-maturity" data-stage={tier}><MaturityGlyph tier={tier} />{label ?? maturityLabels[tier]}</span>
}

export function MaturityLegend() {
  return (
    <ul className="k-legend" aria-label="Maturity key">
      {(Object.keys(maturityLabels) as MaturityTier[]).map(t => <li key={t}><MaturityTag tier={t} /></li>)}
    </ul>
  )
}
