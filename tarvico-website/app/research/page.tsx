import LatticeField from '@/components/keystone/LatticeField'
import Masthead from '@/components/Masthead'
import { Button, Chapter, Reveal } from '@/components/ui'

const areas = [
  { t: 'Reasoning and research', d: 'Exploring how intelligent software can help people understand information and work through complex questions.' },
  { t: 'Natural interaction', d: 'Research directions in voice, multimodal interaction and context-aware assistance within SireIQ.' },
  { t: 'Accessible intelligence', d: 'Directions for clearer experiences and African language accessibility. These are research interests, not claims of completed language coverage.' },
  { t: 'Responsible action', d: 'Evaluation, permissions and human approval for action-oriented systems. Experiments must be distinguished from released capabilities.' },
]

// Research: a quiet field of kindling cells behind a centred title; the
// research areas are an index of large numbered entries.
export default function ResearchPage() {
  return (
    <>
      <Masthead layout="center" height="mid" className="res-hero" eyebrow="Research"
        visual={<LatticeField mode="field" cell={40} />}
        title={['Research']}
        lede="Applied research directions supporting SireIQ: useful intelligence, natural interaction and responsible development." />

      <section className="k-stage k-band" aria-labelledby="res-areas">
        <div className="k-wrap res-grid">
          <div>
            <Chapter n="01" label="Research directions" />
            <h2 id="res-areas" className="k-h2" data-reveal="">Research directions</h2>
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
          <p className="k-eyebrow">Publication status</p>
          <h2 id="res-soon" className="k-h2">No research papers published here yet.</h2>
          <p className="k-body">These topics describe our research direction, not completed scientific findings. We do not claim to train frontier foundation models or operate a research laboratory. Contact Tarvico about our work.</p>
          <Button href="/contact" variant="primary" magnetic>Contact Tarvico</Button>
        </div>
      </section>
    </>
  )
}
