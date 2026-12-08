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
        loading={footer || !dark ? 'lazy' : 'eager'} fetchPriority="low" />
    </picture>
  )
}

// Both official wordmarks ship; CSS shows the white one in the dark theme and
// the black one in the light theme, so the header and footer follow the theme.
// The black one is lazy: a hidden lazy image is not fetched, so the default dark
// theme does not pay for it.
export default function BrandWordmark({ footer = false }: { footer?: boolean }) {
  return (
    <span className="brand-wordmark" role="img" aria-label="Tarvico Inc.">
      <WordmarkImage variant="black" footer={footer} />
      <WordmarkImage variant="white" footer={footer} />
    </span>
  )
}
