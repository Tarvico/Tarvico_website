import KeystoneMark from '@/components/keystone/KeystoneMark'

type Section = { title: string; content: { subtitle: string; body: string }[] }

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

// Legal documents: a short stage masthead, then the reading environment with
// a sticky contents column. Reading first: no entrance motion on the text.
export default function LegalDocument({ title, updated, summary, sections }: {
  title: string; updated: string; summary: string; sections: Section[]
}) {
  const year = new Date().getFullYear()
  return (
    <>
      <header className="k-stage legal-hero" aria-labelledby="page-title">
        <div className="k-wrap legal-hero-inner">
          <div>
            <p className="k-eyebrow k-fade-in">Last updated · {updated}</p>
            <h1 id="page-title" className="k-h1 k-lines"><span className="k-line"><span>{title}</span></span></h1>
            <p className="k-lede k-fade-in" style={{ ['--i' as string]: 2 }}>{summary}</p>
          </div>
          <div className="legal-hero-mark" aria-hidden="true"><KeystoneMark variant="outline" draw /></div>
        </div>
      </header>

      <div className="k-read legal-body">
        <div className="k-wrap legal-grid">
          <nav className="legal-toc" aria-label="Contents">
            <p className="k-mono">Contents</p>
            <ol>
              {sections.map((s, i) => (
                <li key={s.title}><a href={`#${slug(s.title)}`}><span className="k-index">{String(i + 1).padStart(2, '0')}</span>{s.title}</a></li>
              ))}
            </ol>
          </nav>
          <div className="legal-text">
            {sections.map((section, i) => (
              <section key={section.title} id={slug(section.title)} aria-labelledby={`${slug(section.title)}-h`}>
                <h2 id={`${slug(section.title)}-h`}><span className="k-index">{String(i + 1).padStart(2, '0')}</span>{section.title}</h2>
                {section.content.map(item => (
                  <div key={item.subtitle} className="legal-item">
                    <h3>{item.subtitle}</h3>
                    <p>{item.body.replace('{year}', String(year))}</p>
                  </div>
                ))}
              </section>
            ))}
            <p className="legal-foot">© {year} Tarvico Inc. — Delaware, United States. All rights reserved.</p>
          </div>
        </div>
      </div>
    </>
  )
}
