import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Earlier product information",
  description: "This earlier product page is no longer actively featured. Explore SireIQ, Tarvico\u2019s current development and commercial focus.",
  robots: { index: false, follow: true },
  alternates: { canonical: 'https://www.tarvico.com/vytre' },
  openGraph: { images: ['/og-image.png'], title: 'Current product focus | Tarvico Inc.', description: 'Explore SireIQ, Tarvico’s flagship platform.', url: 'https://www.tarvico.com/vytre' },
  twitter: { card: 'summary_large_image', images: ['/og-image.png'], title: 'Current product focus | Tarvico Inc.', description: 'Explore SireIQ, Tarvico’s flagship platform.' },
}

export default function ArchiveLayout({ children }: { children: React.ReactNode }) {
  return children
}
