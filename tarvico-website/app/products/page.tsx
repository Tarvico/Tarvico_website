import KeystoneStage from '@/components/keystone/KeystoneStage'
import Masthead from '@/components/Masthead'
import ProductDemo from '@/components/ProductDemo'
import ProductScreenshot from '@/components/ProductScreenshot'
import SireIQCapabilities from '@/components/SireIQCapabilities'
import { ArrowLink, Button, Chapter, Reveal } from '@/components/ui'

const uses = [
  { title: 'Understand', text: 'Bring a question or an unfamiliar idea and work toward a clearer explanation.' },
  { title: 'Research', text: 'Explore a topic, compare possibilities and develop the questions that matter.' },
  { title: 'Create', text: 'Shape an idea, develop a draft and work through a creative problem.' },
  { title: 'Plan', text: 'Organize your thinking and turn a broad objective into practical next steps.' },
]

export default function ProductsPage() {
  return (
    <>
      <Masthead layout="split" height="tall" eyebrow="SireIQ · A Tarvico platform" title={['More ways', 'to think.']}
        lede="Intelligent assistance for understanding, research, creation and the work that comes next."
        actions={<Button href="https://sireiq.com" variant="primary" magnetic>Open SireIQ</Button>}
        aside={<div className="focus-hero-object"><KeystoneStage scene="aperture" scroll={0.85} frame={[0, 0, 0.8]} frameMobile={[0, 0, 0.7]} /></div>} />
      <section className="k-read k-band" aria-labelledby="sireiq-purpose">
        <div className="k-wrap">
          <div className="focus-section-head"><div><Chapter n="01" label="The platform" /><h2 id="sireiq-purpose" className="k-h2" data-reveal="">Start with what<br />you want to do.</h2></div><p className="k-body" data-reveal="">SireIQ is Tarvico’s flagship AI platform. It is built around the things people want to understand, make and accomplish, with a unified direction spanning conversation, deeper work, live interaction and authorized actions.</p></div>
          <div className="focus-product-screen"><ProductDemo product="sireiq"><figure className="k-figure"><ProductScreenshot name="sireiqPrompt" sizes="(max-width: 900px) 90vw, 84vw" /><figcaption><span>SireIQ</span><span>Authentic interface · prepared examples in the walkthrough</span></figcaption></figure></ProductDemo></div>
          <div className="focus-product-foot"><p className="k-body">The public product is available at sireiq.com. Sign-in, plan and capability availability are handled there.</p><ArrowLink href="https://sireiq.com">Go to the product</ArrowLink></div>
        </div>
      </section>
      <section className="k-stage k-band" aria-labelledby="sireiq-uses"><div className="k-wrap"><Chapter n="02" label="Everyday work" /><h2 id="sireiq-uses" className="k-h2" data-reveal="">A question. An idea.<br />A place to begin.</h2><ol className="focus-capability-grid">{uses.map((use, index) => <Reveal as="li" key={use.title} i={index}><span className="k-index">0{index + 1}</span><h3 className="k-h3">{use.title}</h3><p className="k-body">{use.text}</p></Reveal>)}</ol></div></section>
      <SireIQCapabilities />
      <section className="k-stage k-band" aria-labelledby="sireiq-responsibility"><div className="k-wrap focus-section-head"><h2 id="sireiq-responsibility" className="k-h2" data-reveal="">Built with<br />human judgment.</h2><div className="k-body" data-reveal=""><p>AI can make mistakes. Check important information, review generated work and use your own judgment for consequential decisions.</p><p>Our direction for action-oriented intelligence includes authorization, review and control over what tools may do. It is developed progressively rather than promised as universally available today.</p><Button href="https://sireiq.com" variant="primary" magnetic>Explore SireIQ</Button></div></div></section>
    </>
  )
}
