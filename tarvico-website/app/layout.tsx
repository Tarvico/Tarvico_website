import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import './signature.css'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import MotionRuntime from '@/components/motion/MotionRuntime'
import { motionBootstrap } from '@/lib/motion'
import { appearanceBootstrap } from '@/lib/appearance'

// TARVICO Signature · four families, five files, all SIL Open Font License 1.1
// (licences in app/fonts/*-OFL.txt). Each has one job:
//   architecture  Big Shoulders      page titles, venture names, the home statement (capitals)
//   statement     Schibsted Grotesk  headings in sentence case, running text, interface
//   editorial     Newsreader         long-form reading, quotes, the company thesis
//   register      Anybody            maturity, figures, dates, labels (width axis, tabular)
// Display, text and register faces are preloaded: every hero uses all three.
// Newsreader loads after first paint (html.fonts-late), except on /vision,
// /founder and /newsroom, which preload it for their mastheads (lib/fonts*.ts).
const display = localFont({
  src: './fonts/big-shoulders-latin-var.woff2',
  weight: '300 800',
  display: 'swap',
  variable: '--font-architecture',
})

const body = localFont({
  src: './fonts/schibsted-grotesk-latin-var.woff2',
  weight: '400 800',
  display: 'swap',
  variable: '--font-statement',
})

const register = localFont({
  src: './fonts/anybody-latin-var.woff2',
  weight: '300 800',
  display: 'swap',
  preload: true,
  variable: '--font-register',
  declarations: [{ prop: 'font-stretch', value: '50% 150%' }],
})

