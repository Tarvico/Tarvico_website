import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Our focus — SireIQ",
  description: "Tarvico Inc. is concentrating its current engineering, research and commercial resources on SireIQ, its sole publicly featured product.",
  keywords: ['Tarvico Inc.', 'SireIQ', "Our focus — SireIQ"],
  alternates: { canonical: 'https://www.tarvico.com/portfolio' },
  openGraph: { title: "Our focus — SireIQ | Tarvico Inc.", description: "Tarvico Inc. is concentrating its current engineering, research and commercial resources on SireIQ, its sole publicly featured product.", url: 'https://www.tarvico.com/portfolio', images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Tarvico Inc. official logo' }] },
  twitter: { card: 'summary_large_image', title: "Our focus — SireIQ | Tarvico Inc.", description: "Tarvico Inc. is concentrating its current engineering, research and commercial resources on SireIQ, its sole publicly featured product.", images: ['/og-image.png'] },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.tarvico.com' },
    { '@type': 'ListItem', position: 2, name: 'Our focus', item: 'https://www.tarvico.com/portfolio' },
  ],
}

const portfolioPageSchema = {
  '@context': 'https://schema.org', '@type': 'WebPage',
  '@id': 'https://www.tarvico.com/portfolio#webpage', url: 'https://www.tarvico.com/portfolio',
  name: "Our focus — SireIQ", description: "Tarvico Inc. is concentrating its current engineering, research and commercial resources on SireIQ, its sole publicly featured product.",
  isPartOf: { '@id': 'https://www.tarvico.com/#website' },
  about: { '@id': 'https://www.tarvico.com/#organization' },
  mainEntity: { '@type': 'SoftwareApplication', name: 'SireIQ', url: 'https://sireiq.com', applicationCategory: 'ProductivityApplication' },
  inLanguage: 'en-US',
}

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioPageSchema) }} />
      {children}
    </>
  )
}
