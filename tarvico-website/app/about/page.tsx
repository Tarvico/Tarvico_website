import Link from 'next/link'
import { companyFaq } from '@/lib/company-faq'
import KeystoneStage from '@/components/keystone/KeystoneStage'
import KeystoneMark from '@/components/keystone/KeystoneMark'
import Masthead from '@/components/Masthead'
import Quote from '@/components/Quote'
import InceptionBadge from '@/components/InceptionBadge'
import { ArrowLink, Button, Chapter, MaturityTag, Reveal } from '@/components/ui'
import { publicBusinesses } from '@/lib/businesses'

const timeline = [
  { year: '2025', title: 'Early product work', desc: 'Initial product development begins. SireIQ is built and becomes publicly available as an AI assistant, and SEOAgentPro enters active development.', accent: false },
  { year: '2026', title: 'Tarvico Inc. founded', desc: 'Tarvico Inc. is established as a privately held U.S. technology company, incorporated in Delaware. Its initial products are defined, and development of the flagship product begins in earnest.', accent: true },
  { year: '2026', title: 'Vytre AWOS enters public beta', desc: 'The flagship AI Workforce Operating System reaches public beta. Architecture design, core agent orchestration engine, and enterprise integration framework are underway.', accent: true },
  { year: 'November 2026', title: 'Accepted into NVIDIA Inception', desc: 'Tarvico Inc. is accepted into NVIDIA Inception, a global program supporting technology startups.', accent: true },
  { year: '2026+', title: 'Launch and growth', desc: 'Vytre AWOS targets broader enterprise availability. Products across the portfolio advance from early development toward market entry and scale.', accent: false },
]

const mission = [
  'Tarvico’s founding thesis: small, focused teams with the right tools can now build what once took large organizations.',
  'Products are designed with AI in the architecture from the start. Workflows, product decisions and new launches all begin from that assumption.',
  'The aim is a diversified technology company whose products people and businesses rely on every day, held for the long term and run with discipline.',
]

const principles = [
  { t: 'Long plans, short cycles', d: 'Plans cover decades. Work ships in short, regular cycles.' },
  { t: 'Useful before impressive', d: 'A product earns its place by improving how someone works or lives. Each one is held to that test.' },
  { t: 'Design and systems', d: 'Our founder began as a photographer. Products are judged on how they look and feel and on how they are built.' },
  { t: 'Open to every background', d: 'Tarvico was started without a traditional technical background.' },
]

