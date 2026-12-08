import ContactForm from '@/components/ContactForm'
import KeystoneMark from '@/components/keystone/KeystoneMark'
import Masthead from '@/components/Masthead'
import { Chapter, Reveal } from '@/components/ui'

const channels = [
  { label: 'Investor Inquiries', email: 'info@tarvico.com', desc: 'For investment discussions, strategic partnerships, and financial inquiries.', color: 'var(--text)', border: 'var(--accent-line)', bg: 'var(--accent-soft)' },
  { label: 'Enterprise & Partnerships', email: 'info@tarvico.com', desc: 'For enterprise access to Vytre AWOS and portfolio product partnerships.', color: 'var(--text-3)', border: 'var(--border-m)', bg: 'var(--accent-soft)' },
  { label: 'Press & Media', email: 'press@tarvico.com', desc: 'For media inquiries, press requests, and interview coordination.', color: 'var(--text-2)', border: 'var(--border-w)', bg: 'transparent' },
  { label: 'Careers', email: 'careers@tarvico.com', desc: "Interested in joining the team? Send your background and what you'd like to build.", color: 'var(--text-2)', border: 'var(--border-w)', bg: 'transparent' },
]

// Contact: the mark is drawn in a single line beside the title, a quiet
// signature before the conversation. The form and its endpoint are unchanged.
export default function ContactPage() {
  return (
    <>
      <Masthead layout="split" height="mid" className="contact-hero" eyebrow="Contact"
        title={['Contact', 'Tarvico']}
        lede="Find the right contact for investor, business, press or career inquiries."
        aside={<div className="contact-mark"><KeystoneMark variant="outline" draw /></div>} />

      <section className="k-read k-seam k-band" aria-labelledby="contact-channels">
        <div className="k-wrap contact-spread">
          <div>
            <Chapter n="01" label="Direct channels" />
            <h2 id="contact-channels" className="k-sr">Direct channels</h2>
            <ul className="contact-channels">
              {channels.map((c, i) => (
                <Reveal as="li" i={i} key={c.label}>
                  <p className="k-mono">{c.label}</p>
                  <a href={`mailto:${c.email}`}>{c.email}</a>
                  <p>{c.desc}</p>
                </Reveal>
              ))}
            </ul>
            <div className="contact-office" data-reveal="">
              <p className="k-mono">Registered office</p>
              <address>
                Tarvico Inc.<br />8 The Green, #5275<br />Dover, DE 19901<br />United States<br />
                <a href="tel:+13024396442">+1 (302) 439-6442</a><br />
                <span>Distributed team · Global operations</span>
              </address>
            </div>
          </div>
          <div className="contact-form-panel" data-reveal="" style={{ ['--i' as string]: 1 }}>
            <Chapter n="02" label="Send a message" />
            <h2 className="k-h2" style={{ marginBottom: '2rem' }}>Send a message</h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}
