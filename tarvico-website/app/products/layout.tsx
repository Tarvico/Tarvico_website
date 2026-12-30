import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "SireIQ — Tarvico’s flagship platform",
  description: "Explore SireIQ, Tarvico’s flagship AI platform for understanding, research, creation and planning. Capabilities are released progressively.",
  keywords: ['Tarvico Inc.', 'SireIQ', "SireIQ — Tarvico’s flagship platform"],
  alternates: { canonical: 'https://www.tarvico.com/products' },
  openGraph: { title: "SireIQ — Tarvico’s flagship platform | Tarvico Inc.", description: "Explore SireIQ, Tarvico’s flagship AI platform for understanding, research, creation and planning. Capabilities are released progressively.", url: 'https://www.tarvico.com/products', images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Tarvico Inc. official logo' }] },
  twitter: { card: 'summary_large_image', title: "SireIQ — Tarvico’s flagship platform | Tarvico Inc.", description: "Explore SireIQ, Tarvico’s flagship AI platform for understanding, research, creation and planning. Capabilities are released progressively.", images: ['/og-image.png'] },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.tarvico.com' },
    { '@type': 'ListItem', position: 2, name: 'Products', item: 'https://www.tarvico.com/products' },
  ],
}

const collectionSchema = {
  '@context': 'https://schema.org', '@type': 'WebPage',
  '@id': 'https://www.tarvico.com/products#webpage', url: 'https://www.tarvico.com/products',
  name: "SireIQ — Tarvico’s flagship platform", description: "Explore SireIQ, Tarvico’s flagship AI platform for understanding, research, creation and planning. Capabilities are released progressively.",
  isPartOf: { '@id': 'https://www.tarvico.com/#website' },
  about: { '@id': 'https://www.tarvico.com/#organization' },
  mainEntity: { '@type': 'SoftwareApplication', name: 'SireIQ', url: 'https://sireiq.com', applicationCategory: 'ProductivityApplication' },
  inLanguage: 'en-US',
}

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
      {children}
    </>
  )
}
