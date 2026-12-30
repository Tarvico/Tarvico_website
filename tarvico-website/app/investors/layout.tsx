import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Investor relations",
  description: "Corporate information and investor contact for privately held Tarvico Inc.: focused development of SireIQ, founder leadership and responsible growth.",
  keywords: ['Tarvico Inc.', 'SireIQ', "Investor relations"],
  alternates: { canonical: 'https://www.tarvico.com/investors' },
  openGraph: { title: "Investor relations | Tarvico Inc.", description: "Corporate information and investor contact for privately held Tarvico Inc.: focused development of SireIQ, founder leadership and responsible growth.", url: 'https://www.tarvico.com/investors', images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Tarvico Inc. official logo' }] },
  twitter: { card: 'summary_large_image', title: "Investor relations | Tarvico Inc.", description: "Corporate information and investor contact for privately held Tarvico Inc.: focused development of SireIQ, founder leadership and responsible growth.", images: ['/og-image.png'] },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.tarvico.com' },
    { '@type': 'ListItem', position: 2, name: 'Investor Relations', item: 'https://www.tarvico.com/investors' },
  ],
}

const investorPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': 'https://www.tarvico.com/investors#webpage',
  url: 'https://www.tarvico.com/investors',
  name: 'Tarvico Inc. — Investor Relations',
  description: 'Current SireIQ focus, corporate information and investor contact for privately held Tarvico Inc.',
  isPartOf: { '@id': 'https://www.tarvico.com/#website' },
  about: { '@id': 'https://www.tarvico.com/#organization' },
  inLanguage: 'en-US',
  speakable: {
    '@type': 'SpeakableSpecification',
    cssSelector: ['h1', 'h2', '[data-speakable]'],
  },
}

export default function InvestorsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(investorPageSchema) }} />
      {children}
    </>
  )
}
