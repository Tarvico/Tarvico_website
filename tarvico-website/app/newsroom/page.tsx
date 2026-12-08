import Link from 'next/link'
import { Chapter, Reveal } from '@/components/ui'

const news = [
  {
    featured: true,
    category: 'Company · Announcement',
    title: 'Tarvico Inc. Launches — Building Technology for a Connected World',
    excerpt: 'Tarvico Inc. announces its formation as a privately held U.S. technology company, building artificial intelligence and emerging technology products — including its flagship product, Vytre AWOS, the AI Workforce Operating System, now in public beta.',
    date: 'Q1 2026',
    readTime: '4 min read',
    href: '/about',
  },
  {
    category: 'Product · Development',
    title: 'Vytre AWOS — Architecture Overview',
    excerpt: 'The AI Workforce Operating System enters active development. Core agent orchestration engine, enterprise API layer, and adaptive workflow execution framework underway.',
    date: 'Q1 2026',
    readTime: '6 min read',
    href: '/portfolio',
  },
  {
    category: 'Vision · Research',
    title: 'The Future of Digital Labor Infrastructure',
    excerpt: 'An internal research paper on the trajectory of AI workforce systems, enterprise automation adoption, and the opportunity for AI-native operating platforms in the enterprise market.',
    date: 'Q4 2025',
    readTime: '12 min read',
    href: '/vision',
  },
  {
    category: 'Product · Update',
    title: 'SireIQ & SEOAgentPro — Early Development',
    excerpt: 'Announced in late 2025 as early-stage products in the Tarvico portfolio. Update (2026): SireIQ is now publicly available as an AI assistant for chat, content creation, and workflow automation; SEOAgentPro, an autonomous SEO intelligence platform, remains in active development.',
    date: 'Q4 2025',
    readTime: '3 min read',
    href: '/portfolio',
  },
  {
    category: 'Product · Update',
    title: 'Maeyen & Racym Join the Tarvico Portfolio',
    excerpt: 'Two network-based products enter active development: Maeyen, commerce trust infrastructure for Africa starting from Nigeria, and Racym, a verified creative talent network matching brands and agencies to pre-vetted talent by what they have actually delivered.',
    date: 'Q1 2026',
    readTime: '3 min read',
    href: '/portfolio',
  },
  {
    category: 'Founder · Letter',
    title: 'Founder Letter: Building for the Next Era',
    excerpt: 'Tarvico Founder & CEO Jeff Honforloco publishes the inaugural founder letter — outlining the vision, philosophy, and long-term ambitions behind Tarvico Inc.',
    date: 'Q4 2025',
    readTime: '8 min read',
    href: '/vision',
  },
]

// Newsroom (Meridian): a nameplate set like a front page, a featured spread,
// then the stories filed by date down an editorial column.
export default function NewsroomPage() {
  const [featured, ...rest] = news

  return (
    <>
      <header className="k-stage news-plate" aria-labelledby="page-title">
        <div className="k-wrap">
          <div className="news-plate-rule k-fade-in"><span className="k-mono">Tarvico Inc.</span><span className="k-mono">Company announcements and product updates.</span></div>
          <h1 id="page-title" className="news-plate-title k-lines"><span className="k-line"><span>Newsroom</span></span></h1>
          <svg className="news-plate-line" viewBox="0 0 100 2" preserveAspectRatio="none" aria-hidden="true" data-draw=""><path className="k-draw" pathLength={1} d="M0 1H100" /></svg>
        </div>
      </header>

      <section className="k-stage k-band--tight" aria-labelledby="news-featured">
        <div className="k-wrap">
          <Chapter n="01" label="Featured" />
          <h2 id="news-featured" className="k-sr">Featured</h2>
          <Link href={featured.href} className="news-feature" data-reveal="">
            <div className="news-feature-main">
              <p className="k-mono k-gold">{featured.category}</p>
              <h3>{featured.title}</h3>
              <p className="k-lede">{featured.excerpt}</p>
              <span className="k-link" style={{ marginTop: '1.4rem' }}>Read full story<span className="k-arrow" aria-hidden="true">↗</span></span>
            </div>
            <div className="news-feature-meta">
              <p className="k-mono">Publication details</p>
              <dl>
              {[
                { label: 'Date', value: featured.date },
                { label: 'Read time', value: featured.readTime },
                { label: 'Type', value: 'Company Announcement' },
                { label: 'Visibility', value: 'Public' },
              ].map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}
              </dl>
            </div>
          </Link>
        </div>
      </section>

      <section className="k-read k-seam k-band" aria-labelledby="news-all">
        <div className="k-wrap">
          <Chapter n="02" label="All stories" />
          <h2 id="news-all" className="k-h2" data-reveal="" style={{ marginBottom: 'clamp(2rem, 4vw, 3rem)' }}>All stories</h2>
          <ol className="news-list">
            {rest.map((item, i) => (
              <Reveal as="li" i={i} key={item.title}>
                <Link href={item.href}>
                  <span className="news-date k-mono">{item.date}</span>
                  <span className="news-body">
                    <span className="k-mono news-cat">{item.category}</span>
                    <span className="news-title">{item.title}</span>
                    <span className="news-excerpt">{item.excerpt}</span>
                  </span>
                  <span className="news-read k-mono">{item.readTime} <span aria-hidden="true">↗</span></span>
                </Link>
              </Reveal>
            ))}
          </ol>
          <div className="news-press" data-reveal="">
            <div>
              <p className="k-mono">Press &amp; media inquiries</p>
              <a href="mailto:press@tarvico.com">press@tarvico.com</a>
            </div>
            <p className="k-body">For media inquiries, interview requests, and press assets, contact our communications team directly.</p>
          </div>
        </div>
      </section>
    </>
  )
}
