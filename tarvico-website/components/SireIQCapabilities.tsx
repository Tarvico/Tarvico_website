import { Chapter, Reveal } from '@/components/ui'

const capabilities = [
  { name: 'Chat', label: 'Public product', description: 'A place to ask questions, explore ideas and work through everyday problems. Open SireIQ to see the capabilities available to you.' },
  { name: 'IQ', label: 'Platform direction', description: 'Deeper reasoning, research and structured work within SireIQ, bringing complex questions into a clearer working context.' },
  { name: 'IQ Live', label: 'Platform direction', description: 'Natural, real-time interaction for learning, guidance, communication and other forms of assistance.' },
  { name: 'Ọgbọ́n', label: 'Platform direction', description: 'Action-oriented intelligence for understanding objectives, planning work and carrying out tasks with the required authorization.' },
]

export default function SireIQCapabilities() {
  return (
    <section className="k-read k-band focus-capabilities" aria-labelledby="sireiq-capabilities">
      <div className="k-wrap">
        <Chapter n="03" label="One platform" />
        <div className="focus-section-head">
          <h2 id="sireiq-capabilities" className="k-h2" data-reveal="">Different ways to work.<br />One SireIQ.</h2>
          <p className="k-body" data-reveal="">Chat, IQ, IQ Live and Ọgbọ́n belong to one platform. Capabilities are developed and released progressively. These directions describe the platform we are building; current access is shown in SireIQ.</p>
        </div>
        <ol className="focus-capability-grid">
          {capabilities.map((capability, index) => (
            <Reveal as="li" key={capability.name} i={index}>
              <span className="k-index">0{index + 1}</span>
              <p className="k-maturity">{capability.label}</p>
              <h3 className="k-h3">{capability.name}</h3>
              <p className="k-body">{capability.description}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
