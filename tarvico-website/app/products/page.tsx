import KeystoneStage from '@/components/keystone/KeystoneStage'
import Masthead from '@/components/Masthead'
import Venture from '@/components/Venture'
import ProductDemo from '@/components/ProductDemo'
import ProductScreenshot from '@/components/ProductScreenshot'
import { ArrowLink, Chapter, MaturityGlyph, MaturityTag } from '@/components/ui'
import { BUSINESSES } from '@/lib/businesses'

// Products: an index composition over a fragment of the Keystone (the camera
// held close to the gold core), then each product as its own scene.
export default function ProductsPage() {
  const maeyen = BUSINESSES.find(business => business.name === 'Maeyen')!
  const index = [
    { href: '#sireiq', name: 'SireIQ', tier: 'operational' as const },
    { href: '#vytre', name: 'Vytre AWOS', tier: 'public-beta' as const },
    { href: '#maeyen', name: 'Maeyen', tier: maeyen.maturity },
  ]
  return (
    <>
      <Masthead layout="index" height="mid" className="prod-hero" eyebrow="Products"
        visual={<KeystoneStage scene="aperture" scroll={0.85} frame={[0.3, 0, 1]} frameMobile={[0, 0, 1]} />}
        title={['Products']}
        lede="Explore the products Tarvico builds and operates."
        aside={
          <ol className="k-masthead-index" aria-label="Products on this page">
            {index.map((p, i) => (
              <li key={p.href}><a href={p.href}><span className="k-index">0{i + 1}</span>{p.name}<MaturityGlyph tier={p.tier} /></a></li>
            ))}
          </ol>
        } />

      <section className="k-stage k-band" aria-labelledby="products-live">
        <div className="k-wrap">
          <Chapter n="01" label="Operating and in public beta" />
          <h2 id="products-live" className="k-sr">Product demonstrations</h2>
          <Venture id="sireiq" index="01" kicker="Artificial intelligence" name="SireIQ" tier="operational"
            actions={<ArrowLink href="https://sireiq.com">Visit SireIQ</ArrowLink>}
            visual={
              <ProductDemo product="sireiq">
                <div className="k-frame"><ProductScreenshot name="sireiqPrompt" sizes="(max-width: 900px) 90vw, 56vw" /></div>
              </ProductDemo>
            }>
            <p>An AI platform for research, creation, understanding, planning and problem-solving.</p>
          </Venture>
          <Venture id="vytre" index="02" kicker="AI workforce systems" name="Vytre AWOS" tier="public-beta" flip
            actions={<><ArrowLink href="https://www.vytre.com">Open Vytre public beta</ArrowLink><ArrowLink href="/vytre">Vytre overview</ArrowLink></>}
            visual={
              <ProductDemo product="vytre">
                <figure className="k-figure">
                  <div className="k-frame" style={{ maxHeight: 640, overflow: 'hidden' }}><ProductScreenshot name="vytre" sizes="(max-width: 900px) 90vw, 44vw" /></div>
                  <figcaption><span>Vytre</span><span>Public product demo</span></figcaption>
                </figure>
              </ProductDemo>
            }>
            <p>An AI Workforce Operating System that coordinates AI executives, managers and workers, with people approving key decisions.</p>
          </Venture>
        </div>
      </section>

      <section id="maeyen" className="k-read k-seam k-band" aria-labelledby="developing-products">
        <div className="k-wrap products-dev">
          <div>
            <Chapter n="02" label="In development" />
            <h2 id="developing-products" className="k-h2" data-reveal="">In development</h2>
          </div>
          <article className="k-card" data-reveal="" style={{ ['--i' as string]: 1 }}>
            <MaturityTag tier={maeyen.maturity} />
            <h3 className="k-h2" style={{ margin: '1.2rem 0 .8rem' }}>{maeyen.name}</h3>
            <p className="k-lede">{maeyen.tagline}</p>
            <div className="k-actions" style={{ marginTop: '1.8rem' }}>
              <ArrowLink href="/maeyen">Explore Maeyen</ArrowLink>
              <ArrowLink href="/portfolio">View the full portfolio</ArrowLink>
            </div>
          </article>
        </div>
      </section>
    </>
  )
}
