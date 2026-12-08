import type { Metadata, ResolvingMetadata } from 'next'
import Image from 'next/image'
import KeystoneStage from '@/components/keystone/KeystoneStage'
import ProductScreenshot from '@/components/ProductScreenshot'
import ProductDemo from '@/components/ProductDemo'
import Venture from '@/components/Venture'
import EcosystemLattice from '@/components/EcosystemLattice'
import InceptionBadge, { INCEPTION_URL } from '@/components/InceptionBadge'
import { ArrowLink, Button, Chapter, Illuminate, Lines, MaturityLegend, MaturityTag, Reveal, SectionHead } from '@/components/ui'
import { IDENTITY } from '@/lib/businesses'

export async function generateMetadata(
  _props: unknown,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const title = 'Tarvico Inc. — Private Technology Holding Company'
  const { openGraph, twitter } = await parent

  return {
    title: { absolute: title },
    openGraph: { ...openGraph, url: openGraph?.url ?? undefined, title },
    twitter: {
      ...twitter,
      site: twitter?.site ?? undefined,
      siteId: twitter?.siteId ?? undefined,
      creator: twitter?.creator ?? undefined,
      creatorId: twitter?.creatorId ?? undefined,
      description: twitter?.description ?? undefined,
      title,
    },
  }
}

