import { heroSerifItalic } from '@/lib/fonts'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Newsroom — Tarvico Inc. | Latest News & Announcements',
  description:
    'Latest news, announcements, and press coverage from Tarvico Inc. — portfolio milestones, product launches, company updates, and press releases from a privately held U.S. technology company. Press contact: press@tarvico.com.',
  keywords: [
    'Tarvico news',
    'Tarvico newsroom',
    'Tarvico press releases',
    'AI company news 2026',
    'Vytre AWOS announcement',
    'U.S. technology company updates',
    'Tarvico announcements',
    'AI startup news',
    'press@tarvico.com',
  ],
  openGraph: {
    title: 'Newsroom — Tarvico Inc. | Latest News & Announcements',
    description:
      'Latest news, announcements, and press coverage from Tarvico Inc. — portfolio milestones, product launches, and company updates. Press contact: press@tarvico.com.',
    url: 'https://www.tarvico.com/newsroom',
    images: [
      {
        url: 'https://www.tarvico.com/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Tarvico Inc. logo, white chevron and gold triangle on black',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tarvico Inc. Newsroom',
    description:
      'Latest news, portfolio milestones, and company announcements from Tarvico Inc. Press: press@tarvico.com.',
    images: ['https://www.tarvico.com/og-image.png'],
  },
  alternates: {
    canonical: 'https://www.tarvico.com/newsroom',
  },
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
