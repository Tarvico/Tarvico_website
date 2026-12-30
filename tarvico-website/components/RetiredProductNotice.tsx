import Masthead from '@/components/Masthead'
import { Button } from '@/components/ui'

export default function RetiredProductNotice() {
  return <Masthead height="mid" eyebrow="Tarvico Inc." title={['Our focus', 'has evolved.']} lede="This page is no longer part of our active product presentation. Tarvico’s current development and commercial focus is SireIQ." actions={<><Button href="/products" variant="primary">Explore SireIQ</Button><Button href="/contact">Contact Tarvico</Button></>} />
}
