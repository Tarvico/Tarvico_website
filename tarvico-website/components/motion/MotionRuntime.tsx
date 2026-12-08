'use client'

// One runtime for the whole site: a single IntersectionObserver for entrances,
// one passive scroll listener feeding one rAF for scroll-linked properties,
// header state, magnetic controls and Keystone route transitions.
//
// Contract with CSS (app/globals.css):
//   html.js-motion             opt-in, set before first paint by motionBootstrap;
//                              without JavaScript every element stays visible
//   html.motion-ready          runtime is live (cancels the CSS failsafe)
//   [data-reveal|iris|draw]    gain .is-in once when they enter the viewport
//   [data-illuminate|dolly]    receive --p (0→1) while they cross the viewport
//   [data-velocity]            receive --sv (-1→1), smoothed scroll velocity, decaying to 0
//   [data-exit]                receive --x (0→1) as the element scrolls off the top (the
//                              home headline recedes with the scroll-linked Keystone);
//                              reduced motion leaves it unset, so the CSS stays static
//   [data-magnetic]            receive --bx/--by (pointer: fine only)
//   .k-card, [data-glow]       receive --mx/--my, the pointer position for the Keystone light field
//   html[data-scrolled]        header glass; html[data-scroll-dir] hide-on-scroll
//
// Provenance: original. The magnetic pull is adapted from motion-primitives
// `magnetic.tsx` (MIT, ibelick) with a native spring instead of Framer Motion.
// The light field follows the pointer-spotlight technique of magicui `magic-card`
// (MIT), reimplemented as two CSS variables and a gradient.

import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useRef } from 'react'

const ENTER = '[data-reveal],[data-iris],[data-draw],.k-seam'
const LINKED = '[data-illuminate],[data-dolly],[data-velocity],[data-exit]'

