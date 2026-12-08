import Image from 'next/image'

function WordmarkImage({ variant, footer }: { variant: 'black' | 'white'; footer: boolean }) {
  const dark = variant === 'white'
  const width = dark ? 1255 : 1087
  const height = dark ? 151 : 129
  const file = `/images/tarvico-${variant}`
  const srcSet = [192, 384, 576].map(size => `${file}-${size}.webp ${size}w`).concat(`${file}.webp ${width}w`).join(', ')

  return (
    <picture className={dark ? 'brand-wordmark-dark' : 'brand-wordmark-light'}>
      <source type="image/webp" srcSet={srcSet} sizes={footer ? '160px' : 'clamp(122px, 10vw, 158px)'} />
      <Image src={`${file}-384.webp`} width={width} height={height} alt=""
        loading={footer ? 'lazy' : 'eager'} fetchPriority="low" />
    </picture>
  )
}

// The header and footer sit on the always-dark stage, so they carry the light
// wordmark only; `adaptive` also ships the dark-ink version for paper surfaces.
export default function BrandWordmark({ footer = false, adaptive = false }: { footer?: boolean; adaptive?: boolean }) {
  return (
    <span className="brand-wordmark" role="img" aria-label="Tarvico Inc.">
      {adaptive && <WordmarkImage variant="black" footer={footer} />}
      <WordmarkImage variant="white" footer={footer} />
    </span>
  )
}
