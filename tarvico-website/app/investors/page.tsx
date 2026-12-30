import KeystoneStage from '@/components/keystone/KeystoneStage'
import Masthead from '@/components/Masthead'
import Quote from '@/components/Quote'
import { Button, Chapter, Reveal } from '@/components/ui'

// Verifiable execution signals only — no invented customers, revenue, metrics, or uptime.
// Kept consistent with the homepage evidence block.
const evidence = [
  { t: 'SireIQ — public product', d: 'Tarvico’s flagship AI platform. Current access and feature availability are shown in SireIQ.', href: 'https://sireiq.com', cta: 'sireiq.com ↗' },
  { t: 'Focused development', d: 'Engineering, research and commercial resources are concentrated on SireIQ. No customer, revenue or funding metrics are published here.', href: undefined, cta: undefined },
  { t: 'Member, NVIDIA Inception', d: 'Membership in NVIDIA’s startup program, not an investment, endorsement or commercial partnership.', href: undefined, cta: undefined },
]

const thesis = [
  { title: 'One product focus', desc: 'Concentrate resources on SireIQ instead of spreading execution across unrelated products.' },
  { title: 'A practical problem', desc: 'Help people work through information, ideas and everyday questions in a clearer working context.' },
  { title: 'Product quality', desc: 'Prioritize useful capabilities, dependable behavior and understandable experiences.' },
  { title: 'Commercial validation', desc: 'Learn from customers and test real value before making claims about adoption or scale.' },
  { title: 'Capital discipline', desc: 'Use milestones and careful spending to guide development. This is an operating principle, not a financial forecast.' },
  { title: 'Founder leadership', desc: 'Jeff Honforloco leads corporate strategy and product direction.' },
]

const capital = [
  { label: 'Product development', desc: 'Engineering, evaluation and product quality for SireIQ.' },
  { label: 'Market development', desc: 'Go-to-market execution, distribution, and the infrastructure that brings products to customers.' },
  { label: 'Operational resilience', desc: 'Disciplined runway, lean operations, and the optionality to move deliberately rather than reactively.' },
  { label: 'Applied research', desc: 'Experiments that can improve SireIQ, evaluated before wider release.' },
]

const governance = [
  { label: 'Founder alignment', desc: 'The founder and CEO leads corporate strategy and product direction.' },
  { label: 'Direct communication', desc: 'Investor inquiries are handled through our corporate contact channels.' },
  { label: 'Capital discipline', desc: 'Sustainable spending and investment released against milestones.' },
  { label: 'Long-term ownership', desc: 'Develop useful technology with a patient, responsible approach.' },
]

// Investors: clarity first. The whole Keystone, rendered by the same engine as
// the homepage but held in a contained frame beside the copy (vector poster
// until the first frame, a still frame under reduced motion), then the reading
// environment carries the evidence with restrained motion.
export default function InvestorsPage() {
  return (
    <>
      <Masthead layout="split" height="mid" className="inv-hero" eyebrow="Investor relations"
        title={['Investor', 'relations']}
        lede="Company information, operating progress and investor contact for privately held Tarvico Inc."
        actions={<Button href="mailto:info@tarvico.com" variant="primary" magnetic>info@tarvico.com</Button>}
        aside={<div className="inv-keystone"><KeystoneStage scene="object" frame={[0, -0.02, 0.74]} tier="high" /></div>} />

      <section className="k-read k-band" aria-labelledby="inv-progress">
        <div className="k-wrap">
          <div className="inv-head">
            <Chapter n="01" label="Operating progress" />
            <h2 id="inv-progress" className="k-h2">Operating progress</h2>
            <p className="k-body">What visitors can verify today, without projections or invented traction.</p>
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
            <h2 id="inv-strategy" className="k-h2" style={{ maxWidth: '16ch' }}>How the business is built.</h2>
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
                <p className="k-mono">Company information</p>
                <h3 className="k-h3">Discuss Tarvico’s current focus</h3>
                <p className="k-mono" style={{ color: 'var(--text-3)' }}>Private inquiries · No public offering</p>
                <Button href="mailto:info@tarvico.com" magnetic>Contact investor relations</Button>
              </article>
              <article className="k-card">
                <p className="k-mono">Company vision</p>
                <h3 className="k-h3">Build what comes next.</h3>
                <p className="k-mono" style={{ color: 'var(--text-3)' }}>Jeff Honforloco · 2026</p>
                <Button href="/vision" magnetic>Read our vision</Button>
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
              <p>Tarvico is privately held. This website does not publish audited financial results, a valuation, fundraising terms or investment commitments.</p>
              <p>Information on this website is for general corporate communication and is not an offer to sell or a solicitation to buy securities. Contact investor relations for appropriate private inquiries.</p>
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
