import Masthead from '@/components/Masthead'
import { Chapter, Reveal } from '@/components/ui'

const values = [
  { n: '01', title: 'Ownership', desc: 'Take initiative and follow through on the work you own.' },
  { n: '02', title: 'Prioritization', desc: 'We focus on work that makes the biggest difference for customers and the team.' },
  { n: '03', title: 'Working with AI', desc: "We use AI where it helps us build, test and improve our work." },
  { n: '04', title: 'Speed with Quality', desc: "We work quickly and review our work carefully." },
  { n: '05', title: 'Curiosity over Credentials', desc: "We care about what you've built, how you think, and how quickly you learn. Background matters less than intellectual curiosity and proven execution." },
  { n: '06', title: 'Long-Term Thinking', desc: "We build for decades. If you're optimizing for short-term metrics at the expense of long-term value, Tarvico is not the right place. We think in compounding advantages." },
]

const roles = [
  { title: 'Senior Full-Stack Engineer', team: 'Vytre AWOS', location: 'Remote', type: 'Full-Time', priority: true },
  { title: 'AI/ML Engineer — Agent Systems', team: 'Tarvico Core', location: 'Remote', type: 'Full-Time', priority: true },
  { title: 'Product Designer — Enterprise UX', team: 'Vytre AWOS', location: 'Remote', type: 'Full-Time', priority: false },
  { title: 'Head of Growth & Marketing', team: 'Tarvico Core', location: 'Remote', type: 'Full-Time', priority: false },
  { title: 'Enterprise Sales Lead', team: 'Vytre AWOS', location: 'Remote / US', type: 'Full-Time', priority: false },
]

const why = [
  { t: 'Work on problems that matter', d: 'We build infrastructure for the intelligence economy — systems that will power how organizations work for the next decade. The problems are real, the stakes are high, the work is meaningful.' },
  { t: 'Operate with genuine autonomy', d: 'No bureaucracy. No process theater. You own your domain, make decisions with context, and move fast. We trust exceptional people to do exceptional things.' },
  { t: 'Build with the best tools', d: 'We are AI-native from day one. Every team member has access to the full stack of AI tools, infrastructure, and capability. Your leverage here is unlike anywhere else.' },
  { t: 'Shape a company from its foundation', d: 'Early employees at enduring companies become its institutional memory, culture carriers, and leadership. This is a rare opportunity to help build something that lasts.' },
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
        lede="Explore the roles Tarvico builds around and how to apply." />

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
            <Chapter n="02" label="Roles we hire for" />
            <h2 id="careers-roles" className="k-h2" data-reveal="">Roles we hire for</h2>
            <p className="k-body" data-reveal="" style={{ marginTop: '1.4rem' }}>
              We are a small team growing thoughtfully, and we may not always have a live opening. These are the areas we build teams around as we grow — we welcome applications year-round and evaluate everyone on what they have built, regardless of background or location.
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
