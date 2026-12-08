import LatticeField from '@/components/keystone/LatticeField'
import Masthead from '@/components/Masthead'
import EcosystemLattice from '@/components/EcosystemLattice'
import ProductScreenshot, { type ProductScreenshotName } from '@/components/ProductScreenshot'
import { ArrowLink, Chapter, MaturityLegend, MaturityTag, SectionHead } from '@/components/ui'
import type { MaturityTier } from '@/lib/businesses'

type Product = {
  name: string
  url: string
  domain: string
  internal?: string
  maturity: MaturityTier
  desc: string
  market: string
}

// Featured businesses (approved shortlist) beyond the flagship.
const featured: Product[] = [
  {
    name: 'SireIQ',
    url: 'https://sireiq.com',
    domain: 'sireiq.com',
    maturity: 'operational',
    desc: 'An AI assistant for research, creation, planning and problem-solving.',
    market: 'SMB · Consumer · Teams',
  },
  {
    name: 'Maeyen',
    url: 'https://www.maeyen.com',
    domain: 'maeyen.com',
    internal: '/maeyen',
    maturity: 'in-development',
    desc: 'A commerce trust network for Africa, starting from Nigeria. By verifying participants and protecting transactions, Maeyen aims to let buyers and sellers transact online with confidence — trust as the infrastructure beneath commerce.',
    market: 'Africa · Commerce · Consumer',
  },
]

// Additional public products.
const additional: Product[] = [
  {
    name: 'SEOAgentPro',
    url: 'https://www.seoagentpro.com',
    domain: 'seoagentpro.com',
    maturity: 'in-development',
    desc: 'An autonomous SEO intelligence platform — real-time analysis, content strategy, competitive monitoring, and optimization.',
    market: 'Agencies · E-Commerce · B2B',
  },
  {
    name: 'Racym',
    url: 'https://www.racym.com',
    domain: 'racym.com',
    maturity: 'in-development',
    desc: 'A verified creative talent network that matches brands and agencies to pre-vetted talent based on proven, delivered work rather than follower count.',
    market: 'Brands · Agencies · Creators',
  },
]

const vytre: Product = {
  name: 'Vytre AWOS',
  url: 'https://www.vytre.com',
  domain: 'vytre.com',
  internal: '/vytre',
  maturity: 'public-beta',
  desc: 'An AI Workforce Operating System for coordinating executives, managers and worker agents with human approvals.',
  market: 'Enterprise / SMB',
}

const escazo: Product = { name: 'Escazo', maturity: 'operational', url: 'https://escazo.com', domain: 'escazo.com', market: 'Travelers', desc: 'An operating travel platform that monitors trips and helps travelers respond to disruptions. Premium transportation remains a future ambition.' }

// A ledger row: the name set large on the lattice, its glyph, the verified
// description, and (for products with public interfaces) a study that opens
// through the aperture.
function ProductRow({ product, study, n, label }: { product: Product; study?: ProductScreenshotName; n: string; label?: string }) {
  return (
    <article className={`pf-row${study ? ' pf-row--study' : ''}`} data-reveal="" data-glow="">
      <p className="k-index pf-n">{n}</p>
      <div className="pf-name">
        <h3>{product.name}</h3>
        <MaturityTag tier={product.maturity} label={label} />
      </div>
      <div className="pf-copy">
        <p>{product.desc}</p>
        <p className="k-mono pf-market">Audience · {product.market}</p>
        {product === vytre && (
          <details className="k-details">
            <summary>Platform capabilities and model</summary>
            <p>Software as a service. Agent orchestration, workflow intelligence, enterprise integration, observability and governance controls.</p>
          </details>
        )}
        <div className="k-actions" style={{ marginTop: '1.2rem' }}>
          {product.internal && <ArrowLink href={product.internal}>{product.name} overview</ArrowLink>}
          <a className="k-link" href={product.url} target="_blank" rel="noopener noreferrer">{product.domain}<span className="k-arrow" aria-hidden="true">↗</span></a>
        </div>
      </div>
      {study && (
        <figure className="pf-study" data-iris="">
          <div className="k-frame"><ProductScreenshot name={study} sizes="(max-width: 900px) 90vw, 30vw" /></div>
          <figcaption className="k-mono">{study === 'vytre' ? 'Vytre product demo' : 'SireIQ public interface'}</figcaption>
        </figure>
      )}
    </article>
  )
}

export default function BusinessesPage() {
  return (
    <>
      <Masthead layout="left" height="mid" className="pf-hero" eyebrow="Portfolio"
        visual={<LatticeField mode="field" cell={68} />}
        title={['Portfolio']}
        lede="The products Tarvico builds and operates, grouped by stage. Product brands sit within Tarvico Inc. unless otherwise disclosed."
        aside={<MaturityLegend />} />

      <section className="k-stage k-band pf-ledger" aria-labelledby="current-products">
        <div className="k-wrap">
          <Chapter n="01" label="Stage · Operating and public beta" />
          <h2 id="current-products" className="k-h2 pf-group" data-reveal="">Products today</h2>
          <ProductRow n="01" product={featured[0]} study="sireiq" />
          <ProductRow n="02" product={vytre} study="vytre" />
          <ProductRow n="03" product={escazo} label="Operating travel platform" />
          <Chapter n="02" label="Stage · In development" />
          <h2 className="k-h2 pf-group" data-reveal="">In development</h2>
          <ProductRow n="04" product={featured[1]} />
          {additional.map((product, i) => <ProductRow key={product.name} n={`0${5 + i}`} product={product} />)}
        </div>
      </section>

      <section className="k-stage k-band pf-eco" aria-labelledby="pf-eco">
        <div className="k-wrap">
          <Chapter n="03" label="The ecosystem" />
          <SectionHead id="pf-eco" title="Three directions, one parent company.">
            <p>Artificial intelligence and software are where Tarvico builds today. Infrastructure and mobility are long-term directions, shown here with their concepts and current status.</p>
          </SectionHead>
          <EcosystemLattice />
        </div>
      </section>

      <section className="k-read k-seam k-band" aria-labelledby="pf-long">
        <div className="k-wrap pf-long">
          <h2 id="pf-long" className="k-h2" data-reveal="">Long-term direction</h2>
          <div data-reveal="" style={{ ['--i' as string]: 1 }}>
            <p className="k-lede">AI infrastructure, energy and intelligent mobility are future interests alongside Tarvico’s current software products.</p>
            <div style={{ marginTop: '1.6rem' }}><ArrowLink href="/vision">Our vision</ArrowLink></div>
          </div>
        </div>
      </section>
    </>
  )
}
