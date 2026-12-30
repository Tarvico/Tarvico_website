import Masthead from '@/components/Masthead'
import KeystoneStage from '@/components/keystone/KeystoneStage'
import ProductScreenshot from '@/components/ProductScreenshot'
import { ArrowLink, Button, Chapter } from '@/components/ui'

export default function FocusPage() {
  return <>
    <Masthead layout="left" height="mid" eyebrow="Our focus" title={['One product.', 'Shared purpose.']}
      visual={<KeystoneStage scene="object" frame={[0.7, 0, 1.1]} frameMobile={[0, 0.2, 0.6]} />}
      lede="Tarvico Inc. is concentrating its current engineering, research and commercial resources on SireIQ."
      actions={<Button href="https://sireiq.com" external variant="primary">Open SireIQ</Button>} />
    <section className="k-read k-band" aria-labelledby="focus-structure"><div className="k-wrap">
      <Chapter n="01" label="Company and product" />
      <div className="focus-section-head"><h2 id="focus-structure" className="k-h2">Tarvico is the company.<br />SireIQ is the product.</h2><p className="k-body">Tarvico remains a privately held U.S. technology company incorporated in Delaware. SireIQ is its flagship AI platform and sole publicly featured product, not a separately incorporated subsidiary.</p></div>
      <figure className="focus-product-screen"><ProductScreenshot name="sireiq" sizes="90vw" /><figcaption className="k-mono">SireIQ public interface · Product availability is shown at sireiq.com.</figcaption></figure>
      <div className="k-actions"><ArrowLink href="/products">Explore SireIQ</ArrowLink><ArrowLink href="/about">About Tarvico</ArrowLink></div>
    </div></section>
    <section className="k-stage k-band" aria-labelledby="focus-execution"><div className="k-wrap focus-section-head"><h2 id="focus-execution" className="k-h2">Focus is a commitment.</h2><div className="k-body"><p>Our immediate priorities are product quality, useful capabilities, customer understanding and responsible commercial development.</p><p>Concentrating on SireIQ does not change Tarvico’s corporate identity or broader capacity to innovate. It gives today’s work a clear center.</p><ArrowLink href="/investors">Investor information</ArrowLink></div></div></section>
  </>
}
