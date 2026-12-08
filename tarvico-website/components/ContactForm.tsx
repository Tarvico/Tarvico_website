'use client'

// Contact form: POST /api/contact, success only on an explicit acceptance receipt.
// Abuse protection (see docs/security/contact-form.md):
//  - a hidden honeypot field people never fill;
//  - one submission id per message, so retries and double sends deliver one email;
//  - Cloudflare Turnstile, from NEXT_PUBLIC_TURNSTILE_SITE_KEY at build time, verified by the Pages
//    Function with Siteverify. Tokens are single use, so the widget resets after every attempt. The
//    endpoint refuses every message without a valid token, so a build without a site key cannot send.
// Accessibility: focus stays on the button while sending; errors are announced; on success focus
// moves to the confirmation. The Turnstile widget is keyboard and screen-reader operable.
import { useEffect, useRef, useState } from 'react'
import { getAppearance } from '@/lib/appearance'

const types = ['Investor Inquiry', 'Enterprise Partnership', 'Press & Media', 'Career Inquiry', 'General']
const LIMITS = { name: 100, email: 254, message: 5000 }
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || ''
const TURNSTILE_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
const CHALLENGE_FAILED = 'The verification check did not complete. Please reload the page and try again, or use one of the direct contact options.'

type Turnstile = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string
  reset: (id: string) => void
  remove: (id: string) => void
}
declare global { interface Window { turnstile?: Turnstile } }

let turnstileScript: Promise<Turnstile> | null = null
function loadTurnstile(): Promise<Turnstile> {
  if (window.turnstile) return Promise.resolve(window.turnstile)
  turnstileScript ??= new Promise((resolve, reject) => {
    const s = document.createElement('script')
    s.src = TURNSTILE_SRC
    s.async = true
    s.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error('turnstile')))
    s.onerror = () => { turnstileScript = null; reject(new Error('turnstile')) }
    document.head.appendChild(s)
  })
  return turnstileScript
}

