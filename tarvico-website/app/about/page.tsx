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
  { year: '2025', title: 'Early Product Work', desc: 'Initial product development begins. SireIQ is built and becomes publicly available as an AI assistant, and SEOAgentPro enters active development.', accent: false },
  { year: '2026', title: 'Tarvico Inc. Founded', desc: 'Tarvico Inc. is established as a privately held U.S. technology company, incorporated in Delaware. Its initial products are defined, and development of the flagship product begins in earnest.', accent: true },
  { year: '2026', title: 'Vytre AWOS Enters Public Beta', desc: 'The flagship AI Workforce Operating System reaches public beta. Architecture design, core agent orchestration engine, and enterprise integration framework are underway.', accent: true },
  { year: 'November 2026', title: 'Accepted into NVIDIA Inception', desc: 'Tarvico Inc. is accepted into NVIDIA Inception, a global program supporting technology startups.', accent: true },
  { year: '2026+', title: 'Launch · Growth Phase', desc: 'Vytre AWOS targets broader enterprise availability. Products across the portfolio advance from early development toward market entry and scale.', accent: false },
]

const mission = [
  'Tarvico was founded on a simple thesis: the next wave of transformative companies will be built by small, focused teams who combine creativity with technological leverage to accomplish what once required enormous organizations.',
  'We build products and platforms where intelligence is the fundamental operating layer — not a feature bolted on, but the architecture underneath. Every workflow, every product decision, every company we launch is designed around this principle.',
  'Our ambition is to become a diversified, enduring technology company that develops products, platforms, and tools that people and businesses genuinely rely on — built for the long term, designed with care, operated with discipline.',
]

const principles = [
  { t: 'Visionary but disciplined', d: 'We think decades ahead but execute with quarterly precision. Vision without discipline is speculation.' },
  { t: 'Human-centered technology', d: 'Technology should genuinely improve how people work and live — not merely impress them. Every product is evaluated on real human value.' },
  { t: 'Creativity meets systems thinking', d: 'Our founder comes from a creative background. We believe the best technology products combine aesthetic intelligence with systems rigor.' },
  { t: 'Accessible innovation', d: 'The future belongs to builders of all backgrounds. We are proof that ambition and persistence can open doors that once felt impossible.' },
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
          <Quote text="We exist to build companies and systems that give people and organizations more leverage over their work, creativity, and potential — at any scale, in any domain." />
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
              <p>This membership complements our long-term vision of building technologies across artificial intelligence, advanced computing, energy, and intelligent mobility.</p>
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
