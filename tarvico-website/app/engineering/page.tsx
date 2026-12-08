import LatticeField from '@/components/keystone/LatticeField'
import Masthead from '@/components/Masthead'
import { Button, Chapter, Reveal } from '@/components/ui'

const topics = [
  { t: 'Artificial Intelligence', d: 'Applied AI, model behavior, evaluation, and the systems that put intelligence into production.' },
  { t: 'Agent Systems', d: 'Orchestration, coordination, tool use, and the architecture of reliable multi-agent workflows.' },
  { t: 'Infrastructure', d: 'The platforms, pipelines, and primitives that AI-native software is built on.' },
  { t: 'Cloud & Architecture', d: 'System design decisions, trade-offs, and the shape of software built to scale.' },
  { t: 'Security', d: 'Threat modeling, safe defaults, and building trust into systems from the ground up.' },
  { t: 'Scaling & Backend', d: 'Performance, reliability, and the engineering behind systems that grow.' },
]

// Engineering: a drafting table. The lattice becomes a measured plan with a
// scanning line; topics are laid out as a specification sheet.
export default function EngineeringPage() {
  return (
    <>
      <Masthead layout="left" height="mid" className="eng-hero" eyebrow="Engineering"
        visual={<LatticeField mode="plan" cell={56} />}
        title={['Engineering']}
        lede="Engineering topics behind Tarvico’s AI and software products, including system design, reliability and security." />

      <section className="k-stage k-band" aria-labelledby="eng-topics">
        <div className="k-wrap">
          <Chapter n="01" label="What we write about" />
          <h2 id="eng-topics" className="k-h2" data-reveal="" style={{ marginBottom: 'clamp(2.5rem, 5vw, 4rem)' }}>What we write about</h2>
          <ol className="eng-sheet">
            {topics.map((topic, i) => (
              <Reveal as="li" i={i % 3} key={topic.t}>
                <span className="k-mono eng-ref">{String.fromCharCode(65 + Math.floor(i / 3))}{(i % 3) + 1}</span>
                <h3 className="k-h3">{topic.t}</h3>
                <p>{topic.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="k-read k-seam k-band" aria-labelledby="eng-soon">
        <div className="k-wrap k-soon" data-reveal="">
          <p className="k-eyebrow">Coming soon</p>
          <h2 id="eng-soon" className="k-h2">The first articles are on the way.</h2>
          <p className="k-body">Tarvico’s engineering blog is being built as a durable, technical knowledge base. To be notified when the first pieces are published, or to talk engineering with the team, get in touch.</p>
          <Button href="/contact" variant="primary" magnetic>Contact the team</Button>
        </div>
      </section>
    </>
  )
}
