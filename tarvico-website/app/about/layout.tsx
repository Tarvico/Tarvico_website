import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "About Tarvico Inc.",
  description: "Meet Tarvico Inc., a privately held U.S. technology company incorporated in Delaware, led by Jeff Honforloco and currently focused on SireIQ.",
  keywords: ['Tarvico Inc.', 'SireIQ', "About Tarvico Inc."],
  alternates: { canonical: 'https://www.tarvico.com/about' },
  openGraph: { title: "About Tarvico Inc. | Tarvico Inc.", description: "Meet Tarvico Inc., a privately held U.S. technology company incorporated in Delaware, led by Jeff Honforloco and currently focused on SireIQ.", url: 'https://www.tarvico.com/about', images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Tarvico Inc. official logo' }] },
  twitter: { card: 'summary_large_image', title: "About Tarvico Inc. | Tarvico Inc.", description: "Meet Tarvico Inc., a privately held U.S. technology company incorporated in Delaware, led by Jeff Honforloco and currently focused on SireIQ.", images: ['/og-image.png'] },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.tarvico.com' },
    { '@type': 'ListItem', position: 2, name: 'About', item: 'https://www.tarvico.com/about' },
  ],
}

const aboutPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  '@id': 'https://www.tarvico.com/about#webpage',
  url: 'https://www.tarvico.com/about',
  name: 'About Tarvico Inc.',
  description: 'The founding story, corporate structure, leadership, and operating philosophy of Tarvico Inc. — a privately held U.S. technology company.',
  isPartOf: { '@id': 'https://www.tarvico.com/#website' },
  about: { '@id': 'https://www.tarvico.com/#organization' },
  inLanguage: 'en-US',
}

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }} />
      {children}
    </>
  )
}
