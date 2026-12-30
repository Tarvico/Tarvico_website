import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Archived product information",
  description: "This archived product page is no longer actively featured. Learn about Tarvico\u2019s present focus on the SireIQ platform.",
  robots: { index: false, follow: true },
  alternates: { canonical: 'https://www.tarvico.com/maeyen' },
  openGraph: { images: ['/og-image.png'], title: 'Current product focus | Tarvico Inc.', description: 'Explore SireIQ, Tarvico’s flagship platform.', url: 'https://www.tarvico.com/maeyen' },
  twitter: { card: 'summary_large_image', images: ['/og-image.png'], title: 'Current product focus | Tarvico Inc.', description: 'Explore SireIQ, Tarvico’s flagship platform.' },
}

export default function ArchiveLayout({ children }: { children: React.ReactNode }) {
  return children
}
