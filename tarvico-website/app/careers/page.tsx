import Masthead from '@/components/Masthead'
import { Chapter, Reveal } from '@/components/ui'

const values = [
  { n: '01', title: 'Ownership', desc: 'Take initiative and follow through on the work you own.' },
  { n: '02', title: 'Prioritization', desc: 'We focus on work that makes the biggest difference for customers and the team.' },
  { n: '03', title: 'Working with AI', desc: "We use AI where it helps us build, test and improve our work." },
  { n: '04', title: 'Speed with quality', desc: "We work quickly and review our work carefully." },
  { n: '05', title: 'Curiosity over credentials', desc: "We care about what you've built, how you think, and how quickly you learn. Background matters less than intellectual curiosity and proven execution." },
  { n: '06', title: 'Long-term thinking', desc: 'We plan in decades. If you are optimizing for short-term metrics at the expense of long-term value, Tarvico is the wrong place.' },
]

const roles = [
  { title: 'Senior Full-Stack Engineer', team: 'SireIQ', location: 'Remote', type: 'Area of interest', priority: true },
  { title: 'AI/ML Engineer — Agent Systems', team: 'Tarvico Core', location: 'Remote', type: 'Area of interest', priority: true },
  { title: 'Product Designer', team: 'SireIQ', location: 'Remote', type: 'Area of interest', priority: false },
  { title: 'Head of Growth & Marketing', team: 'Tarvico Core', location: 'Remote', type: 'Area of interest', priority: false },
  { title: 'Commercial Development', team: 'SireIQ', location: 'Remote / US', type: 'Area of interest', priority: false },
]

const why = [
  { t: 'Real problems', d: 'Our current work centers on SireIQ and the practical ways intelligent software can help people.' },
  { t: 'Room to decide', d: 'You own your area and make decisions with full context. Little process, clear responsibility.' },
  { t: 'AI in the daily work', d: 'We use appropriate AI tools in development, with human review and clear responsibility.' },
  { t: 'Join early', d: 'Tarvico is a small, early-stage company. Early employees set the standards, the culture and often the leadership that follow.' },
]

// Careers: kinetic type. The values drift behind the title as outlined words,
// then the page reads as values → roles → why.
export default function CareersPage() {
  const reel = values.map(v => v.title)
  return (
    <>
      <Masthead layout="left" height="mid" className="careers-hero" eyebrow="Careers"
        visual={
          <div className="careers-reel" data-velocity="" aria-hidden="true">
            {[0, 1, 2].map(row => (
              <div key={row} className="careers-reel-row" style={{ ['--row' as string]: row }}>
                {[...reel, ...reel].map((t, i) => <span key={i}>{t}</span>)}
              </div>
            ))}
          </div>
        }
        title={['Careers']}
        lede="Explore our working principles and ways to contribute to SireIQ." />

      <section className="k-stage k-band" aria-labelledby="careers-values">
        <div className="k-wrap">
          <Chapter n="01" label="Culture & values" />
          <h2 id="careers-values" className="k-h2" data-reveal="" style={{ marginBottom: 'clamp(2.5rem, 5vw, 4rem)' }}>Culture &amp; values</h2>
          <ol className="careers-values">
            {values.map((v, i) => (
              <Reveal as="li" i={i % 3} key={v.n}>
                <span className="careers-value-n">{v.n}</span>
                <h3 className="k-h3">{v.title}</h3>
                <p>{v.desc}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="k-read k-seam k-band" aria-labelledby="careers-roles">
        <div className="k-wrap careers-roles-grid">
          <div>
            <Chapter n="02" label="Areas of interest" />
            <h2 id="careers-roles" className="k-h2" data-reveal="">Areas of interest</h2>
            <p className="k-body" data-reveal="" style={{ marginTop: '1.4rem' }}>
              These areas describe the skills relevant to our work, not confirmed job vacancies. Contact us to discuss current availability, role scope and working arrangements.
            </p>
          </div>
          <div>
            <ul className="careers-roles">
              {roles.map((r, i) => (
                <Reveal as="li" i={i} key={r.title}>
                  <div>
                    <h3>{r.title}</h3>
                    <p>{r.team} <span aria-hidden="true">·</span> {r.location}</p>
                  </div>
                  <span className="k-mono">{r.type}</span>
                </Reveal>
              ))}
            </ul>
            <div className="k-card careers-general" data-reveal="">
              <p className="k-mono">General applications</p>
              <p>Don’t see the right role? We’re always interested in exceptional people. Send your background and what you’d like to build to{' '}
                <a className="k-link" href="mailto:careers@tarvico.com">careers@tarvico.com</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="k-stage k-band" aria-labelledby="careers-why">
        <div className="k-wrap">
          <Chapter n="03" label="Why Tarvico" />
          <h2 id="careers-why" className="k-h2" data-reveal="" style={{ marginBottom: 'clamp(2.5rem, 5vw, 4rem)' }}>Why Tarvico</h2>
          <div className="careers-why">
            {why.map((item, i) => (
              <Reveal key={item.t} i={i % 2} className="k-card">
                <h3 className="k-h3">{item.t}</h3>
                <p>{item.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
