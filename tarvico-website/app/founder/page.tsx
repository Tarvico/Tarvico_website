import KeystoneStage from '@/components/keystone/KeystoneStage'
import Masthead from '@/components/Masthead'
import Quote from '@/components/Quote'
import { Button, Chapter, Reveal } from '@/components/ui'

const principles = [
  {
    t: 'Long-term conviction',
    d: 'Tarvico is planned over decades. A product is worth building if it is still useful long after launch.',
  },
  {
    t: 'Human-centered technology',
    d: 'Technology should improve how people work, create and live. Each product is measured by the time and control it gives back.',
  },
  {
    t: 'Creativity meets systems',
    d: 'A background in photography shapes how Tarvico builds: attention to detail on the surface, rigor in the system underneath.',
  },
  {
    t: 'Open to every path',
    d: 'Background, geography and a conventional route should not decide who builds. Persistence should, and the willingness to keep going when the outcome is uncertain.',
  },
]

const facts = [
  { k: 'Role', v: 'Founder & Chief Executive Officer' },
  { k: 'Company', v: 'Tarvico Inc. — a privately held U.S. technology company' },
  { k: 'Founded', v: '2026 · Delaware, United States' },
  { k: 'Focus', v: 'AI-native software, workforce infrastructure, and long-term company building' },
]

const story = [
  'Jeff Honforloco is the founder and chief executive officer of Tarvico Inc. He leads the vision, strategy, and product direction across the company’s portfolio of AI-native products.',
  'His path into technology was not conventional. He began as a professional photographer, drawn to people, storytelling, design, and the way technology shapes human experience. That work trained an eye for detail and a habit of seeing possibility where others might not.',
  'Over time, curiosity expanded from creative work into software, systems, automation, and artificial intelligence. Without a traditional technical background, he taught himself to build using modern AI tools — experimenting constantly, learning through iteration, and turning ideas into working products. That journey became the foundation for Tarvico.',
]

const why = [
  'Tarvico was created from a simple belief: the next generation of great companies will not just build software — they will build systems that improve how people operate, create, communicate, and solve problems in everyday life.',
  'Tarvico is set up to build and operate several AI products over the long term. Its flagship, Vytre AWOS, is an AI Workforce Operating System for the enterprise; Maeyen is building commerce trust infrastructure. Future products will be built within the same company.',
  'The work will take years, with setbacks and experiments along the way. The aim is technology that people and businesses still rely on decades from now.',
]

// Founder (Meridian profile): the horizon held low and to the right, the name
// set like a magazine cover line, then the story told in three movements.
export default function FounderPage() {
  return (
    <>
      <Masthead layout="left" height="tall" className="founder-hero" eyebrow="Founder"
        visual={<KeystoneStage scene="horizon" frame={[0.5, -0.12, 0.72]} frameMobile={[0.1, 0.12, 0.5]} />}
        title={['Jeff', 'Honforloco']}
        lede="Founder and Chief Executive Officer of Tarvico Inc." />

      <section className="k-stage k-band" aria-labelledby="founder-story">
        <div className="k-wrap founder-story">
          <div>
            <Chapter n="01" label="The founder" />
            <h2 id="founder-story" className="k-sr">The founder</h2>
            <div className="founder-story-text">
              {story.map((p, i) => <Reveal as="p" i={i} key={i}>{p}</Reveal>)}
            </div>
          </div>
          <dl className="founder-facts" data-reveal="">
            {facts.map(f => <div key={f.k}><dt>{f.k}</dt><dd>{f.v}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="k-read k-seam k-band" aria-labelledby="founder-philosophy">
        <div className="k-wrap">
          <Chapter n="02" label="Philosophy & long-term thinking" />
          <h2 id="founder-philosophy" className="k-sr">Philosophy and long-term thinking</h2>
          <Quote text="The companies that endure are not defined by a single product. They are defined by their ability to evolve, experiment, and keep building for the future." />
          <ol className="founder-principles">
            {principles.map((p, i) => (
              <Reveal as="li" i={i} key={p.t}>
                <span className="k-index">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="k-h3">{p.t}</h3>
                <p>{p.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="k-stage k-band founder-why" aria-labelledby="founder-why">
        <div className="k-wrap founder-why-grid">
          <div>
            <Chapter n="03" label="Why Tarvico exists" />
            <h2 id="founder-why" className="k-h2" data-reveal="">Why Tarvico exists</h2>
          </div>
          <div>
            <div className="k-body" style={{ fontSize: '1.08rem' }}>
              {why.map((p, i) => <Reveal as="p" i={i} key={i}>{p}</Reveal>)}
            </div>
            <div className="k-actions" style={{ marginTop: '2.5rem' }}>
              <Button href="/vision#founder-letter" variant="primary" magnetic>Read the founder letter</Button>
              <Button href="/portfolio" magnetic>Explore the portfolio</Button>
              <Button href="/contact" magnetic>Contact</Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
