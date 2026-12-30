import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Research directions",
  description: "Explore Tarvico’s applied research directions for SireIQ, including reasoning, natural interaction, accessibility and responsible action. No papers published here yet.",
  keywords: ['Tarvico Inc.', 'SireIQ', "Research directions"],
  alternates: { canonical: 'https://www.tarvico.com/research' },
  openGraph: { title: "Research directions | Tarvico Inc.", description: "Explore Tarvico’s applied research directions for SireIQ, including reasoning, natural interaction, accessibility and responsible action. No papers published here yet.", url: 'https://www.tarvico.com/research', images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Tarvico Inc. official logo' }] },
  twitter: { card: 'summary_large_image', title: "Research directions | Tarvico Inc.", description: "Explore Tarvico’s applied research directions for SireIQ, including reasoning, natural interaction, accessibility and responsible action. No papers published here yet.", images: ['/og-image.png'] },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.tarvico.com' },
    { '@type': 'ListItem', position: 2, name: 'Research', item: 'https://www.tarvico.com/research' },
  ],
}

const collectionSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': 'https://www.tarvico.com/research#webpage',
  url: 'https://www.tarvico.com/research',
  name: 'Research directions — Tarvico Inc.',
  description: 'Applied research directions supporting SireIQ. No research papers are published here yet.',
  isPartOf: { '@id': 'https://www.tarvico.com/#website' },
  about: { '@id': 'https://www.tarvico.com/#organization' },
  inLanguage: 'en-US',
}

export default function ResearchLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
      {children}
    </>
  )
}
