import localFont from 'next/font/local'

// /founder sets its masthead in both Newsreader faces, so both are preloaded on
// this route only, and the page-wide .k-serif-scope makes every serif on the
// page use this family instead of the root one (otherwise each face would be
// fetched twice). Newsreader · SIL OFL 1.1.
export const heroSerifBoth = localFont({
  src: [
    { path: '../app/fonts/newsreader-latin-var-normal.woff2', weight: '300 600', style: 'normal' },
    { path: '../app/fonts/newsreader-latin-var-italic.woff2', weight: '300 600', style: 'italic' },
  ],
  display: 'swap',
  variable: '--font-hero-serif',
})
