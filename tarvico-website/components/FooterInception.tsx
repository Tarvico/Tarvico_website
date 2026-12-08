'use client'

// NVIDIA Inception membership in the global footer. The homepage carries a
// dedicated section just above the footer, so the footer omits it there to
// avoid showing the badge twice in a row. usePathname is known at export time,
// so every route ships this as plain HTML.

import { usePathname } from 'next/navigation'
import InceptionBadge, { INCEPTION_URL } from '@/components/InceptionBadge'

export default function FooterInception() {
  if (usePathname() === '/') return null
  return (
    <a className="footer-inception" href={INCEPTION_URL} target="_blank" rel="noopener noreferrer">
      <InceptionBadge decorative />
      <span>Member of NVIDIA Inception<span aria-hidden="true"> ↗</span><span className="k-sr"> (opens in a new tab)</span></span>
    </a>
  )
}
