'use client'

// The closing gesture of every page: one large link to the next chapter of
// the Tarvico story, so the visit reads as a sequence rather than a menu.
// Rendered on the server for every static route (usePathname is known at
// export time), so it is plain HTML and works without JavaScript.

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const CHAPTERS: Record<string, { href: string; title: string; kicker: string }> = {
  '/': { href: '/products', title: 'Products', kicker: 'What Tarvico builds and operates today.' },
  '/products': { href: '/vytre', title: 'Vytre AWOS', kicker: 'The AI Workforce Operating System, in public beta.' },
  '/vytre': { href: '/maeyen', title: 'Maeyen', kicker: 'Commerce trust infrastructure for Africa, in development.' },
  '/maeyen': { href: '/portfolio', title: 'Portfolio', kicker: 'Every venture, at its true stage.' },
  '/portfolio': { href: '/vision', title: 'Our vision', kicker: 'AI infrastructure, energy and intelligent mobility.' },
  '/vision': { href: '/founder', title: 'The founder', kicker: 'Jeff Honforloco, Founder and Chief Executive Officer.' },
  '/founder': { href: '/about', title: 'About Tarvico', kicker: 'Mission, leadership and corporate structure.' },
  '/about': { href: '/investors', title: 'Investor relations', kicker: 'Operating progress and investor contact.' },
  '/investors': { href: '/contact', title: 'Contact', kicker: 'Investor, business, press and career inquiries.' },
  '/careers': { href: '/contact', title: 'Contact', kicker: 'Send your background and what you would like to build.' },
  '/newsroom': { href: '/research', title: 'Research', kicker: 'Research and publications on AI, software and commerce.' },
  '/research': { href: '/engineering', title: 'Engineering', kicker: 'System design, reliability and security.' },
  '/engineering': { href: '/careers', title: 'Careers', kicker: 'The roles Tarvico builds around.' },
  '/contact': { href: '/', title: 'Tarvico', kicker: 'Back to the beginning.' },
  '/legal': { href: '/privacy', title: 'Privacy policy', kicker: 'How Tarvico handles visitor information.' },
  '/privacy': { href: '/terms', title: 'Terms of use', kicker: 'The terms that govern tarvico.com.' },
  '/terms': { href: '/legal', title: 'Legal disclosures', kicker: 'Regulatory and governance information.' },
}

export default function NextChapter() {
  const next = CHAPTERS[usePathname() ?? '']
  if (!next) return null
  return (
    <nav className="k-next" aria-label="Next page">
      <Link href={next.href} className="k-next-link">
        <span className="k-next-index">Continue</span>
        <span className="k-next-title">{next.title}<span className="k-next-kicker">{next.kicker}</span></span>
        <span className="k-next-arrow" aria-hidden="true">
          <svg viewBox="0 0 48 42" fill="none"><path className="k-next-tri" d="M24 1.5 46.5 40.5h-45Z" /><path className="k-next-chev" d="M17 31h13m-4-4 4 4-4 4" /></svg>
        </span>
      </Link>
    </nav>
  )
}
