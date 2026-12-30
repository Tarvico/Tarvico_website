import { heroSerifBoth } from '@/lib/fonts-founder'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Jeff Honforloco — Founder & CEO",
  description: "Jeff Honforloco leads Tarvico Inc. and its current focus on SireIQ. Explore the founder’s background in photography and self-taught technology development.",
  keywords: ['Tarvico Inc.', 'SireIQ', "Jeff Honforloco — Founder & CEO"],
  alternates: { canonical: 'https://www.tarvico.com/founder' },
  openGraph: { title: "Jeff Honforloco — Founder & CEO | Tarvico Inc.", description: "Jeff Honforloco leads Tarvico Inc. and its current focus on SireIQ. Explore the founder’s background in photography and self-taught technology development.", url: 'https://www.tarvico.com/founder', images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Tarvico Inc. official logo' }] },
  twitter: { card: 'summary_large_image', title: "Jeff Honforloco — Founder & CEO | Tarvico Inc.", description: "Jeff Honforloco leads Tarvico Inc. and its current focus on SireIQ. Explore the founder’s background in photography and self-taught technology development.", images: ['/og-image.png'] },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.tarvico.com' },
    { '@type': 'ListItem', position: 2, name: 'Founder', item: 'https://www.tarvico.com/founder' },
  ],
}

const founderSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': 'https://www.tarvico.com/#founder',
  name: 'Jeff Honforloco',
  jobTitle: 'Founder & Chief Executive Officer',
  description:
    'Founder and CEO of Tarvico Inc. A self-taught builder and former professional photographer, he leads vision, strategy, and product direction with a current focus on SireIQ.',
  worksFor: { '@id': 'https://www.tarvico.com/#organization' },
  url: 'https://www.tarvico.com/founder',
  knowsAbout: [
    'Artificial Intelligence',
    'Enterprise Software',
    'Accessible technology',
    'Product development',
    'Product Strategy',
    'Long-Term Company Building',
  ],
  sameAs: ['https://x.com/tarvicoinc'],
}

const profilePageSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  '@id': 'https://www.tarvico.com/founder#webpage',
  url: 'https://www.tarvico.com/founder',
  name: 'Jeff Honforloco — Founder & CEO of Tarvico Inc.',
  description: 'Profile of Jeff Honforloco, founder and CEO of Tarvico Inc.',
  isPartOf: { '@id': 'https://www.tarvico.com/#website' },
  about: { '@id': 'https://www.tarvico.com/#founder' },
  mainEntity: { '@id': 'https://www.tarvico.com/#founder' },
  inLanguage: 'en-US',
}

export default function FounderLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(founderSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageSchema) }} />
      <div className={`${heroSerifBoth.variable} k-serif-scope`} style={{ display: 'contents' }}>{children}</div>
    </>
  )
}
