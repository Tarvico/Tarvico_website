import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Engineering at Tarvico",
  description: "Engineering principles supporting SireIQ: useful intelligence, software architecture, reliability, security and careful verification.",
  keywords: ['Tarvico Inc.', 'SireIQ', "Engineering at Tarvico"],
  alternates: { canonical: 'https://www.tarvico.com/engineering' },
  openGraph: { title: "Engineering at Tarvico | Tarvico Inc.", description: "Engineering principles supporting SireIQ: useful intelligence, software architecture, reliability, security and careful verification.", url: 'https://www.tarvico.com/engineering', images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Tarvico Inc. official logo' }] },
  twitter: { card: 'summary_large_image', title: "Engineering at Tarvico | Tarvico Inc.", description: "Engineering principles supporting SireIQ: useful intelligence, software architecture, reliability, security and careful verification.", images: ['/og-image.png'] },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.tarvico.com' },
    { '@type': 'ListItem', position: 2, name: 'Engineering', item: 'https://www.tarvico.com/engineering' },
  ],
}

const blogSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': 'https://www.tarvico.com/engineering#blog',
  url: 'https://www.tarvico.com/engineering',
  name: 'Tarvico Engineering',
  description: 'Engineering principles supporting SireIQ: reliability, security and careful verification.',
  publisher: { '@id': 'https://www.tarvico.com/#organization' },
  inLanguage: 'en-US',
  about: ['Artificial Intelligence', 'Agent Systems', 'Infrastructure', 'Cloud Architecture', 'Security', 'Backend Engineering'],
}

export default function EngineeringLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }} />
      {children}
    </>
  )
}
