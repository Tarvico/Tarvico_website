import type { ReactNode } from 'react'
import type { MaturityTier } from '@/lib/businesses'
import { MaturityTag } from '@/components/ui'

// A flagship venture told as a scene: index, maturity glyph, name set large,
// one verified sentence, actions, and a visual opened through the aperture.
export default function Venture({ index, name, tier, tierLabel, kicker, children, actions, visual, flip, id }: {
  index: string; name: string; tier: MaturityTier; tierLabel?: string; kicker?: string
  children: ReactNode; actions?: ReactNode; visual: ReactNode; flip?: boolean; id?: string
}) {
  return (
    <article className={`k-venture${flip ? ' k-venture--flip' : ''}`} id={id} aria-labelledby={id ? `${id}-name` : undefined}>
      <div className="k-venture-copy">
        <p className="k-venture-index" data-reveal=""><span className="k-index">{index}</span>{kicker && <span className="k-mono">{kicker}</span>}</p>
        <h3 id={id ? `${id}-name` : undefined} className="k-venture-name" data-reveal="" style={{ ['--i' as string]: 1 }}>{name}</h3>
        <div data-reveal="" style={{ ['--i' as string]: 2 }}><MaturityTag tier={tier} label={tierLabel} /></div>
        <div className="k-venture-text" data-reveal="" style={{ ['--i' as string]: 3 }}>{children}</div>
        {actions && <div className="k-actions" data-reveal="" style={{ ['--i' as string]: 4 }}>{actions}</div>}
      </div>
      <div className="k-venture-visual" data-iris="">{visual}</div>
    </article>
  )
}