export default function MotionRuntime() {
  const pathname = usePathname()
  const router = useRouter()
  const settle = useRef<(() => void) | null>(null)

  // entrances + scroll-linked progress; rescanned on every route
  useEffect(() => {
    const root = document.documentElement
    if (!('IntersectionObserver' in window)) return
    root.classList.add('js-motion', 'motion-ready')
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches

    const enter = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); enter.unobserve(e.target) }
    }, { rootMargin: '0px 0px -8% 0px', threshold: .12 })
    document.querySelectorAll(ENTER).forEach(el => enter.observe(el))

    const live = new Set<HTMLElement>()
    const near = new IntersectionObserver(entries => {
      for (const e of entries) e.isIntersecting ? live.add(e.target as HTMLElement) : live.delete(e.target as HTMLElement)
      queue()
    }, { rootMargin: '20% 0px 20% 0px' })
    document.querySelectorAll<HTMLElement>(LINKED).forEach(el => near.observe(el))

    let raf = 0, lastY = scrollY, prevY = scrollY, prevT = performance.now(), sv = 0
    const frame = () => {
      raf = 0
      const vh = innerHeight, y = scrollY, t = performance.now()
      const target = Math.max(-1, Math.min(1, (y - prevY) / Math.max(8, t - prevT) / 3))
      prevY = y; prevT = t
      sv += (target - sv) * .2
      if (y > 24) root.dataset.scrolled = ''; else delete root.dataset.scrolled
      if (Math.abs(y - lastY) > 6) { root.dataset.scrollDir = y > lastY && y > vh * .6 ? 'down' : 'up'; lastY = y }
      if (reduced) { live.forEach(el => { if (!el.hasAttribute('data-exit')) el.style.setProperty('--p', '1') }); return }
      let moving = false
      live.forEach(el => {
        if (el.hasAttribute('data-velocity')) {
          el.style.setProperty('--sv', Math.abs(sv) < .002 ? '0' : sv.toFixed(3))
          moving = Math.abs(sv) >= .002
          return
        }
        const r = el.getBoundingClientRect()
        if (el.hasAttribute('data-exit')) {
          el.style.setProperty('--x', Math.min(1, Math.max(0, -r.top / Math.max(1, r.height))).toFixed(3))
          return
        }
        const p = el.hasAttribute('data-illuminate')
          ? (vh * .88 - r.top) / (r.height + vh * .38)
          : (vh - r.top) / (vh + r.height)
        el.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(3))
      })
      if (moving) queue() // let the velocity settle back to rest
    }
    const queue = () => { if (!raf) raf = requestAnimationFrame(frame) }
    addEventListener('scroll', queue, { passive: true })
    addEventListener('resize', queue, { passive: true })
    queue()

    // finish a pending route transition once the new route has committed
    settle.current?.(); settle.current = null

    return () => {
      enter.disconnect(); near.disconnect(); cancelAnimationFrame(raf)
      removeEventListener('scroll', queue); removeEventListener('resize', queue)
    }
  }, [pathname])

  // editorial serif: switch below-the-fold Newsreader on once the page has loaded,
  // so its download never competes with first paint (see --font-serif-live)
  useEffect(() => {
    const root = document.documentElement
    if (root.classList.contains('fonts-late')) return
    const go = () => {
      const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback
      idle ? idle(() => root.classList.add('fonts-late'), { timeout: 1500 }) : setTimeout(() => root.classList.add('fonts-late'), 300)
    }
    if (document.readyState === 'complete') go(); else addEventListener('load', go, { once: true })
    return () => removeEventListener('load', go)
  }, [])

  // magnetic controls
  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let target: HTMLElement | null = null, raf = 0
    let x = 0, y = 0, tx = 0, ty = 0
    let glow: HTMLElement | null = null, gx = 0, gy = 0, graf = 0
    const paintGlow = () => { graf = 0; if (glow) { glow.style.setProperty('--mx', `${gx}px`); glow.style.setProperty('--my', `${gy}px`) } }
    const step = () => {
      x += (tx - x) * .16; y += (ty - y) * .16
      if (target) { target.style.setProperty('--bx', `${x.toFixed(2)}px`); target.style.setProperty('--by', `${y.toFixed(2)}px`) }
      raf = Math.abs(tx - x) + Math.abs(ty - y) > .05 ? requestAnimationFrame(step) : 0
    }
    const onMove = (e: PointerEvent) => {
      const g = (e.target as Element | null)?.closest<HTMLElement>('.k-card,[data-glow]') ?? null
      if (g) { const gr = g.getBoundingClientRect(); glow = g; gx = Math.round(e.clientX - gr.left); gy = Math.round(e.clientY - gr.top); if (!graf) graf = requestAnimationFrame(paintGlow) }
      const el = (e.target as Element | null)?.closest<HTMLElement>('[data-magnetic]') ?? null
      if (el !== target) {
        if (target) { tx = 0; ty = 0; const prev = target; requestAnimationFrame(() => { prev.style.setProperty('--bx', '0px'); prev.style.setProperty('--by', '0px') }) }
        target = el; x = 0; y = 0
      }
      if (!target) return
      const r = target.getBoundingClientRect()
      tx = (e.clientX - (r.left + r.width / 2)) * .28
      ty = (e.clientY - (r.top + r.height / 2)) * .38
      if (!raf) raf = requestAnimationFrame(step)
    }
    addEventListener('pointermove', onMove, { passive: true })
    return () => { removeEventListener('pointermove', onMove); cancelAnimationFrame(raf); cancelAnimationFrame(graf) }
  }, [])

  // route transitions: the Keystone aperture opens onto the next page.
  // Back/forward, deep links, modified clicks and new tabs stay native.
  useEffect(() => {
    const doc = document as Document & { startViewTransition?: (cb: () => Promise<void>) => unknown }
    if (!doc.startViewTransition) return
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const a = (e.target as Element | null)?.closest?.('a')
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return
      const url = new URL(a.href, location.href)
      if (url.origin !== location.origin || url.pathname === location.pathname) return
      if (/\.[a-z0-9]+$/i.test(url.pathname) || url.pathname.startsWith('/api')) return
      e.preventDefault()
      doc.startViewTransition!(() => new Promise<void>(resolve => {
        const done = () => { clearTimeout(timer); resolve() }
        const timer = setTimeout(done, 1600)
        settle.current = done
        router.push(url.pathname + url.search + url.hash)
      }))
    }
    addEventListener('click', onClick, true)
    return () => removeEventListener('click', onClick, true)
  }, [router])

  return null
}