// A v4 UUID; randomUUID needs a secure context, getRandomValues does not.
function newId() {
  if (typeof crypto.randomUUID === 'function') return crypto.randomUUID()
  const b = crypto.getRandomValues(new Uint8Array(16))
  b[6] = (b[6] & 0x0f) | 0x40; b[8] = (b[8] & 0x3f) | 0x80
  const h = Array.from(b, x => x.toString(16).padStart(2, '0')).join('')
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`
}

export default function ContactForm() {
  const [sent, setSent] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({ name: '', email: '', type: '', message: '', company: '' })
  const [token, setToken] = useState('')
  const [challengeFailed, setChallengeFailed] = useState(false)
  const submissionId = useRef('')
  const widgetBox = useRef<HTMLDivElement>(null)
  const widgetId = useRef<string | null>(null)
  const sentHeading = useRef<HTMLParagraphElement>(null)

  useEffect(() => { if (sent) sentHeading.current?.focus() }, [sent])

  // The widget follows the site theme. On a theme switch it is rendered again in the new theme,
  // but only while it holds no token, so a completed challenge is never discarded.
  const tokenHeld = useRef(false)
  useEffect(() => {
    if (!SITE_KEY || sent || !widgetBox.current) return
    let cancelled = false
    let shownTheme = ''
    const mount = (ts: Turnstile) => {
      if (cancelled || !widgetBox.current) return
      shownTheme = getAppearance()
      widgetId.current = ts.render(widgetBox.current, {
        sitekey: SITE_KEY,
        action: 'contact',
        theme: shownTheme,
        size: 'flexible',
        callback: (t: string) => {
          tokenHeld.current = true
          setToken(t); setChallengeFailed(false)
          setError(e => (e === CHALLENGE_FAILED ? '' : e))
        },
        'expired-callback': () => { tokenHeld.current = false; setToken('') },
        'error-callback': () => { tokenHeld.current = false; setToken(''); setChallengeFailed(true); setError(CHALLENGE_FAILED) },
      })
    }
    loadTurnstile().then(mount).catch(() => { if (!cancelled) { setChallengeFailed(true); setError(CHALLENGE_FAILED) } })
    const themeWatch = new MutationObserver(() => {
      const ts = window.turnstile
      if (!ts || !widgetId.current || tokenHeld.current || getAppearance() === shownTheme) return
      ts.remove(widgetId.current); widgetId.current = null
      mount(ts)
    })
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => {
      cancelled = true
      themeWatch.disconnect()
      if (widgetId.current && window.turnstile) window.turnstile.remove(widgetId.current)
      widgetId.current = null
      tokenHeld.current = false
    }
  }, [sent])

  const resetChallenge = () => {
    tokenHeld.current = false
    setToken('')
    if (widgetId.current && window.turnstile) window.turnstile.reset(widgetId.current)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (submitting) return
    if (!SITE_KEY) {
      setError('The contact form is not available right now. Please use one of the direct contact options.')
      return
    }
    if (!token) {
      setError(challengeFailed ? CHALLENGE_FAILED : 'Please complete the verification check before sending.')
      return
    }
    // Same id for retries of the same message; the provider drops duplicates for 24 hours.
    submissionId.current ||= newId()
    setSubmitting(true)
    setError('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          submissionId: submissionId.current,
          turnstileToken: token,
        }),
      })
      const data = await res.json().catch(() => null)
      if (!res.ok || data?.success !== true) {
        setError(typeof data?.error === 'string' && data.error
          ? data.error
          : 'We couldn’t confirm your message. Please try again or use one of the direct contact options.')
      } else {
        setSent(true)
      }
    } catch {
      setError('Network error. Please check your connection and try again.')
    } finally {
      setSubmitting(false)
      resetChallenge()
    }
  }

  const update = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const value = e.target.value
    // A changed message is a new message: give it a new id.
    if (key !== 'company') submissionId.current = ''
    setForm(f => ({ ...f, [key]: value }))
  }

  return sent ? (
    <div role="status" className="contact-sent">
      <svg viewBox="0 0 24 21" aria-hidden="true"><path d="M12 1 23 20H1Z" /></svg>
      <p className="k-h2" ref={sentHeading} tabIndex={-1}>Message received</p>
      <p>Thank you for reaching out. A member of the Tarvico team will review your message and respond within 2–3 business days.</p>
    </div>
  ) : (
    <form onSubmit={handleSubmit} className="contact-form">
      <div className="contact-row">
        <div className="k-field">
          <label htmlFor="contact-name">Name</label>
          <input id="contact-name" name="name" autoComplete="name" className="k-input" type="text" required maxLength={LIMITS.name}
            value={form.name} onChange={update('name')} placeholder="Your name" />
        </div>
        <div className="k-field">
          <label htmlFor="contact-email">Email</label>
          <input id="contact-email" name="email" autoComplete="email" className="k-input" type="email" required maxLength={LIMITS.email}
            value={form.email} onChange={update('email')} placeholder="your@email.com" />
        </div>
      </div>
      <div className="k-field">
        <label htmlFor="contact-type">Inquiry type</label>
        <select id="contact-type" name="type" className="k-input" value={form.type} onChange={update('type')}>
          <option value="">Select inquiry type</option>
          {types.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>
      <div className="k-field">
        <label htmlFor="contact-message">Message</label>
        <textarea id="contact-message" name="message" className="k-input" required rows={6} maxLength={LIMITS.message}
          value={form.message} onChange={update('message')} placeholder="Tell us about your inquiry..." />
      </div>
      {/* Honeypot: hidden from people and assistive technology; automated senders tend to fill it. */}
      <div className="contact-hp" aria-hidden="true">
        <label htmlFor="contact-company">Company</label>
        <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off"
          value={form.company} onChange={update('company')} />
      </div>
      {SITE_KEY && <div ref={widgetBox} className="contact-challenge" />}
      {error && <div role="alert" className="contact-error">{error}</div>}
      <div className="contact-submit">
        <span className="k-mono">Typically replied within 2–3 business days.</span>
        <button type="submit" className="k-btn k-btn--primary" data-magnetic="" aria-disabled={submitting}>
          {submitting ? 'Sending…' : 'Send message'}<span className="k-tri" aria-hidden="true" />
        </button>
      </div>
    </form>
  )
}
