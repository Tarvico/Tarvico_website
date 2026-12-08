'use client'

// LatticeField: the 60° triangular lattice (Direction B) as a living surface.
// Canvas 2D, no dependencies. Three modes share the grid:
//   field  – cells kindle in gold around a slow light (portfolio, ecosystem)
//   signal – pulses travel along lattice edges (careers, newsroom)
//   plan   – a drafting grid with measured ticks (engineering, research)
// Pauses offscreen and in hidden tabs; reduced motion draws one still frame.

import { useEffect, useRef } from 'react'

type Mode = 'field' | 'signal' | 'plan'

export default function LatticeField({ mode = 'field', cell = 64, className }: { mode?: Mode; cell?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = ref.current
    const ctx = cv?.getContext('2d')
    if (!cv || !ctx) return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(devicePixelRatio || 1, 1.5)
    let w = 0, h = 0, raf = 0, visible = true, t0 = performance.now()
    let lamp = { x: .68, y: .42 }, aim = { ...lamp }
    const H = cell * Math.sqrt(3) / 2
    // ivory theme: graphite drafting lines and deep metallic gold; dark: bone and gold
    let light = false
    const readTheme = () => { light = document.documentElement.dataset.theme === 'light' }
    readTheme()

    type Pulse = { x: number; y: number; dx: number; dy: number; life: number }
    let pulses: Pulse[] = []
    const dirs = [[1, 0], [.5, 1], [-.5, 1], [-1, 0], [-.5, -1], [.5, -1]]
    const spawn = (): Pulse => {
      const r = Math.floor(Math.random() * (h / H + 2)), c = Math.floor(Math.random() * (w / cell + 2))
      const d = dirs[Math.floor(Math.random() * 6)]
      return { x: c * cell + (r % 2) * cell / 2, y: r * H, dx: d[0] * cell, dy: d[1] * H, life: 0 }
    }

    const size = () => {
      w = cv.clientWidth; h = cv.clientHeight
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (mode === 'signal') pulses = Array.from({ length: Math.round((w * h) / 52000) + 6 }, spawn)
    }

    const draw = (now: number) => {
      const t = reduced ? 6 : (now - t0) / 1000
      lamp.x += (aim.x - lamp.x) * .03; lamp.y += (aim.y - lamp.y) * .03
      const lx = (lamp.x + Math.sin(t * .11) * .08) * w, ly = (lamp.y + Math.cos(t * .09) * .1) * h
      const ink = light ? '46,40,29' : '236,224,200', gold = light ? '181,140,54' : '201,164,71', hi = light ? '138,101,25' : '227,196,121'
      const reach = Math.max(w, h) * .42
      ctx.clearRect(0, 0, w, h)
      const rows = Math.ceil(h / H) + 1, cols = Math.ceil(w / cell) + 2

      // edges
      ctx.lineWidth = 1
      for (let r = 0; r <= rows; r++) {
        for (let c = -1; c <= cols; c++) {
          const x = c * cell + (r % 2) * cell / 2, y = r * H
          const d = Math.hypot(x - lx, y - ly)
          const a = (mode === 'plan' ? .07 : .045 + .16 * Math.max(0, 1 - d / reach)) * (light ? .8 : 1)
          ctx.strokeStyle = `rgba(${ink},${a.toFixed(3)})`
          ctx.beginPath()
          ctx.moveTo(x, y); ctx.lineTo(x + cell, y)
          ctx.moveTo(x, y); ctx.lineTo(x + cell / 2, y + H)
          ctx.moveTo(x, y); ctx.lineTo(x - cell / 2, y + H)
          ctx.stroke()
          // kindled cells
          if (mode === 'field' && d < reach * .9) {
            const k = Math.max(0, 1 - d / (reach * .9))
            const flick = .5 + .5 * Math.sin(t * .8 + r * 1.7 + c * 2.3)
            const alpha = k * k * flick * .22
            if (alpha > .01) {
              ctx.fillStyle = `rgba(${gold},${alpha.toFixed(3)})`
              ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + cell, y); ctx.lineTo(x + cell / 2, y + H); ctx.closePath(); ctx.fill()
            }
          }
          if (mode === 'plan' && r % 3 === 0 && c % 4 === 0) {
            ctx.fillStyle = `rgba(${gold},.55)`
            ctx.fillRect(x - 3, y - .5, 6, 1); ctx.fillRect(x - .5, y - 3, 1, 6)
          }
        }
      }
      if (mode === 'plan') {
        const sweep = ((t * .06) % 1.4 - .2) * w
        const g = ctx.createLinearGradient(sweep - 160, 0, sweep, 0)
        g.addColorStop(0, `rgba(${gold},0)`); g.addColorStop(1, `rgba(${gold},.10)`)
        ctx.fillStyle = g; ctx.fillRect(sweep - 160, 0, 160, h)
        ctx.fillStyle = `rgba(${hi},.7)`; ctx.fillRect(sweep, 0, 1, h)
      }
      if (mode === 'signal') {
        for (const p of pulses) {
          p.life += reduced ? .5 : .012
          const k = Math.min(1, p.life)
          const x = p.x + p.dx * k, y = p.y + p.dy * k
          const g = ctx.createLinearGradient(p.x, p.y, x, y)
          g.addColorStop(0, `rgba(${gold},0)`); g.addColorStop(1, `rgba(${hi},.85)`)
          ctx.strokeStyle = g; ctx.lineWidth = 1.4
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(x, y); ctx.stroke()
          ctx.fillStyle = light ? 'rgba(122,89,21,.9)' : 'rgba(241,214,141,.9)'; ctx.beginPath(); ctx.arc(x, y, 1.8, 0, 7); ctx.fill()
          if (p.life >= 1.6) {
            const d = dirs[Math.floor(Math.random() * 6)]
            Object.assign(p, Math.random() < .8 ? { x: p.x + p.dx, y: p.y + p.dy, dx: d[0] * cell, dy: d[1] * H, life: 0 } : spawn())
          }
        }
      }
    }

    const loop = (now: number) => { draw(now); raf = requestAnimationFrame(loop) }
    const start = () => { if (!raf && visible && !document.hidden && !reduced) raf = requestAnimationFrame(loop) }
    const stop = () => { cancelAnimationFrame(raf); raf = 0 }
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop() })
    const onVis = () => (document.hidden ? stop() : start())
    const onMove = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); aim = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height } }
    const onResize = () => { size(); if (reduced) draw(performance.now()) }
    const themeWatch = new MutationObserver(() => { readTheme(); if (!raf) draw(performance.now()) })
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    size(); draw(performance.now())
    io.observe(cv)
    document.addEventListener('visibilitychange', onVis)
    addEventListener('resize', onResize)
    if (!reduced && matchMedia('(pointer: fine)').matches) addEventListener('pointermove', onMove, { passive: true })
    start()
    return () => {
      stop(); io.disconnect(); themeWatch.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      removeEventListener('resize', onResize); removeEventListener('pointermove', onMove)
    }
  }, [mode, cell])

  return <canvas ref={ref} className={className ?? 'k-lattice'} aria-hidden="true" />
}
