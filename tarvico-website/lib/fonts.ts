import localFont from 'next/font/local'

// Route-level preload for /newsroom and /vision, whose mastheads are set in
// Newsreader italic. Next emits this as a separate file (-s.p.woff2) from the
// root declaration (-s.woff2), so a page that used both would download the same
// face twice: on these routes every italic serif must use this family
// (.k-serif-italic-scope in globals.css). /newsroom only uses this face.
// Newsreader · SIL Open Font License 1.1 (app/fonts/newsreader-OFL.txt).
export const heroSerifItalic = localFont({
  src: '../app/fonts/newsreader-latin-var-italic.woff2',
  weight: '300 600',
  style: 'italic',
  display: 'swap',
  variable: '--font-hero-serif',
})
