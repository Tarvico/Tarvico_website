import Masthead from '@/components/Masthead'
import Quote from '@/components/Quote'
import { Button, Chapter, Reveal } from '@/components/ui'

// Verifiable execution signals only — no invented customers, revenue, metrics, or uptime.
// Kept consistent with the homepage evidence block.
const evidence = [
  { t: 'SireIQ — publicly available', d: 'A live, usable AI assistant for chat, content creation, and workflow automation.', href: 'https://sireiq.com', cta: 'sireiq.com ↗' },
  { t: 'Vytre AWOS — public beta', d: 'The AI Workforce Operating System is in public beta.', href: 'https://www.vytre.com', cta: 'vytre.com ↗' },
  { t: 'Vytre Core — open model', d: 'A workforce-operations model published openly on Hugging Face.', href: 'https://huggingface.co/tarvico/vytre_core', cta: 'View on Hugging Face ↗' },
  { t: 'Member, NVIDIA Developer Program', d: 'Participation in NVIDIA’s developer program. Not an investment, endorsement, or partnership.', href: undefined, cta: undefined },
]

const thesis = [
  { icon: '◈', title: 'A Focused Product Portfolio', desc: 'A selective set of AI-native products across workforce infrastructure, commerce trust, productivity, and search intelligence — diversified exposure with shared engineering and operational leverage.' },
  { icon: '◎', title: 'AI Leverage Compounds', desc: 'An AI-native architecture means each new capability compounds across every product — shared intelligence infrastructure, shared data advantages, and shared operational efficiency.' },
  { icon: '⬡', title: 'Long-Term Capital Discipline', desc: 'We build toward sustainable compounding rather than growth at all costs — disciplined unit economics, lean operations, and patient reinvestment.' },
  { icon: '◻', title: 'Build Internally', desc: 'Developing products in-house keeps cost per product low, product-market alignment tight, and ownership clear — without the premium of external acquisition.' },
  { icon: '△', title: 'Founder-Led, Institutionally Disciplined', desc: 'Founder-CEO alignment on long-term value creation, with governance designed to balance vision with operational accountability and financial discipline.' },
  { icon: '○', title: 'Scalable Operating Model', desc: 'AI-native operations let a small team build and support a growing set of products without linear cost scaling.' },
]

const capital = [
  { label: 'Product Development', desc: 'Our largest commitment — engineering, AI infrastructure, and the product teams building our core products.' },
  { label: 'Market Development', desc: 'Go-to-market execution, distribution, and the infrastructure that brings products to customers.' },
  { label: 'Operational Resilience', desc: 'Disciplined runway, lean operations, and the optionality to move deliberately rather than reactively.' },
  { label: 'Research & New Products', desc: 'Measured investment in validating the next generation of products before they scale.' },
]

const governance = [
  { label: 'Founder Alignment', desc: 'Founder-CEO retains majority ownership and long-term vision alignment.' },
  { label: 'Annual Transparency', desc: 'Annual founder letters, portfolio reviews, and strategic updates for all investors.' },
  { label: 'Capital Discipline', desc: 'Sustainable burn rates, milestone-based investment, no growth-at-all-costs.' },
  { label: 'Long-Term Ownership', desc: 'Built to hold, not to sell. Our products are designed to compound over decades.' },
]