export default function HomePage() {
  return (
    <>
      <section className="k-stage k-hero k-hero--tall home-hero" aria-labelledby="hero-title" data-exit="">
        <div className="k-hero-visual">
          <KeystoneStage scene="object" frame={[0.42, 0.0, 0.8]} frameMobile={[0, 0.27, 0.46]} scrollLinked />
        </div>
        <div className="k-hero-inner home-hero-inner">
          <p className="k-eyebrow k-fade-in">Tarvico Inc. · Privately held · Delaware, USA</p>
          <Lines as="h1" id="hero-title" className="k-display home-title" lines={['Build what', 'comes next.']} />
          <div className="k-hero-meta">
            <p className="k-lede k-fade-in" style={{ ['--i' as string]: 2 }}>
              Tarvico Inc. is a U.S.-incorporated technology company that builds and operates AI and digital products.
            </p>
            <dl className="home-register k-fade-in" style={{ ['--i' as string]: 3 }} aria-label="Products and their current stage">
              <div><dt>SireIQ</dt><dd><MaturityTag tier="operational" label="Operating" /></dd></div>
              <div><dt>Escazo</dt><dd><MaturityTag tier="operational" label="Operating" /></dd></div>
              <div><dt>Vytre AWOS</dt><dd><MaturityTag tier="public-beta" label="Public beta" /></dd></div>
            </dl>
            <div className="k-actions k-fade-in" style={{ ['--i' as string]: 4 }}>
              <Button href="#products" variant="primary" magnetic>View products</Button>
              <ArrowLink href="/vision">Read the long-term plan</ArrowLink>
            </div>
          </div>
        </div>
        <ol className="home-annotations k-fade-in" style={{ ['--i' as string]: 5 }} aria-label="Strategic directions">
          <li><span className="k-index">01</span> Artificial intelligence</li>
          <li><span className="k-index">02</span> Infrastructure &amp; energy</li>
          <li><span className="k-index">03</span> Intelligent mobility</li>
        </ol>
        <span className="home-scrollcue k-mono" aria-hidden="true">Scroll</span>
      </section>

      <section className="k-stage home-thesis" aria-labelledby="thesis-title">
        <div className="k-wrap">
          <Chapter n="01" label="The company" />
          <h2 id="thesis-title" className="k-sr">The company</h2>
          <Illuminate className="home-thesis-text" text={IDENTITY.positioning} />
          <dl className="k-dl home-facts">
            <Reveal i={0}><dt>Incorporated</dt><dd>Delaware, United States</dd></Reveal>
            <Reveal i={1}><dt>Ownership</dt><dd>Privately held</dd></Reveal>
            <Reveal i={2}><dt>Operating from</dt><dd>The United States</dd></Reveal>
            <Reveal i={3}><dt>Building for</dt><dd>Global markets</dd></Reveal>
          </dl>
        </div>
      </section>

      <section id="products" className="k-stage k-band home-ventures" aria-labelledby="products-title">
        <div className="k-wrap">
          <Chapter n="02" label="Flagship ventures" />
          <Lines as="h2" id="products-title" className="k-h1 home-section-title" lines={['Publicly', 'available today']} reveal />
          <Venture id="sireiq" index="2.1" kicker="Artificial intelligence" name="SireIQ" tier="operational"
            actions={<ArrowLink href="https://sireiq.com">Visit SireIQ</ArrowLink>}
            visual={
              <ProductDemo product="sireiq">
                <div className="k-frame home-shot"><ProductScreenshot name="sireiq" sizes="(max-width: 900px) 90vw, 56vw" /></div>
              </ProductDemo>
            }>
            <p>An AI platform for research, creation, understanding, planning and problem-solving.</p>
          </Venture>
          <Venture id="vytre" index="2.2" kicker="AI workforce systems" name="Vytre AWOS" tier="public-beta" flip
            actions={<><ArrowLink href="https://www.vytre.com">Open Vytre public beta</ArrowLink><ArrowLink href="/vytre">Vytre overview</ArrowLink></>}
            visual={
              <ProductDemo product="vytre">
                <figure className="k-figure">
                  <div className="k-frame home-shot home-shot--tall"><ProductScreenshot name="vytre" sizes="(max-width: 900px) 90vw, 44vw" /></div>
                  <figcaption><span>Vytre</span><span>Public product demo</span></figcaption>
                </figure>
              </ProductDemo>
            }>
            <p>An AI Workforce Operating System that coordinates AI executives, managers and workers, with people approving key decisions.</p>
          </Venture>
        </div>
      </section>

      <section id="portfolio" className="k-stage k-band home-eco" aria-labelledby="eco-title">
        <div className="home-eco-bg" aria-hidden="true" />
        <div className="k-wrap">
          <Chapter n="03" label="Company structure" />
          <SectionHead id="eco-title" title="One parent company. Every venture at its true stage.">
            <p>Our product brands operate within Tarvico Inc. unless otherwise disclosed. Each venture is presented at its current stage of development, from operating products and public beta to emerging technologies and long-term concepts.</p>
            <div style={{ marginTop: '1.6rem' }}><MaturityLegend /></div>
          </SectionHead>
          <EcosystemLattice />
          <div className="k-actions" style={{ marginTop: '3rem' }}><Button href="/portfolio" magnetic>View the portfolio</Button></div>
        </div>
      </section>

      <section id="vision" className="k-stage home-vision" aria-labelledby="vision-title">
        <div className="k-wrap home-vision-head">
          <Chapter n="04" label="Long-term vision" />
          <Lines as="h2" id="vision-title" className="k-h1" lines={['Our long-term', <em key="v" className="k-serif">vision</em>]} reveal />
          <p className="k-lede" data-reveal="">Long-term interests: AI infrastructure, energy and intelligent mobility.</p>
        </div>
        <article className="home-campus" aria-labelledby="campus-title">
          <div className="home-campus-media" data-dolly="">
            <picture>
              <source media="(max-width: 600px)" srcSet="/images/lagos-campus-640.webp" />
              <Image width={1280} height={720} src="/images/lagos-campus.webp" alt="Concept rendering of a modular data center campus with solar fields and a reservoir near Lagos" />
            </picture>
          </div>
          <div className="home-campus-story k-wrap">
            <Reveal className="home-story-card">
              <MaturityTag tier="long-term" label="Proposed concept" />
              <h3 id="campus-title" className="k-h2">Lagos AI campus</h3>
              <p>A long-term proposal for modular computing, power, cooling and connectivity in Lagos, Nigeria. Site acquisition, permits, financing and construction remain unconfirmed.</p>
              <ArrowLink href="/vision#lagos-campus">Explore the proposal</ArrowLink>
            </Reveal>
          </div>
        </article>
        <article className="k-wrap home-v7" aria-labelledby="v7-title">
          <Reveal className="home-v7-story">
            <MaturityTag tier="long-term" label="Future vehicle concept" />
            <h3 id="v7-title" className="k-h2">Vytreon V7</h3>
            <p>An electric SUV design for a proposed mobility initiative. It is a design concept with no announced production availability.</p>
            <ArrowLink href="/vision#vytreon">Explore the concept</ArrowLink>
          </Reveal>
          <div className="home-v7-media" data-iris="">
            <Image width={990} height={381} src="/images/vytreon-v7-reference.webp" alt="Vytreon V7 electric SUV concept rendering, viewed from the front three-quarter angle" />
          </div>
        </article>
      </section>

      <section id="company" className="k-read k-seam k-band home-company" aria-labelledby="company-title">
        <div className="k-wrap home-company-grid">
          <div>
            <Chapter n="05" label="Corporate" />
            <h2 id="company-title" className="k-h2" data-reveal="">About Tarvico</h2>
          </div>
          <div data-reveal="" style={{ ['--i' as string]: 1 }}>
            <p className="k-lede" style={{ maxWidth: '40ch' }}>Tarvico Inc. is privately held and incorporated in Delaware. Its product brands sit within the parent company unless otherwise disclosed.</p>
            <div className="k-actions" style={{ marginTop: '2rem' }}>
              <ArrowLink href="/about">Company</ArrowLink>
              <ArrowLink href="/investors">Investor information</ArrowLink>
              <ArrowLink href="/founder">Founder</ArrowLink>
            </div>
          </div>
        </div>
      </section>

      <section id="ecosystem" className="k-read k-band home-inception" aria-labelledby="inception-title">
        <div className="k-wrap home-inception-grid">
          <div className="home-inception-copy">
            <Chapter n="06" label="Programs" />
            <h2 id="inception-title" className="k-h2" data-reveal="">Part of the NVIDIA Inception program.</h2>
            <p className="k-lede" data-reveal="" style={{ ['--i' as string]: 1 }}>Tarvico Inc. is a member of NVIDIA Inception, a global program supporting technology startups through technical resources, industry expertise, and ecosystem opportunities.</p>
            <div data-reveal="" style={{ ['--i' as string]: 2 }}>
              <ArrowLink href={INCEPTION_URL}>About NVIDIA Inception</ArrowLink>
            </div>
          </div>
          <figure className="home-inception-figure">
            <svg className="home-inception-art" data-draw="" viewBox="0 0 480 240" aria-hidden="true">
              <path className="k-draw" pathLength={1} d="M0 18V0h18M462 0h18v18M480 222v18h-18M18 240H0v-18" />
              <path className="k-draw" pathLength={1} d="M0 240L69 120 0 0M480 0l-69 120 69 120" style={{ ['--i' as string]: 4 }} />
            </svg>
            <InceptionBadge />
          </figure>
        </div>
      </section>
    </>
  )
}