// About: the aperture. The camera holds at the mark's opening (pointer-led),
// then the company is read as mission → leadership → timeline → structure.
export default function AboutPage() {
  return (
    <>
      <Masthead layout="left" height="tall" className="about-hero" eyebrow="Company"
        visual={<KeystoneStage scene="object" scroll={0.4} frame={[0.85, -0.5, 1.5]} frameMobile={[0.2, 0.75, 1.1]} />}
        title={['About', 'Tarvico']}
        lede="Tarvico Inc. is a privately held technology company incorporated in Delaware. It builds and operates AI and digital products." />

      <section className="k-read k-seam k-band" aria-labelledby="about-mission">
        <div className="k-wrap">
          <Chapter n="01" label="Mission & philosophy" />
          <h2 id="about-mission" className="k-sr">Mission and philosophy</h2>
          <Quote text="We build products that give people and organizations more control over their work and their time." />
          <div className="about-mission">
            <div className="k-body" data-reveal="">
              {mission.map((p, i) => <p key={i}>{p}</p>)}
            </div>
            <ol className="about-principles">
              {principles.map((p, i) => (
                <Reveal as="li" i={i} key={p.t}>
                  <span className="k-index">{String(i + 1).padStart(2, '0')}</span>
                  <div><h3 className="k-h3">{p.t}</h3><p>{p.d}</p></div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="k-stage k-band about-lead" aria-labelledby="about-leadership">
        <div className="k-wrap about-lead-grid">
          <div>
            <Chapter n="02" label="Leadership" />
            <h2 id="about-leadership" className="k-sr">Leadership</h2>
            <article className="about-profile" data-reveal="">
              <div className="about-monogram" aria-hidden="true"><KeystoneMark variant="outline" /><span>JH</span></div>
              <h3 className="k-h2">Jeff Honforloco</h3>
              <p className="k-mono k-gold">Founder &amp; Chief Executive Officer</p>
              <p className="k-body">
                Founder of Tarvico Inc. Began as a professional photographer, developed a passion for software, AI, and systems thinking. Self-taught builder who believes creative thinking and technological persistence can open any door. Leads vision, strategy, and product direction across the entire portfolio.
              </p>
              <ArrowLink href="/founder">Full founder profile</ArrowLink>
            </article>
          </div>
          <Quote text="Creative thinking and technological persistence can open any door." />
        </div>
      </section>

      <section className="k-read k-band" aria-labelledby="about-timeline">
        <div className="k-wrap">
          <Chapter n="03" label="Company timeline" />
          <h2 id="about-timeline" className="k-h2" data-reveal="" style={{ marginBottom: 'clamp(2.5rem, 5vw, 4rem)' }}>Company timeline</h2>
          <ol className="about-timeline">
            {timeline.map((item, i) => (
              <Reveal as="li" i={i} key={i} className={item.accent ? 'is-accent' : undefined}>
                <span className="about-year">{item.year}</span>
                <div><h3 className="k-h3">{item.title}</h3><p>{item.desc}</p></div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="k-read k-seam k-band--tight" aria-labelledby="about-ecosystem">
        <div className="k-wrap about-ecosystem">
          <div>
            <p className="k-eyebrow" data-reveal="">Innovation ecosystem</p>
            <h2 id="about-ecosystem" className="k-h3" data-reveal="" style={{ marginTop: '1rem' }}>Member of NVIDIA Inception</h2>
            <div className="k-body" data-reveal="" style={{ ['--i' as string]: 1, marginTop: '1.2rem' }}>
              <p>Tarvico Inc. is a member of NVIDIA Inception, a global program supporting technology startups as they develop and scale innovative solutions.</p>
              <p>Tarvico’s current work is in AI products. Its long-term interests include advanced computing, energy and intelligent mobility.</p>
            </div>
          </div>
          <InceptionBadge />
        </div>
      </section>

      <section className="k-stage k-band" aria-labelledby="about-businesses">
        <div className="k-wrap">
          <Chapter n="04" label="Businesses we build & operate" />
          <h2 id="about-businesses" className="k-h2" data-reveal="">Businesses we build &amp; operate</h2>
          <p className="k-body" data-reveal="" style={{ margin: '1.4rem 0 2.5rem' }}>
            Tarvico Inc. is the U.S. parent company, incorporated in Delaware. It builds and operates the products and businesses below — these are products and initiatives Tarvico develops, not separately incorporated public companies. Each carries an honest maturity label.
          </p>
          <div className="about-tree" data-reveal="">
            <div className="about-tree-root">
              <span className="k-h3">Tarvico Inc.</span>
              <span className="k-mono">U.S. Parent Company · Delaware</span>
            </div>
            <ol>
              {publicBusinesses().map((b, i) => (
                <li key={b.name}>
                  <span className="k-index">{String(i + 1).padStart(2, '0')}</span>
                  {b.internal ? <Link href={b.internal} className="about-tree-name">{b.name}</Link> : <span className="about-tree-name">{b.name}</span>}
                  <span className="about-tree-tag">— {b.tagline}</span>
                  <MaturityTag tier={b.maturity} />
                </li>
              ))}
            </ol>
          </div>
          <div className="k-actions" style={{ marginTop: '2.5rem' }}><Button href="/portfolio" magnetic>All businesses</Button></div>
        </div>
      </section>

      <section className="k-read k-seam k-band" aria-labelledby="company-questions">
        <div className="k-wrap about-faq">
          <h2 className="k-h2" id="company-questions" data-reveal="">Common questions</h2>
          <div>
            {companyFaq.mainEntity.map(question => (
              <details className="k-details" key={question.name}>
                <summary>{question.name}</summary>
                <p>{question.acceptedAnswer.text}</p>
              </details>
            ))}
          </div>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(companyFaq) }} />
      </section>
    </>
  )
}
