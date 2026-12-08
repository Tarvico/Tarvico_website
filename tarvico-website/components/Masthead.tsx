import type { ReactNode } from 'react'
import { Lines } from '@/components/ui'

// Shared hero skeleton on the dark stage. Every route supplies its own visual
// and picks a composition, so no two mastheads read the same:
//   left    – title bottom-left over the visual (default)
//   center  – centred title over a horizon or field
//   split   – copy left, an object or artefact right
//   index   – title left, a numbered index right
export default function Masthead({ id = 'page-title', eyebrow, title, lede, actions, visual, aside, layout = 'left', height = 'mid', className }: {
  id?: string; eyebrow?: ReactNode; title: ReactNode[]; lede?: ReactNode; actions?: ReactNode
  visual?: ReactNode; aside?: ReactNode; layout?: 'left' | 'center' | 'split' | 'index'; height?: 'tall' | 'mid' | 'short'; className?: string
}) {
  return (
    <header className={`k-stage k-hero k-hero--${height} k-masthead k-masthead--${layout} ${className ?? ''}`} aria-labelledby={id}>
      {visual && <div className="k-hero-visual">{visual}</div>}
      <div className="k-hero-inner">
        <div className="k-masthead-copy">
          {eyebrow && <p className="k-eyebrow k-fade-in">{eyebrow}</p>}
          <Lines as="h1" id={id} className="k-h1 k-masthead-title" lines={title} />
          {lede && <div className="k-lede k-fade-in" style={{ ['--i' as string]: 2 }}>{lede}</div>}
          {actions && <div className="k-actions k-fade-in" style={{ ['--i' as string]: 3, marginTop: '.6rem' }}>{actions}</div>}
        </div>
        {aside && <div className="k-masthead-aside k-fade-in" style={{ ['--i' as string]: 3 }}>{aside}</div>}
      </div>
    </header>
  )
}
