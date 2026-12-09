import KeystoneStage from '@/components/keystone/KeystoneStage'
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
  { icon: '◈', title: 'A focused portfolio', desc: 'A small set of AI products in workforce infrastructure, commerce trust, productivity and search. They share one engineering and operations base.' },
  { icon: '◎', title: 'Shared foundations', desc: 'Every product runs on one engineering base. Work done for one product, from models and integrations to operations, is reused by the rest.' },
  { icon: '⬡', title: 'Capital discipline', desc: 'Lean operations, careful unit economics and patient reinvestment.' },
  { icon: '◻', title: 'Built in-house', desc: 'Products are developed in-house, not acquired. That keeps the cost per product low, each product close to its market and ownership clear.' },
  { icon: '△', title: 'Founder-led, with controls', desc: 'The founder and CEO sets long-term direction. Governance adds operational accountability and financial discipline.' },
  { icon: '○', title: 'A small team, several products', desc: 'AI-assisted operations let a small team build and support several products, without costs rising in step with each new one.' },
]

const capital = [
  { label: 'Product development', desc: 'Our largest commitment — engineering, AI infrastructure, and the product teams building our core products.' },
  { label: 'Market development', desc: 'Go-to-market execution, distribution, and the infrastructure that brings products to customers.' },
  { label: 'Operational resilience', desc: 'Disciplined runway, lean operations, and the optionality to move deliberately rather than reactively.' },
  { label: 'Research and new products', desc: 'Limited investment to test new products before they are scaled.' },
]

const governance = [
  { label: 'Founder alignment', desc: 'The founder and CEO holds majority ownership.' },
  { label: 'Annual reporting', desc: 'Annual founder letters, portfolio reviews, and strategic updates for all investors.' },
  { label: 'Capital discipline', desc: 'Sustainable spending and investment released against milestones.' },
  { label: 'Long-term ownership', desc: 'Products are developed to be held and operated over the long term.' },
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
              <p>Investors receive annual founder letters, portfolio reviews and strategic updates. Governance pairs a founder-led direction with institutional accountability.</p>
              <p>The aim is for investors to understand the thesis, principles and long-term plan behind each decision, as well as the financial results.</p>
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
