import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Careers at Tarvico",
  description: "Learn about Tarvico’s working principles and areas of interest supporting SireIQ. Contact careers@tarvico.com to discuss opportunities; availability is confirmed directly.",
  keywords: ['Tarvico Inc.', 'SireIQ', "Careers at Tarvico"],
  alternates: { canonical: 'https://www.tarvico.com/careers' },
  openGraph: { title: "Careers at Tarvico | Tarvico Inc.", description: "Learn about Tarvico’s working principles and areas of interest supporting SireIQ. Contact careers@tarvico.com to discuss opportunities; availability is confirmed directly.", url: 'https://www.tarvico.com/careers', images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Tarvico Inc. official logo' }] },
  twitter: { card: 'summary_large_image', title: "Careers at Tarvico | Tarvico Inc.", description: "Learn about Tarvico’s working principles and areas of interest supporting SireIQ. Contact careers@tarvico.com to discuss opportunities; availability is confirmed directly.", images: ['/og-image.png'] },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.tarvico.com' },
    { '@type': 'ListItem', position: 2, name: 'Careers', item: 'https://www.tarvico.com/careers' },
  ],
}

const careersPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': 'https://www.tarvico.com/careers#webpage',
  url: 'https://www.tarvico.com/careers',
  name: 'Careers at Tarvico Inc.',
  description: 'Culture, mission, and the roles Tarvico Inc. hires for — a privately held U.S. technology company currently focused on SireIQ.',
  isPartOf: { '@id': 'https://www.tarvico.com/#website' },
  about: { '@id': 'https://www.tarvico.com/#organization' },
  inLanguage: 'en-US',
}

export default function CareersLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(careersPageSchema) }} />
      {children}
    </>
  )
}
