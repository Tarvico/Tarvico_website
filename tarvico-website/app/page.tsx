import type { Metadata, ResolvingMetadata } from 'next'
import KeystoneStage from '@/components/keystone/KeystoneStage'
import ProductScreenshot from '@/components/ProductScreenshot'
import ProductDemo from '@/components/ProductDemo'
import SireIQCapabilities from '@/components/SireIQCapabilities'
import InceptionBadge, { INCEPTION_URL } from '@/components/InceptionBadge'
import { ArrowLink, Button, Chapter, Illuminate, Lines, Reveal } from '@/components/ui'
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
      <section className="k-stage k-hero k-hero--tall home-hero" aria-labelledby="hero-title">
        <div className="k-hero-visual"><KeystoneStage scene="object" frame={[0.42, 0.0, 0.8]} frameMobile={[0, 0.27, 0.46]} scrollLinked /></div>
        <div className="k-hero-inner home-hero-inner">
          <p className="k-eyebrow k-fade-in">Tarvico Inc. · Privately held · Delaware, USA</p>
          <Lines as="h1" id="hero-title" className="k-display home-title" lines={['Build what', 'comes next.']} />
          <div className="k-hero-meta">
            <p className="k-lede k-fade-in" style={{ ['--i' as string]: 2 }}>A U.S. technology company developing intelligent, accessible technology. Our current focus is SireIQ.</p>
            <div className="k-actions k-fade-in" style={{ ['--i' as string]: 3 }}>
              <Button href="https://sireiq.com" variant="primary" magnetic>Open SireIQ</Button>
              <Button href="/about" magnetic>Meet Tarvico</Button>
            </div>
          </div>
        </div>
        <ol className="home-annotations k-fade-in" style={{ ['--i' as string]: 4 }} aria-label="Our current focus">
          <li><span className="k-index">01</span> One company</li>
          <li><span className="k-index">02</span> One flagship platform</li>
          <li><span className="k-index">03</span> Focused execution</li>
        </ol>
        <span className="home-scrollcue k-mono" aria-hidden="true">Scroll</span>
      </section>
      <section className="k-stage home-thesis" aria-labelledby="thesis-title">
        <div className="k-wrap">
          <Chapter n="01" label="The company" />
          <h2 id="thesis-title" className="k-sr">Our current focus</h2>
          <Illuminate className="home-thesis-text" text={IDENTITY.positioning} />
          <dl className="k-dl home-facts">
            <Reveal i={0}><dt>Incorporated</dt><dd>Delaware, United States</dd></Reveal>
            <Reveal i={1}><dt>Ownership</dt><dd>Privately held</dd></Reveal>
            <Reveal i={2}><dt>Flagship platform</dt><dd>SireIQ</dd></Reveal>
            <Reveal i={3}><dt>Built around</dt><dd>People and their work</dd></Reveal>
          </dl>
        </div>
      </section>
      <section id="products" className="k-read k-band focus-product" aria-labelledby="products-title">
        <div className="k-wrap">
          <div className="focus-section-head">
            <div><Chapter n="02" label="Our flagship" /><h2 id="products-title" className="k-h1" data-reveal="">SireIQ.<br /><em className="k-serif">Intelligence for real life.</em></h2></div>
            <div className="k-body" data-reveal=""><p>From a question to a clearer plan. From an early idea to something you can work with. SireIQ brings intelligent assistance into research, creation, understanding and everyday problem-solving.</p><ArrowLink href="/products">Explore SireIQ</ArrowLink></div>
          </div>
          <div className="focus-product-screen" data-reveal="">
            <ProductDemo product="sireiq"><figure className="k-figure"><ProductScreenshot name="sireiq" sizes="(max-width: 900px) 90vw, 84vw" /><figcaption><span>SireIQ</span><span>Authentic public interface</span></figcaption></figure></ProductDemo>
          </div>
          <div className="focus-product-foot"><p className="k-body">Publicly accessible at sireiq.com. Prepared examples on this website are demonstrations; they do not run live AI.</p><Button href="https://sireiq.com" variant="primary" magnetic>Try SireIQ</Button></div>
        </div>
      </section>
      <SireIQCapabilities />
      <section className="k-stage k-band" aria-labelledby="focus-approach">
        <div className="k-wrap focus-section-head">
          <div><Chapter n="04" label="How we build" /><h2 id="focus-approach" className="k-h2" data-reveal="">Useful technology.<br />Careful engineering.</h2></div>
          <div className="k-body" data-reveal=""><p>Our current resources are concentrated on SireIQ: product quality, accessible experiences, reliable operation and learning from actual use.</p><p>We distinguish what is available from what is being developed, and keep people in control of consequential actions.</p><div className="k-actions"><ArrowLink href="/engineering">Engineering approach</ArrowLink><ArrowLink href="/research">Research direction</ArrowLink></div></div>
        </div>
      </section>
      <section id="ecosystem" className="k-read k-band home-inception" aria-labelledby="inception-title">
        <div className="k-wrap home-inception-grid">
          <div className="home-inception-copy">
            <Chapter n="05" label="Programs" />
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
