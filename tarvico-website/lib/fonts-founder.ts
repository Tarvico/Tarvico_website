import localFont from 'next/font/local'

// /founder sets its hero in both Fraunces faces, so both are preloaded on this
// route only, and the page-wide
// .k-serif-scope makes every serif on the page use this family instead of the
// root one (otherwise each face would be fetched twice). Fraunces · SIL OFL 1.1.
export const heroSerifBoth = localFont({
  src: [
    { path: '../app/fonts/fraunces-latin-wght-normal.woff2', weight: '300 700', style: 'normal' },
    { path: '../app/fonts/fraunces-latin-wght-italic.woff2', weight: '300 700', style: 'italic' },
  ],
  display: 'swap',
  variable: '--font-hero-serif',
})
