// The Tarvico mark as vector geometry, in the same units as the Keystone
// engine's signed-distance field (lib/keystone/engine.js), y flipped for SVG.
// Used for posters, fallbacks, the footer finale and maturity glyphs.

export const CHEVRON = 'M0 -.97 L1.207 .967 L.4428 .967 L0 -.262 L-.4428 .967 L-1.207 .967 Z'
export const CORE = 'M0 .36 L.37 .967 L-.37 .967 Z'
export const OUTER = 'M0 -.97 L1.207 .967 L-1.207 .967 Z'

type Props = {
  variant?: 'solid' | 'outline' | 'light'
  className?: string
  title?: string
  draw?: boolean
}

export default function KeystoneMark({ variant = 'solid', className, title, draw }: Props) {
  const id = `km-${variant}`
  return (
    <svg className={className} viewBox="-1.32 -1.08 2.64 2.16" role={title ? 'img' : undefined}
      aria-label={title} aria-hidden={title ? undefined : true} data-draw={draw ? '' : undefined}>
      {variant === 'solid' && (
        <defs>
          <linearGradient id={`${id}-b`} x1="-.6" y1="-1" x2=".7" y2="1" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#d9d3c7" /><stop offset=".55" stopColor="#8d877c" /><stop offset="1" stopColor="#3b3833" />
          </linearGradient>
          <linearGradient id={`${id}-g`} x1="0" y1=".36" x2="0" y2=".97" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#f1d68d" /><stop offset="1" stopColor="#b8862e" />
          </linearGradient>
        </defs>
      )}
      {variant === 'solid' && <><path d={CHEVRON} fill={`url(#${id}-b)`} /><path d={CORE} fill={`url(#${id}-g)`} /></>}
      {variant !== 'solid' && (
        <>
          <path className="k-draw" d={CHEVRON} pathLength={1} fill="none" stroke="currentColor" strokeWidth=".012" strokeLinejoin="round" />
          <path className="k-draw" d={CORE} pathLength={1} fill={variant === 'light' ? 'var(--gold)' : 'none'} stroke="var(--gold)" strokeWidth=".012" style={{ ['--i' as string]: 8 }} />
        </>
      )}
    </svg>
  )
}
