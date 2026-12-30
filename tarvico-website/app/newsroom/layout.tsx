import { heroSerifItalic } from '@/lib/fonts'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Newsroom",
  description: "Company information from Tarvico Inc., including NVIDIA Inception membership, its current SireIQ focus and corporate contact for press inquiries.",
  keywords: ['Tarvico Inc.', 'SireIQ', "Newsroom"],
  alternates: { canonical: 'https://www.tarvico.com/newsroom' },
  openGraph: { title: "Newsroom | Tarvico Inc.", description: "Company information from Tarvico Inc., including NVIDIA Inception membership, its current SireIQ focus and corporate contact for press inquiries.", url: 'https://www.tarvico.com/newsroom', images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Tarvico Inc. official logo' }] },
  twitter: { card: 'summary_large_image', title: "Newsroom | Tarvico Inc.", description: "Company information from Tarvico Inc., including NVIDIA Inception membership, its current SireIQ focus and corporate contact for press inquiries.", images: ['/og-image.png'] },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.tarvico.com' },
    { '@type': 'ListItem', position: 2, name: 'Newsroom', item: 'https://www.tarvico.com/newsroom' },
  ],
}

const newsroomPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  '@id': 'https://www.tarvico.com/newsroom#webpage',
  url: 'https://www.tarvico.com/newsroom',
  name: 'Tarvico Inc. Newsroom',
  description: 'News, announcements, and press releases from Tarvico Inc. — a privately held U.S. technology company.',
  publisher: { '@id': 'https://www.tarvico.com/#organization' },
  isPartOf: { '@id': 'https://www.tarvico.com/#website' },
  inLanguage: 'en-US',
}

export default function NewsroomLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(newsroomPageSchema) }} />
      <div className={heroSerifItalic.variable} style={{ display: 'contents' }}>{children}</div>
    </>
  )
}
