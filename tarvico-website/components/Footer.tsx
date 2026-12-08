import Link from 'next/link'
import BrandWordmark from '@/components/BrandWordmark'
import KeystoneMark from '@/components/keystone/KeystoneMark'
import { Button } from '@/components/ui'
import NextChapter from '@/components/NextChapter'
import FooterInception from '@/components/FooterInception'

// The footer is the final scene of every page: the mark is drawn in light above
// a horizon on the always-dark stage, then the index of the company follows.

const cols = [
  { title: 'Company', links: [
    { href: '/about', label: 'About Tarvico' },
    { href: '/founder', label: 'Founder' },
    { href: '/vision', label: 'Vision' },
    { href: '/careers', label: 'Careers' },
  ] },
  { title: 'Products', links: [
    { href: '/products', label: 'Products' },
    { href: '/vytre', label: 'Vytre AWOS' },
    { href: '/maeyen', label: 'Maeyen' },
    { href: '/portfolio', label: 'Portfolio' },
  ] },
  { title: 'Resources', links: [
    { href: '/engineering', label: 'Engineering' },
    { href: '/research', label: 'Research' },
    { href: '/newsroom', label: 'Newsroom' },
  ] },
  { title: 'Investors', links: [
    { href: '/investors', label: 'Investor Relations' },
    { href: 'mailto:info@tarvico.com', label: 'info@tarvico.com' },
    { href: '/contact', label: 'Contact' },
  ] },
]

const socials = [
  { href: 'https://www.facebook.com/tarvicoinc', label: 'Facebook', d: 'M24 12.073C24 5.41 18.627 0 12 0S0 5.41 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047v-2.66c0-3.025 1.792-4.697 4.533-4.697 1.313 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.886v2.265h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z' },
  { href: 'https://www.tiktok.com/@tarvicoinc', label: 'TikTok', d: 'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z' },
  { href: 'https://x.com/tarvicoinc', label: 'X', d: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.261 5.635 5.903-5.635zm-1.161 17.52h1.833L7.084 4.126H5.117z' },
  { href: 'https://github.com/Tarvico', label: 'GitHub', d: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12' },
]

export default function Footer() {
  return (
    <footer className="k-finale k-stage">
      <NextChapter />
      <div className="k-finale-scene">
        <svg className="k-finale-art" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <pattern id="finale-lattice" width="80" height="138.56" patternUnits="userSpaceOnUse">
              <path d="M0 0h80M0 69.28h80M0 138.56h80M0 0l40 69.28L80 0M0 138.56l40-69.28 40 69.28" fill="none" className="k-finale-lattice" />
            </pattern>
            <radialGradient id="finale-glow" cx="50%" cy="100%" r="60%">
              <stop offset="0" stopColor="rgba(201,164,71,.22)" /><stop offset="1" stopColor="rgba(201,164,71,0)" />
            </radialGradient>
            <linearGradient id="finale-fade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" className="k-finale-fade-stop" /><stop offset=".35" className="k-finale-fade-stop" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="1600" height="900" fill="url(#finale-lattice)" />
          <rect width="1600" height="900" fill="url(#finale-glow)" />
          <rect width="1600" height="900" fill="url(#finale-fade)" />
          <line className="k-finale-horizon" x1="0" x2="1600" y1="742" y2="742" stroke="url(#finale-line)" />
          <linearGradient id="finale-line" x1="0" x2="1600" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#c9a447" stopOpacity="0" /><stop offset=".5" stopColor="#e3c479" /><stop offset="1" stopColor="#c9a447" stopOpacity="0" />
          </linearGradient>
        </svg>
        <div data-draw="" className="k-finale-mark"><KeystoneMark variant="outline" /></div>
        <p className="k-eyebrow" data-reveal="">Tarvico Inc.</p>
        <p className="k-finale-title" data-reveal="" style={{ ['--i' as string]: 1 }}>Build what comes next.</p>
        <div className="k-actions" data-reveal="" style={{ ['--i' as string]: 2, justifyContent: 'center', marginTop: '2.4rem' }}>
          <Button href="/contact" variant="primary" magnetic>Start a conversation</Button>
          <Button href="/investors" magnetic>Investor relations</Button>
        </div>
      </div>

      <div className="k-wrap">
        <div className="k-footer-grid">
          <div>
            <div style={{ width: 150, marginBottom: '1.4rem' }}><BrandWordmark footer /></div>
            <p className="k-body" style={{ fontSize: '.88rem', maxWidth: '34ch' }}>
              A privately held U.S. technology company building artificial intelligence, digital platforms, and emerging technology businesses for global markets.
            </p>
            <address style={{ fontStyle: 'normal', marginTop: '1.6rem', color: 'var(--text-2)', fontSize: '.84rem', lineHeight: 1.7 }}>
              <span className="k-mono" style={{ display: 'block', color: 'var(--text-3)', marginBottom: '.5rem' }}>Registered office</span>
              Tarvico Inc.<br />8 The Green, #5275<br />Dover, DE 19901, United States<br />
              <a href="tel:+13024396442" style={{ color: 'var(--text)' }}>+1 (302) 439-6442</a>
            </address>
            <p className="k-maturity" style={{ marginTop: '1.4rem' }}>Incorporated in Delaware, USA</p>
            <div className="k-social">
              {socials.map(({ href, label, d }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                  <svg viewBox="0 0 24 24" width={14} height={14} fill="currentColor" aria-hidden="true"><path d={d} /></svg>
                </a>
              ))}
            </div>
            <FooterInception />
          </div>
          {cols.map(col => (
            <div key={col.title}>
              <h2>{col.title}</h2>
              <ul>
                {col.links.map(link => (
                  <li key={link.label}>
                    {link.href.startsWith('mailto:') ? <a href={link.href}>{link.label}</a> : <Link href={link.href}>{link.label}</Link>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="k-legal-row">
          <span>© {new Date().getFullYear()} Tarvico Inc. Delaware, United States. All rights reserved.</span>
          <nav aria-label="Legal">
            <Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/legal">Legal</Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
