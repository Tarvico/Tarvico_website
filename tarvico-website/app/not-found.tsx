import KeystoneStage from '@/components/keystone/KeystoneStage'
import Masthead from '@/components/Masthead'
import type { Metadata } from 'next'
import { Button } from '@/components/ui'

export const metadata: Metadata = { title: 'Page not found', robots: { index: false } }

// 404: the camera rests inside the aperture, looking out.
export default function NotFound() {
  return (
    <Masthead layout="center" height="tall" className="nf-hero" eyebrow="404 · Page not found"
      visual={<KeystoneStage scene="aperture" scroll={0.5} frame={[0, -0.05, 1]} frameMobile={[0, 0.05, 0.8]} />}
      title={['Outside', 'the frame.']}
      lede="The page you were looking for has moved or does not exist."
      actions={<>
        <Button href="/" variant="primary" magnetic>Return home</Button>
        <Button href="/portfolio" magnetic>View the portfolio</Button>
      </>} />
  )
}
