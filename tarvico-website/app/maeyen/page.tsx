import LatticeField from '@/components/keystone/LatticeField'
import Masthead from '@/components/Masthead'
import Roadmap from '@/components/Roadmap'
import Quote from '@/components/Quote'
import { Button, Chapter, Illuminate, MaturityTag, Reveal } from '@/components/ui'

const pillars = [
  { t: 'Verified participants', d: 'Verify who is buying and selling before money moves.' },
  { t: 'Protected transactions', d: 'Protect both sides while the transaction is completed.' },
  { t: 'Earned reputation', d: 'Build reputation from real, completed transactions — a durable trust signal rather than appearances.' },
]

const roadmap = [
  { phase: 'Now', title: 'Building in Nigeria', desc: 'Developing verification and transaction protection for the first market.' },
  { phase: 'Next', title: 'Trusted commerce', desc: 'A place where buyers and sellers in Nigeria can transact with confidence, backed by verified reputation.' },
  { phase: 'Then', title: 'Across Africa', desc: 'Extend the trust network to more markets, making verified commerce the default rather than the exception.' },
]

// Maeyen: trust as a network. Signals travel the lattice behind a centred
// title; the proposed workflow is told as three linked steps.
export default function MaeyenPage() {
  return (
    <>
      <Masthead layout="center" height="tall" className="maeyen-hero" eyebrow={<MaturityTag tier="in-development" />}
        visual={<LatticeField mode="signal" cell={72} />}
        title={['Maeyen']}
        lede="Maeyen is developing seller verification and transaction protection for online commerce in Africa, starting from Nigeria."
        actions={<>
          <Button href="https://www.maeyen.com" variant="primary" magnetic>Visit maeyen.com</Button>
          <Button href="/contact" magnetic>Get in touch</Button>
        </>} />

      <section className="k-stage k-band" aria-labelledby="maeyen-why">
        <div className="k-wrap maeyen-why">
          <div>
            <Chapter n="01" label="Why trust matters" />
            <h2 id="maeyen-why" className="k-sr">Why trust matters</h2>
          </div>
          <div>
            <Illuminate className="maeyen-lead" text="Across much of Africa, the single biggest barrier to online commerce is not payments or logistics — it is trust." />
            <div className="k-body" data-reveal="" style={{ marginTop: '2.2rem', fontSize: '1.08rem' }}>
              <p>Buyers hesitate to pay people they cannot verify, and sellers cannot prove they are legitimate. Every transaction carries the risk that the other side will not hold up their end.</p>
              <p>That missing trust suppresses enormous economic activity. Markets exist, demand exists — but the confidence to transact with strangers online does not.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="k-read k-seam k-band" aria-labelledby="maeyen-how">
        <div className="k-wrap">
          <Chapter n="02" label="How it would work" />
          <h2 id="maeyen-how" className="k-h2" data-reveal="" style={{ maxWidth: '18ch' }}>How it would work</h2>
          <p className="k-lede" data-reveal="" style={{ ['--i' as string]: 1, maxWidth: '56ch', margin: '1.4rem 0 clamp(2.5rem, 5vw, 4rem)' }}>
            Maeyen is designed to help buyers and sellers verify who they are dealing with and complete protected transactions. The following steps describe the proposed workflow.
          </p>
          <ol className="maeyen-steps" aria-label="Proposed transaction steps">
            {pillars.map((p, i) => (
              <Reveal as="li" i={i} key={p.t} className="k-card">
                <span className="maeyen-step-n" aria-hidden="true">{i + 1}</span>
                <h3 className="k-h3">{p.t}</h3>
                <p>{p.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="k-stage k-band maeyen-vision" aria-labelledby="maeyen-vision">
        <div className="k-wrap">
          <Chapter n="03" label="The vision" />
          <h2 id="maeyen-vision" className="k-sr">The vision</h2>
          <Quote center text="When trust is built into commerce, entire economies open up. Maeyen exists to make verified, protected trade the default across Africa — starting with a single market and the people ready to build on it." />
        </div>
      </section>

      <section className="k-stage k-band" aria-labelledby="maeyen-roadmap" style={{ borderTop: '1px solid var(--line)' }}>
        <div className="k-wrap">
          <Chapter n="04" label="Current stage & roadmap" />
          <h2 id="maeyen-roadmap" className="k-h2" data-reveal="" style={{ marginBottom: 'clamp(2.5rem, 5vw, 4.5rem)' }}>Building · Nigeria first</h2>
          <Roadmap items={roadmap} label="Maeyen roadmap" />
        </div>
      </section>
    </>
  )
}
