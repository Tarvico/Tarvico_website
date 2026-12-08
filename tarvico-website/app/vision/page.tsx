import Image from 'next/image'
import type { Metadata } from 'next'
import KeystoneStage from '@/components/keystone/KeystoneStage'
import Masthead from '@/components/Masthead'
import { ArrowLink, Chapter, MaturityTag, Reveal } from '@/components/ui'

export const metadata: Metadata = {
  title: 'Vision and Founder Letter | Tarvico Inc.',
  description:
    'Explore Tarvico’s long-term interests in AI infrastructure, energy and intelligent mobility, including the proposed Lagos AI campus, the Vytreon V7 concept and the founder’s letter.',
  keywords: [
    'Tarvico founder letter',
    'Jeff Honforloco letter',
    'Jeff Honforloco CEO Tarvico',
    'Jeff Honforloco',
    'Tarvico vision statement',
    'AI company founder story',
    'U.S. technology company vision',
    'building AI companies long term',
    'Tarvico Inc origins',
  ],
  openGraph: {
    title: 'Vision and Founder Letter | Tarvico Inc.',
    description:
      'Tarvico’s long-term vision, including the proposed Lagos AI campus and Vytreon V7 concept.',
    url: 'https://www.tarvico.com/vision',
    images: [
      {
        url: 'https://www.tarvico.com/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Tarvico Inc. logo, white chevron and gold triangle on black',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vision and Founder Letter | Tarvico Inc.',
    description:
      'Tarvico’s long-term vision for AI infrastructure, energy and intelligent mobility.',
    images: ['https://www.tarvico.com/og-image.png'],
  },
  alternates: {
    canonical: 'https://www.tarvico.com/vision',
  },
}

const paragraphs = [
  { lead: true, text: 'When I moved to the United States more than a decade ago, I did not arrive with a roadmap for building a technology company. I came with ambition, curiosity, and a belief that creativity and persistence could open doors that once felt impossible.' },
  { text: 'My background was not in Silicon Valley. I began as a professional photographer — someone deeply interested in people, storytelling, design, emotion, and the way technology shapes human experience. Photography taught me how to observe details, how to think creatively, and how to see possibilities where others might not.' },
  { text: 'Over time, that curiosity expanded far beyond creative work. I became increasingly fascinated by software, systems, automation, artificial intelligence, and the future of how people work and live. Without a traditional technical background, I started teaching myself how to build using modern AI tools, experimenting constantly, learning through iteration, and turning ideas into working products.' },
  { text: 'That journey became the foundation for Tarvico Inc.' },
  { bold: true, text: 'Tarvico was created from a simple belief: The next generation of great companies will not just build software. They will build systems that improve how people operate, create, communicate, and solve problems in everyday life.' },
  { text: 'We are entering a new technological era where AI is becoming an operational layer across business, creativity, productivity, infrastructure, and daily human interaction. I believe this shift will redefine how companies are built and how individuals access opportunity.' },
  { text: 'Our goal at Tarvico is to participate meaningfully in that transformation.' },
  { text: 'Today, we are building AI-native products focused on intelligent workflows, automation, digital operations, and scalable systems for businesses and individuals. Our flagship initiative — Vytre AWOS, an AI Workforce Operating System — represents the beginning of a much larger vision: creating technologies that help organizations operate more intelligently while giving people more leverage over their time, creativity, and potential.' },
  { text: 'But our ambitions extend beyond software alone.' },
  { text: 'Over the long term, I envision Tarvico becoming a diversified technology company that develops products, platforms, and everyday tools that people genuinely rely on — across digital experiences, infrastructure, AI systems, and eventually consumer products that integrate naturally into daily life.' },
  { text: 'The companies that inspire me most are not defined by a single product. They are defined by their ability to evolve, experiment, and continuously build for the future. What began as search engines, social networks, or software platforms eventually became ecosystems that shaped industries and human behavior at global scale.' },
  { text: 'That long-term mindset deeply influences how we think about Tarvico.' },
  { text: 'We are still at the beginning of our journey. Many of our products are in early development. We are a small team with large ambitions, learning and building every day. But history has shown that transformative companies often begin with small groups of determined people willing to think differently, move relentlessly, and commit themselves to a vision larger than their current circumstances.' },
  { text: 'At Tarvico, we believe innovation should be practical, accessible, and human-centered. Technology should not exist only to impress people — it should genuinely improve how people work, create, and live.' },
  { text: 'We also believe the future belongs to builders who combine creativity with adaptability. The rise of AI is making it possible for individuals and small teams to accomplish what once required enormous organizations. That shift is empowering a new generation of creators and entrepreneurs around the world, including people whose paths into technology may not have been traditional.' },
  { bold: true, text: 'I see myself in that future.' },
  { text: 'Tarvico exists because I believe ambitious ideas should not be limited by background, geography, or conventional expectations. What matters most is vision, persistence, execution, and the willingness to continue building even when the path is uncertain.' },
  { text: 'This company is being built with long-term conviction. We are focused on creating enduring products, meaningful technology, and a culture centered around curiosity, discipline, creativity, and continuous innovation.' },
  { text: 'The work ahead will take years. There will be challenges, pivots, experimentation, and growth. But we are building with the belief that the technologies created today can shape how people and businesses operate for decades to come.' },
  { text: 'Thank you to everyone following our journey, supporting our work, and believing in what Tarvico can become.' },
  { bold: true, text: 'We are only getting started.' },
]

// Vision (Meridian): the mark drawn in light above a horizon, then three
// chapters set like a long-form feature: the campus, the vehicle, the letter.
export default function VisionPage() {
  return (
    <>
      <Masthead layout="center" height="tall" className="vision-hero" eyebrow="Long-term vision"
        visual={<KeystoneStage scene="horizon" frame={[0, 0.07, 0.94]} frameMobile={[0, 0.06, 0.62]} />}
        title={['Our vision']}
        lede="Tarvico builds AI and digital products today. Its long-term interests include AI infrastructure, energy and intelligent mobility." />

      <section id="lagos-campus" className="k-stage vision-campus" aria-labelledby="lagos-heading">
        <div className="k-wrap vision-chapter-head">
          <Chapter n="I" label="Infrastructure & energy" />
          <h2 id="lagos-heading" className="k-h1" data-reveal="">Proposed Lagos <em className="k-serif">AI campus</em></h2>
          <MaturityTag tier="long-term" label="Proposed concept" />
        </div>
        <figure className="vision-campus-media" data-dolly="">
          <picture>
            <source media="(max-width: 640px)" srcSet="/images/lagos-campus-640.webp" />
            <Image src="/images/lagos-campus.webp" width={1280} height={720} alt="A proposed Lagos AI campus with modular computing halls, solar arrays, wind turbines and a reservoir" />
          </picture>
          <figcaption className="k-wrap k-mono">Architectural concept for a proposed campus in Lagos, Nigeria</figcaption>
        </figure>
        <div className="k-wrap vision-campus-body">
          <div className="k-body" data-reveal="">
            <p className="k-lede" style={{ color: 'var(--text)' }}>Tarvico is exploring a long-term concept for an AI data center campus in Lagos, Nigeria. The proposal illustrates how modular computing halls could be supported by power, cooling and network connectivity.</p>
            <p className="vision-caveat">No site acquisition, permits, financing or construction are confirmed.</p>
          </div>
          <dl className="k-dl vision-systems">
            <Reveal i={0}><dt>Computing and connectivity</dt><dd>Modular halls for AI computing, supported by fiber connections.</dd></Reveal>
            <Reveal i={1}><dt>Power and storage</dt><dd>Illustrative solar, wind, battery storage and grid interconnection.</dd></Reveal>
            <Reveal i={2}><dt>Cooling and water</dt><dd>Cooling equipment and water infrastructure are part of the concept.</dd></Reveal>
          </dl>
        </div>
      </section>

      <section id="vytreon" className="k-stage k-band vision-v7" aria-labelledby="vytreon-heading">
        <div className="k-wrap">
          <Chapter n="II" label="Intelligent mobility" />
          <div className="vision-v7-grid">
            <div>
              <h2 id="vytreon-heading" className="k-h1" data-reveal="">Vytreon <em className="k-serif">V7</em></h2>
              <div style={{ margin: '1.2rem 0 1.6rem' }}><MaturityTag tier="long-term" label="Future vehicle concept" /></div>
              <div className="k-body" data-reveal="">
                <p>Vytreon is a proposed electric mobility initiative. The V7 is an exterior design concept for a future electric SUV. Tarvico has no vehicle manufacturing or sales operation.</p>
                <p>Escazo’s <a className="k-link" href="https://escazo.com">travel platform<span className="k-arrow" aria-hidden="true">↗</span></a> operates today. Premium transportation remains a future ambition.</p>
              </div>
            </div>
            <figure className="k-figure vision-v7-media" data-iris="">
              <div><Image src="/images/vytreon-v7-reference.webp" width={990} height={381} alt="Exterior concept rendering of the proposed Vytreon V7 electric SUV" /></div>
              <figcaption><span>Future vehicle concept</span><span>Vytreon V7 exterior</span></figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id="founder-letter" className="k-read k-seam k-band vision-letter" aria-labelledby="letter-heading">
        <div className="k-wrap vision-letter-grid">
          <aside className="vision-letter-aside">
            <Chapter n="III" label="Founder’s letter" />
            <h2 id="letter-heading" className="k-h2">Building for the Next Era</h2>
            <p className="k-mono">Jeff Honforloco · 2026</p>
          </aside>
          <article className="vision-letter-body">
            {paragraphs.map((p, i) => {
              if (p.lead) return <p key={i} className="vision-letter-lead">{p.text}</p>
              if (p.bold) return <p key={i} className="vision-letter-pull" data-reveal="">{p.text}</p>
              return <p key={i}>{p.text}</p>
            })}
            <footer className="vision-letter-sign">
              <p className="k-serif">Jeff Honforloco</p>
              <p className="k-mono">Founder &amp; Chief Executive Officer</p>
              <p className="k-mono" style={{ color: 'var(--text-3)' }}>Tarvico Inc. · 2026</p>
              <div style={{ marginTop: '1.6rem' }}><ArrowLink href="/founder">View founder profile</ArrowLink></div>
            </footer>
          </article>
        </div>
      </section>
    </>
  )
}
