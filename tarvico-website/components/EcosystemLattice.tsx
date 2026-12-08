import Link from 'next/link'
import KeystoneMark from '@/components/keystone/KeystoneMark'
import { MaturityTag } from '@/components/ui'
import { PILLARS, publicBusinesses, BUSINESSES, type MaturityTier } from '@/lib/businesses'

// The ecosystem as lattice: the parent company at the apex, three strategic
// directions beneath it, and every public venture or concept placed with its
// verified maturity glyph. Plain lists underneath: the lines are decoration.

type Node = { name: string; tier: MaturityTier; label?: string; note: string; href?: string }

const escazo = BUSINESSES.find(b => b.name === 'Escazo')!
const nodes: Record<string, Node[]> = {
  ai: publicBusinesses().map(b => ({ name: b.name, tier: b.maturity, note: b.tagline, href: b.internal ?? b.url })),
  infrastructure: [
    { name: 'Lagos AI campus', tier: 'long-term', label: 'Proposed concept', note: 'Modular computing, power, cooling and connectivity. Site, permits, financing and construction unconfirmed.', href: '/vision#lagos-campus' },
  ],
  mobility: [
    { name: 'Escazo', tier: escazo.maturity, label: 'Operating travel platform', note: 'An operating travel platform that monitors trips and helps travelers respond to disruptions. Premium transportation remains a future ambition.', href: escazo.url },
    { name: 'Vytreon V7', tier: 'long-term', label: 'Design concept', note: 'An electric SUV design concept with no announced production availability.', href: '/vision#vytreon' },
  ],
}

export default function EcosystemLattice() {
  return (
    <div className="k-eco">
      <div className="k-eco-root" data-reveal="">
        <KeystoneMark variant="light" className="k-eco-mark" />
        <p className="k-h3">Tarvico Inc.</p>
        <p className="k-mono">Parent company · Delaware</p>
      </div>
      <svg className="k-eco-lines" viewBox="0 0 600 100" preserveAspectRatio="none" aria-hidden="true" data-draw="">
        {[100, 300, 500].map((x, i) => (
          <path key={x} className="k-draw" pathLength={1} d={`M300 0 L${x} 100`} style={{ ['--i' as string]: i * 4 }} />
        ))}
      </svg>
      <ol className="k-eco-pillars">
        {PILLARS.map((p, i) => (
          <li key={p.id} data-reveal="" style={{ ['--i' as string]: i }}>
            <p className="k-index">0{i + 1} · {p.stance === 'current' ? 'Building today' : 'Long-term direction'}</p>
            <h3 className="k-h3">{p.title}</h3>
            <ul className="k-eco-nodes">
              {nodes[p.id].map(n => (
                <li key={n.name}>
                  <div className="k-eco-node-head">
                    {n.href ? (n.href.startsWith('/') ? <Link href={n.href}>{n.name}</Link> : <a href={n.href}>{n.name}</a>) : <span>{n.name}</span>}
                    <MaturityTag tier={n.tier} label={n.label} />
                  </div>
                  <p>{n.note}</p>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  )
}
