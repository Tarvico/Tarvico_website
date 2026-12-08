import ProductDemo from '@/components/ProductDemo'
import ProductScreenshot from '@/components/ProductScreenshot'
import Masthead from '@/components/Masthead'
import Roadmap from '@/components/Roadmap'
import Quote from '@/components/Quote'
import { Button, Chapter, Illuminate, MaturityTag, Reveal } from '@/components/ui'

const capabilities = [
  { t: 'Agent orchestration', d: 'Deploy and coordinate AI workers across tasks, teams, and systems from a single control plane.' },
  { t: 'Workflow intelligence', d: 'Model real business processes so AI work maps to how the organization actually operates.' },
  { t: 'Enterprise integration', d: 'Connect to the tools, data, and systems already running inside the business.' },
  { t: 'Observability', d: 'See what AI workers are doing, why, and with what result — with full auditability.' },
  { t: 'Governance controls', d: 'Set the permissions, guardrails, and oversight that enterprise adoption requires.' },
]

const roadmap = [
  { phase: 'Now', title: 'Public beta', desc: 'Vytre AWOS is in public beta — the agent orchestration engine and enterprise integration framework are live and being hardened with early users.' },
  { phase: 'Next', title: 'Enterprise pilots', desc: 'Observability and governance mature toward controlled deployments with early enterprise partners.' },
  { phase: 'Then', title: 'General availability', desc: 'GA and enterprise onboarding as the control plane for AI-driven work at scale.' },
]

// Vytre: the product itself is the hero. The command map rises through the
// aperture beside the name; the page then reads as problem → system → horizon.
export default function VytrePage() {
  return (
    <>
      <Masthead layout="split" height="tall" className="vytre-hero" eyebrow={<MaturityTag tier="public-beta" />}
        title={['Vytre', 'AWOS']}
        lede="An AI Workforce Operating System for coordinating executives, managers and worker agents with human approvals."
        actions={<>
          <Button href="/contact" variant="primary" magnetic>Request early access</Button>
          <Button href="https://www.vytre.com" magnetic>Visit vytre.com</Button>
        </>}
        aside={
          <div className="vytre-hero-visual" data-iris="">
            <ProductDemo product="vytre">
              <figure className="k-figure">
                <div className="k-frame vytre-shot"><ProductScreenshot name="vytre" sizes="(max-width: 900px) 90vw, 44vw" /></div>
                <figcaption><span>Vytre product demo</span><span>Human approval and AI workforce coordination</span></figcaption>
              </figure>
            </ProductDemo>
          </div>
        } />

      <section className="k-stage k-band" aria-labelledby="vytre-problem">
        <div className="k-wrap vytre-problem">
          <Chapter n="01" label="The problem" />
          <h2 id="vytre-problem" className="k-sr">The problem</h2>
          <Illuminate className="vytre-problem-lead" text="AI can now perform real work across nearly every business function. But most organizations have no reliable way to deploy that capability at scale — no shared place to run, coordinate, observe, and govern AI workers the way they manage human teams and software systems." />
          <p className="k-lede" data-reveal="" style={{ maxWidth: '52ch', marginTop: '2.5rem' }}>
            The result is fragmented experiments: isolated tools, no oversight, and no operating layer that treats AI work as core infrastructure rather than a collection of point solutions.
          </p>
        </div>
      </section>

      <section className="k-read k-seam k-band" aria-labelledby="vytre-solution">
        <div className="k-wrap">
          <Chapter n="02" label="The system" />
          <h2 id="vytre-solution" className="k-h1" data-reveal="" style={{ maxWidth: '14ch' }}>The operating system for AI work.</h2>
          <p className="k-lede" data-reveal="" style={{ ['--i' as string]: 1, maxWidth: '58ch', margin: '1.8rem 0 clamp(3rem, 6vw, 5rem)' }}>
            Vytre AWOS gives enterprises one control plane to deploy AI workers, connect them to existing systems, coordinate them across workflows, and keep the whole operation observable and governed — the infrastructure layer for the intelligent organization.
          </p>
          <ol className="vytre-caps">
            {capabilities.map((c, i) => (
              <Reveal as="li" i={i} key={c.t}>
                <span className="k-index">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="k-h3">{c.t}</h3>
                <p>{c.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="k-stage k-band vytre-vision" aria-labelledby="vytre-vision">
        <div className="k-wrap">
          <Chapter n="03" label="The vision" />
          <h2 id="vytre-vision" className="k-sr">The vision</h2>
          <Quote text="Every organization will run on a blend of human and AI work. Vytre exists to make that blend deployable, coordinated, and accountable — so companies operate more intelligently while people keep more leverage over their time and creativity." />
        </div>
      </section>

      <section className="k-stage k-band" aria-labelledby="vytre-roadmap" style={{ borderTop: '1px solid var(--line)' }}>
        <div className="k-wrap">
          <Chapter n="04" label="Current stage & roadmap" />
          <h2 id="vytre-roadmap" className="k-h2" data-reveal="" style={{ marginBottom: 'clamp(2.5rem, 5vw, 4.5rem)' }}>Flagship · Public beta</h2>
          <Roadmap items={roadmap} label="Vytre roadmap" />
        </div>
      </section>
    </>
  )
}