// Investors: clarity first. A still Keystone (no live rendering), then the
// reading environment carries the evidence with restrained motion.
export default function InvestorsPage() {
  return (
    <>
      <Masthead layout="split" height="mid" className="inv-hero" eyebrow="Investor relations"
        title={['Investor', 'relations']}
        lede="Company information, operating progress and investor contact for privately held Tarvico Inc."
        actions={<Button href="mailto:info@tarvico.com" variant="primary" magnetic>info@tarvico.com</Button>}
        aside={
          <figure className="inv-still">
            <picture>
              <source media="(max-width: 767px)" srcSet="/keystone/renders/keystone-fragment-800.webp" />
              <img src="/keystone/renders/keystone-fragment-1600.webp" width={1600} height={900} alt="" decoding="async" />
            </picture>
            <svg className="inv-still-edge" viewBox="0 0 100 86.6" preserveAspectRatio="none" aria-hidden="true"><path d="M50 .5 99.5 86.1H.5Z" /></svg>
          </figure>
        } />

      <section className="k-read k-band" aria-labelledby="inv-progress">
        <div className="k-wrap">
          <div className="inv-head">
            <Chapter n="01" label="Operating progress" />
            <h2 id="inv-progress" className="k-h2">Operating progress</h2>
            <p className="k-body">Current products, Vytre’s public beta and an openly published model.</p>
          </div>
          <ol className="inv-evidence">
            {evidence.map((e, i) => (
              <Reveal as="li" i={i} key={e.t}>
                <span className="k-index">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="k-h3">{e.t}</h3>
                <p>{e.d}</p>
                {e.href && <a className="k-link" href={e.href} target="_blank" rel="noopener noreferrer">{e.cta!.replace(' ↗', '')}<span className="k-arrow" aria-hidden="true">↗</span></a>}
              </Reveal>
            ))}
          </ol>
          <div className="inv-quote">
            <Quote text="We are not building for an exit. We are building an enduring technology institution — the kind of company that shapes industries and creates lasting value over decades." cite="Jeff Honforloco, Founder & CEO · 2026" />
          </div>
        </div>
      </section>

      <section className="k-read k-raised k-band" aria-labelledby="inv-strategy">
        <div className="k-wrap">
          <div className="inv-head">
            <Chapter n="02" label="Business strategy" />
            <h2 id="inv-strategy" className="k-h2" style={{ maxWidth: '16ch' }}>Why Tarvico is built for this moment.</h2>
          </div>
          <ol className="inv-thesis">
            {thesis.map((t, i) => (
              <Reveal as="li" i={i % 3} key={t.title} className="k-card">
                <svg className="inv-thesis-glyph" viewBox="0 0 24 21" aria-hidden="true"><path d="M12 1 23 20H1Z" /><text x="12" y="16.5">{i + 1}</text></svg>
                <h3 className="k-h3">{t.title}</h3>
                <p>{t.desc}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="k-read k-band" aria-labelledby="inv-capital">
        <div className="k-wrap">
          <Chapter n="03" label="Capital philosophy" />
          <div className="inv-capital">
            <div>
              <h2 id="inv-capital" className="k-h2">How we think about capital</h2>
              <p className="k-body" style={{ margin: '1.2rem 0 2rem' }}>
                The priorities that guide how we invest in the business, in order of emphasis. These reflect our operating philosophy, not a specific allocation of any committed or raised capital.
              </p>
              <ol className="inv-priorities">
                {capital.map((item, i) => (
                  <Reveal as="li" i={i} key={item.label}>
                    <span className="inv-priority-n">{String(i + 1).padStart(2, '0')}</span>
                    <div><h3>{item.label}</h3><p>{item.desc}</p></div>
                  </Reveal>
                ))}
              </ol>
            </div>
            <div className="inv-desk">
              <article className="k-card">
                <p className="k-mono">Investor deck</p>
                <h3 className="k-h3">Tarvico Inc. — Strategic Overview</h3>
                <p className="k-mono" style={{ color: 'var(--text-3)' }}>2026 Edition · Confidential</p>
                <Button href="mailto:info@tarvico.com" magnetic>Request access</Button>
              </article>
              <article className="k-card">
                <p className="k-mono">Founder letter</p>
                <h3 className="k-h3">Building for the Next Era</h3>
                <p className="k-mono" style={{ color: 'var(--text-3)' }}>Jeff Honforloco · 2026</p>
                <Button href="/vision#founder-letter" magnetic>Read letter</Button>
              </article>
              <article className="k-card inv-inquiries">
                <p className="k-mono">Investor inquiries</p>
                <a href="mailto:info@tarvico.com">info@tarvico.com</a>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="k-read k-raised k-band" aria-labelledby="inv-governance">
        <div className="k-wrap inv-capital">
          <div>
            <Chapter n="04" label="Governance & transparency" />
            <h2 id="inv-governance" className="k-h2">Our commitment</h2>
            <div className="k-body" style={{ marginTop: '1.4rem' }}>
              <p>We are committed to building trust with our investors through transparency, consistency, and long-term alignment. Our governance philosophy is inspired by the most enduring technology companies — strong founder vision combined with institutional accountability.</p>
              <p>We believe investors should understand not just our financial metrics, but our strategic thesis, our principles, and the long-term vision driving every decision. Annual founder letters, portfolio updates, and strategic communications are part of our ongoing commitment.</p>
            </div>
          </div>
          <ul className="inv-governance">
            {governance.map((item, i) => (
              <Reveal as="li" i={i} key={item.label}><h3>{item.label}</h3><p>{item.desc}</p></Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
