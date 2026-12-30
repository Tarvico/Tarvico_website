import Link from 'next/link'
import InceptionBadge from '@/components/InceptionBadge'
import { Chapter, Reveal } from '@/components/ui'

const updates = [
  { title: 'Our current focus: SireIQ', category: 'Company focus', excerpt: 'Tarvico is concentrating its engineering, research and commercial resources on SireIQ. Learn how the company and product fit together.', href: '/portfolio' },
  { title: 'Explore the SireIQ platform', category: 'Product information', excerpt: 'See our product overview, an illustrative demonstration and clear distinctions between current availability and platform direction.', href: '/products' },
  { title: 'Meet our founder', category: 'Leadership', excerpt: 'Jeff Honforloco’s background and approach to building Tarvico.', href: '/founder' },
]
export default function NewsroomPage() {
  return <>
    <header className="k-stage news-plate" aria-labelledby="page-title"><div className="k-wrap"><div className="news-plate-rule k-fade-in"><span className="k-mono">Tarvico Inc.</span><span className="k-mono">Company information and updates</span></div><h1 id="page-title" className="news-plate-title k-lines"><span className="k-line"><span>Newsroom</span></span></h1></div></header>
    <section className="k-stage k-band" aria-labelledby="news-membership"><div className="k-wrap about-ecosystem"><div><Chapter n="01" label="November 2026 · Company" /><h2 id="news-membership" className="k-h2">Member of NVIDIA Inception</h2><p className="k-body">Tarvico Inc. was accepted into NVIDIA Inception, a global program supporting technology startups. Membership does not imply investment, endorsement, a commercial partnership or hosted computing entitlements.</p></div><InceptionBadge /></div></section>
    <section className="k-read k-band" aria-labelledby="news-updates"><div className="k-wrap"><Chapter n="02" label="From Tarvico" /><h2 id="news-updates" className="k-h2">Company and product information</h2><p className="k-body">These links lead to current company pages, not separate press releases or published research papers.</p><ol className="news-list">{updates.map((item,i)=><Reveal as="li" i={i} key={item.title}><Link href={item.href}><span className="news-date k-mono">{item.category}</span><span className="news-body"><span className="news-title">{item.title}</span><span className="news-excerpt">{item.excerpt}</span></span><span className="news-read k-mono">Explore <span aria-hidden="true">↗</span></span></Link></Reveal>)}</ol><div className="news-press"><div><p className="k-mono">Press inquiries</p><a href="mailto:press@tarvico.com">press@tarvico.com</a></div><p className="k-body">Contact Tarvico for media inquiries and corporate information.</p></div></div></section>
  </>
}
