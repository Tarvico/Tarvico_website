import type { ReactNode } from 'react'
import { Illuminate } from '@/components/ui'

// Meridian pull quote: serif, lit word by word as it crosses the viewport.
export default function Quote({ text, cite, center }: { text: string; cite?: ReactNode; center?: boolean }) {
  return (
    <figure className={`k-quote-figure${center ? ' k-quote-figure--center' : ''}`}>
      <span className="k-quote-mark" aria-hidden="true">“</span>
      <blockquote><Illuminate className="k-quote" text={text} /></blockquote>
      {cite && <figcaption className="k-quote-cite">{cite}</figcaption>}
    </figure>
  )
}
