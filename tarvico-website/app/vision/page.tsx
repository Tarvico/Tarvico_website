import type { Metadata } from 'next'
import KeystoneStage from '@/components/keystone/KeystoneStage'
import Masthead from '@/components/Masthead'
import { ArrowLink, Chapter, Reveal } from '@/components/ui'

export const metadata: Metadata = {
  title: 'Our vision',
  description: 'Tarvico’s vision for intelligent, accessible technology, grounded in focused execution on SireIQ.',
  alternates: { canonical: 'https://www.tarvico.com/vision' },
  openGraph: { title: 'Our vision | Tarvico Inc.', description: 'Intelligent, accessible technology. Focused execution on SireIQ.', url: 'https://www.tarvico.com/vision', images: ['/og-image.png'] },
  twitter: { card: 'summary_large_image', title: 'Our vision | Tarvico Inc.', description: 'Intelligent, accessible technology. Focused execution on SireIQ.', images: ['/og-image.png'] },
}
const principles = [
  { title: 'Intelligence that is useful', text: 'Make it easier to understand information, explore ideas and turn questions into useful work.' },
  { title: 'Access that feels natural', text: 'Build clear, approachable experiences for people with different backgrounds and ways of working.' },
  { title: 'Progress with judgment', text: 'Evaluate capabilities carefully. Keep people informed and in control of consequential decisions.' },
]
export default function VisionPage() {
  return <>
    <Masthead layout="center" height="tall" className="vision-hero" eyebrow="Our vision" title={['Build what', 'comes next.']}
      visual={<KeystoneStage scene="horizon" frame={[0, 0.07, 0.94]} frameMobile={[0, 0.06, 0.62]} />}
      lede="Intelligent technology should expand what people can understand, create and accomplish. Our work starts with SireIQ." />
    <section className="k-read k-band" aria-labelledby="vision-principles"><div className="k-wrap"><Chapter n="01" label="Our direction" /><div className="focus-section-head"><h2 id="vision-principles" className="k-h2">Ambition, grounded<br />in the work.</h2><p className="k-body">Tarvico’s long-term potential is supported by disciplined work today. We are concentrating our resources on making SireIQ useful, accessible and worthy of people’s trust.</p></div><ol className="focus-capability-grid focus-capability-grid--three">{principles.map((p,i)=><Reveal as="li" i={i} key={p.title}><span className="k-index">0{i+1}</span><h3 className="k-h3">{p.title}</h3><p className="k-body">{p.text}</p></Reveal>)}</ol></div></section>
    <section className="k-stage k-band" id="founder-letter" aria-labelledby="vision-focus"><div className="k-wrap focus-section-head"><h2 id="vision-focus" className="k-h2">A clear present focus.</h2><div className="k-body"><p>SireIQ is our sole publicly featured product and immediate commercial development focus. We are not presenting speculative initiatives as current operations.</p><p>Tarvico remains the company behind the product: privately held, founder-led and incorporated in Delaware.</p><div className="k-actions"><ArrowLink href="/founder">Meet our founder</ArrowLink><ArrowLink href="/products">Explore SireIQ</ArrowLink></div></div></div></section>
  </>
}
