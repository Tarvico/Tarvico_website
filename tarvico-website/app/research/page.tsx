import LatticeField from '@/components/keystone/LatticeField'
import Masthead from '@/components/Masthead'
import { Button, Chapter, Reveal } from '@/components/ui'

const areas = [
  { t: 'AI Research', d: 'Applied work on intelligence in production — how AI systems behave, coordinate, and create leverage inside real organizations.' },
  { t: 'Commerce Research', d: 'Trust, verification, and the mechanics of commerce in emerging markets — the questions behind infrastructure like Maeyen.' },
  { t: 'White Papers', d: 'Longer-form technical documents on the systems, standards, and ideas Tarvico is building around.' },
  { t: 'Technical Documents', d: 'Reference material and analysis intended to be durable and citable over time.' },
]

// Research: a quiet field of kindling cells behind a centred title; the
// research areas are an index of large numbered entries.
export default function ResearchPage() {
  return (
    <>
      <Masthead layout="center" height="mid" className="res-hero" eyebrow="Research"
        visual={<LatticeField mode="field" cell={40} />}
        title={['Research']}
        lede="Research and publications on AI, software and commerce." />

      <section className="k-stage k-band" aria-labelledby="res-areas">
        <div className="k-wrap res-grid">
          <div>
            <Chapter n="01" label="Research areas" />
            <h2 id="res-areas" className="k-h2" data-reveal="">Research areas</h2>
          </div>
          <ol className="res-index">
            {areas.map((topic, i) => (
              <Reveal as="li" i={i} key={topic.t}>
                <span className="res-n">{String(i + 1).padStart(2, '0')}</span>
                <div><h3>{topic.t}</h3><p>{topic.d}</p></div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="k-read k-seam k-band" aria-labelledby="res-soon">
        <div className="k-wrap k-soon" data-reveal="">
          <p className="k-eyebrow">Coming soon</p>
          <h2 id="res-soon" className="k-h2">First publications in progress.</h2>
          <p className="k-body">The research library is being established. To be notified when the first white papers and technical documents are published, get in touch.</p>
          <Button href="/contact" variant="primary" magnetic>Contact Tarvico</Button>
        </div>
      </section>
    </>
  )
}
