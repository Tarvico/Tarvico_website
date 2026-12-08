'use client'

// KeystoneStage: the WebGL Keystone behind a hero, with a vector poster that is
// painted with the HTML so the page never waits for the GPU. The engine module
// is fetched on idle, shaders link off the main thread, and the canvas fades in
// over the poster only once its first frame exists. Low-power devices, Save-Data,
// missing WebGL2 and software rasterisers keep the poster (or a rendered still).
// The stage follows the site theme: the engine switches material with a uniform
// (no new context) and the poster takes its graphite or bone colours from CSS.

import { useEffect, useRef, useState } from 'react'
import { CHEVRON, CORE } from './KeystoneMark'

type Frame = [number, number, number]
type Scene = 'object' | 'aperture' | 'horizon'

type Props = {
  scene?: Scene
  /** screen offset x,y (viewport-height units) and zoom, desktop then ≤767px */
  frame?: Frame
  frameMobile?: Frame
  /** fixed dolly position (0 = full object, ~.4 = aperture close-up) */
  scroll?: number
  /** dolly the camera into the aperture as the hero scrolls away */
  scrollLinked?: boolean
  /** rendered still used when WebGL is declined */
  still?: string
  /** render quality; defaults to the engine's choice (lower on touch devices).
   *  A small contained stage can afford 'high': the engine still steps its
   *  resolution down if frames run long. */
  tier?: 'low' | 'mid' | 'high'
}

export default function KeystoneStage({ scene = 'object', frame = [0, 0, 1], frameMobile, scroll = 0, scrollLinked, still, tier }: Props) {
  const host = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const [fallback, setFallback] = useState(false)

  useEffect(() => {
    const el = host.current, cv = canvas.current
    if (!el || !cv) return
    const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number }
    const decline = () => { if (still) setFallback(true) }
    if (nav.connection?.saveData || (nav.deviceMemory && nav.deviceMemory < 4)) return decline()

    let engine: { setScroll(v: number): void; setFrame(x: number, y: number, z?: number): void; setTheme(v: number): void; destroy(): void } | null = null
    const themeOf = () => (document.documentElement.dataset.theme === 'light' ? 1 : 0)
    const themeWatch = new MutationObserver(() => engine?.setTheme(themeOf()))
    let dead = false
    const mobile = matchMedia('(max-width: 767px)')
    const pick = () => (mobile.matches && frameMobile ? frameMobile : frame)
    const onScroll = () => {
      if (!engine) return
      const h = el.getBoundingClientRect()
      engine.setScroll(scroll + Math.min(1, Math.max(0, -h.top / (h.height * .9))) * (1 - scroll))
    }
    const onMedia = () => { const f = pick(); engine?.setFrame(f[0], f[1], f[2]) }

    const boot = async () => {
      if (dead) return
      try {
        const { createKeystone } = await import('@/lib/keystone/engine.js')
        if (dead) return
        engine = createKeystone(cv, { scene, frame: pick(), scroll, tier, theme: themeOf(), onReady: () => { el.dataset.ready = '' } })
        if (!engine) return decline()
        themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
        if (scrollLinked) { addEventListener('scroll', onScroll, { passive: true }); onScroll() }
        mobile.addEventListener('change', onMedia)
      } catch { decline() }
    }
    const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback
    const start = () => (ric ? ric(boot, { timeout: 2000 }) : setTimeout(boot, 300))
    if (document.readyState === 'complete') start(); else addEventListener('load', start, { once: true })

    return () => {
      dead = true
      themeWatch.disconnect()
      removeEventListener('load', start); removeEventListener('scroll', onScroll); mobile.removeEventListener('change', onMedia)
      engine?.destroy()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene, frame.join(), frameMobile?.join(), scroll, scrollLinked, still, tier])

  const [x, y, z] = frame
  const [mx, my, mz] = frameMobile ?? frame
  const style = { '--kx': x, '--ky': y, '--kz': z, '--kmx': mx, '--kmy': my, '--kmz': mz } as React.CSSProperties

  return (
    <div className="k-keystone" ref={host} style={style} data-scene={scene} aria-hidden="true">
      <svg className="k-poster" viewBox="-1.32 -1.08 2.64 2.16" preserveAspectRatio="xMidYMid meet">
        {scene === 'horizon' ? (
          <>
            <path d={CHEVRON} fill="none" stroke="rgba(236,224,200,.32)" strokeWidth=".006" />
            <path d={CORE} fill="#c9a447" opacity=".85" />
          </>
        ) : (
          <>
            <defs>
              <linearGradient id={`kp-${scene}`} x1="-1" y1="-1" x2="1" y2="1" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#3a3833" /><stop offset=".5" stopColor="#1d1c1a" /><stop offset="1" stopColor="#0c0c0b" />
              </linearGradient>
            </defs>
            <path d={CHEVRON} fill={`url(#kp-${scene})`} />
            <path d={CORE} fill="#a8822f" />
          </>
        )}
      </svg>
      {fallback && <img className="k-still" src={still} alt="" decoding="async" />}
      <canvas ref={canvas} />
    </div>
  )
}