const serif = localFont({
  src: [
    { path: './fonts/newsreader-latin-var-normal.woff2', weight: '300 600', style: 'normal' },
    { path: './fonts/newsreader-latin-var-italic.woff2', weight: '300 600', style: 'italic' },
  ],
  display: 'swap',
  preload: false,
  variable: '--font-editorial',
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#070707',
}

const homeTitle = 'Tarvico Inc. | Technology for a Connected Future'
const homeDescription = 'Tarvico Inc. is a privately held U.S. technology company building and developing technology products across artificial intelligence, software, and emerging technology sectors.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.tarvico.com'),
  title: {
    default: homeTitle,
    template: '%s | Tarvico Inc.',
  },
  description: homeDescription,
  keywords: [
    'Tarvico',
    'Tarvico Inc.',
    'privately held U.S. technology company',
    'U.S. technology company',
    'AI-native companies',
    'Vytre AWOS',
    'AI Workforce Operating System',
    'SireIQ',
    'SEOAgentPro',
    'Maeyen',
    'Racym',
    'commerce trust network',
    'creative talent network',
    'software products',
    'technology portfolio',
    'Jeff Honforloco',
    'AI product portfolio',
    'AI infrastructure',
    'enterprise AI software',
    'AI company portfolio',
    'Delaware technology company',
  ],
  authors: [{ name: 'Jeff Honforloco', url: 'https://www.tarvico.com' }],
  creator: 'Tarvico Inc.',
  publisher: 'Tarvico Inc.',
  category: 'Technology',
  classification: 'Technology Company',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/logo-icon.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    other: [
      { rel: 'mask-icon', url: '/logo-icon.png', color: '#101B2A' },
    ],
  },
  manifest: '/manifest.webmanifest',
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.tarvico.com',
    siteName: 'Tarvico Inc.',
    title: homeTitle,
    description: homeDescription,
    images: [
      {
        url: '/og-image.png',
        secureUrl: 'https://www.tarvico.com/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Tarvico Inc. logo, white chevron and gold triangle on black',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@tarvicoinc',
    creator: '@tarvicoinc',
    title: homeTitle,
    description: homeDescription,
    images: [
      {
        url: 'https://www.tarvico.com/og-image.png',
        alt: 'Tarvico Inc. logo, white chevron and gold triangle on black',
      },
    ],
  },
  alternates: {
    canonical: 'https://www.tarvico.com',
    languages: {
      'en-US': 'https://www.tarvico.com',
    },
  },
  verification: {
    google: 'jQeeSN9bYApYMV3WoeseoMXsY4ZLszdTgaHo7mHaQ5M',
  },
  other: {
    'msapplication-TileColor': '#101B2A',
    'msapplication-TileImage': '/logo-icon.png',
    'mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'black-translucent',
    'apple-mobile-web-app-title': 'Tarvico',
    'application-name': 'Tarvico Inc.',
    'format-detection': 'telephone=no',
  },
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://www.tarvico.com/#organization',
  name: 'Tarvico Inc.',
  alternateName: ['Tarvico', 'Tarvico Inc'],
  legalName: 'Tarvico Inc.',
  description:
    'A privately held U.S. technology company, incorporated in Delaware, that builds and operates artificial intelligence, digital platforms, and emerging technology businesses — with a long-term vision spanning global technology, intelligent mobility, computing infrastructure, and sustainable energy.',
  url: 'https://www.tarvico.com',
  logo: {
    '@type': 'ImageObject',
    '@id': 'https://www.tarvico.com/#logo',
    url: 'https://www.tarvico.com/logo-icon.png',
    contentUrl: 'https://www.tarvico.com/logo-icon.png',
    width: 512,
    height: 512,
    caption: 'Tarvico Inc. logo, white chevron and gold triangle on black',
  },
  image: [
    {
      '@type': 'ImageObject',
      url: 'https://www.tarvico.com/logo-icon.png',
      width: 512,
      height: 512,
    },
    {
      '@type': 'ImageObject',
      url: 'https://www.tarvico.com/og-image.png',
      width: 1200,
      height: 630,
    },
  ],
  foundingDate: '2026',
  founder: {
    '@type': 'Person',
    '@id': 'https://www.tarvico.com/#founder',
    name: 'Jeff Honforloco',
    jobTitle: 'Founder & Chief Executive Officer',
    worksFor: { '@id': 'https://www.tarvico.com/#organization' },
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: '8 The Green, #5275',
    addressLocality: 'Dover',
    addressRegion: 'DE',
    postalCode: '19901',
    addressCountry: 'US',
  },
  telephone: '+1-302-439-6442',
  email: 'hello@tarvico.com',
  areaServed: 'Worldwide',
  knowsAbout: [
    'Artificial Intelligence',
    'Enterprise Software',
    'AI Workforce Infrastructure',
    'Technology Portfolio Strategy',
    'AI Product Development',
    'Developer Tools',
    'AI Content Creation',
    'AI-native SaaS',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Tarvico Products',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'SoftwareApplication',
          name: 'Vytre AWOS',
          description: 'AI Workforce Operating System — enterprise control plane for autonomous AI workforce deployment and coordination.',
          url: 'https://www.vytre.com',
          applicationCategory: 'BusinessApplication',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'SoftwareApplication',
          name: 'SireIQ',
          description: 'Intelligent assistant for chat, content creation, and workflow automation.',
          url: 'https://www.sireiq.com',
          applicationCategory: 'ProductivityApplication',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'SoftwareApplication',
          name: 'SEOAgentPro',
          description: 'Autonomous SEO intelligence platform for content strategy and optimization.',
          url: 'https://www.seoagentpro.com',
          applicationCategory: 'BusinessApplication',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'WebApplication',
          name: 'Maeyen',
          description: 'A commerce trust network for Africa, starting from Nigeria — built to solve the biggest problem in African online commerce: trust between buyers and sellers.',
          url: 'https://www.maeyen.com',
          applicationCategory: 'BusinessApplication',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'WebApplication',
          name: 'Racym',
          description: 'A verified creative talent network that matches brands and agencies to pre-vetted talent based on what they have actually delivered, not their follower count.',
          url: 'https://www.racym.com',
          applicationCategory: 'BusinessApplication',
        },
      },
    ],
  },
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      telephone: '+1-302-439-6442',
      email: 'hello@tarvico.com',
      areaServed: 'Worldwide',
      availableLanguage: 'English',
    },
    {
      '@type': 'ContactPoint',
      contactType: 'investor relations',
      telephone: '+1-302-439-6442',
      email: 'info@tarvico.com',
      availableLanguage: 'English',
    },
    {
      '@type': 'ContactPoint',
      contactType: 'press',
      telephone: '+1-302-439-6442',
      email: 'press@tarvico.com',
      availableLanguage: 'English',
    },
  ],
  sameAs: [
    'https://www.tarvico.com',
    'https://twitter.com/tarvicoinc',
    'https://x.com/tarvicoinc',
    'https://www.facebook.com/tarvicoinc',
    'https://www.tiktok.com/@tarvicoinc',
    'https://github.com/Tarvico',
    'https://www.linkedin.com/company/tarvico',
    'https://www.crunchbase.com/organization/tarvico',
  ],
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://www.tarvico.com/#website',
  url: 'https://www.tarvico.com',
  name: 'Tarvico Inc.',
  alternateName: 'Tarvico',
  description: 'A privately held U.S. technology company building artificial intelligence, digital platforms, and emerging technology businesses for global markets.',
  publisher: {
    '@id': 'https://www.tarvico.com/#organization',
  },
  inLanguage: 'en-US',
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: 'https://www.tarvico.com/?q={search_term_string}',
    },
    'query-input': 'required name=search_term_string',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${body.variable} ${register.variable} ${serif.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: appearanceBootstrap + motionBootstrap }} />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="512x512" href="/logo-icon.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <meta name="msapplication-TileImage" content="/logo-icon.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body>
        <Nav />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <Footer />
        <MotionRuntime />
      </body>
    </html>
  )
}
