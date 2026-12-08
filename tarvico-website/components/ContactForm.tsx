'use client'

// Contact form: POST /api/contact, success only on an explicit acceptance receipt.
// Abuse protection (see docs/security/contact-form.md):
//  - a hidden honeypot field people never fill;
//  - one submission id per message, so retries and double sends deliver one email;
//  - Cloudflare Turnstile when NEXT_PUBLIC_TURNSTILE_SITE_KEY is set at build time, verified by the
//    Pages Function with Siteverify. Tokens are single use, so the widget resets after every attempt.
import { useEffect, useRef, useState } from 'react'
import { getAppearance } from '@/lib/appearance'

const types = ['Investor Inquiry', 'Enterprise Partnership', 'Press & Media', 'Career Inquiry', 'General']
const LIMITS = { name: 100, email: 254, message: 5000 }
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || ''
const TURNSTILE_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'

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

const newId = () => (typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : '')

export default function ContactForm() {
  const [sent, setSent] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({ name: '', email: '', type: '', message: '', company: '' })
  const [token, setToken] = useState('')
  const [challengeError, setChallengeError] = useState(false)
  const submissionId = useRef('')
  const widgetBox = useRef<HTMLDivElement>(null)
  const widgetId = useRef<string | null>(null)

  useEffect(() => {
    if (!SITE_KEY || sent || !widgetBox.current) return
    let cancelled = false
    loadTurnstile().then(ts => {
      if (cancelled || !widgetBox.current) return
      widgetId.current = ts.render(widgetBox.current, {
        sitekey: SITE_KEY,
        action: 'contact',
        theme: getAppearance(),
        size: 'flexible',
        callback: (t: string) => { setToken(t); setChallengeError(false) },
        'expired-callback': () => setToken(''),
        'error-callback': () => { setToken(''); setChallengeError(true) },
      })
    }).catch(() => { if (!cancelled) setChallengeError(true) })
    return () => {
      cancelled = true
      if (widgetId.current && window.turnstile) window.turnstile.remove(widgetId.current)
      widgetId.current = null
    }
  }, [sent])

  const resetChallenge = () => {
    setToken('')
    if (widgetId.current && window.turnstile) window.turnstile.reset(widgetId.current)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (submitting) return
    if (SITE_KEY && !token) {
      setError('Please complete the verification check before sending.')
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
          ...(submissionId.current ? { submissionId: submissionId.current } : {}),
          ...(token ? { turnstileToken: token } : {}),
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
      if (SITE_KEY) resetChallenge()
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
      <p className="k-h2">Message received</p>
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
      {challengeError && (
        <div role="alert" className="contact-error">The verification check could not load. Please reload the page or use one of the direct contact options.</div>
      )}
      {error && <div role="alert" className="contact-error">{error}</div>}
      <div className="contact-submit">
        <span className="k-mono">Typically replied within 2–3 business days.</span>
        <button type="submit" className="k-btn k-btn--primary" data-magnetic="" disabled={submitting} aria-disabled={submitting}>
          {submitting ? 'Sending…' : 'Send message'}<span className="k-tri" aria-hidden="true" />
        </button>
      </div>
    </form>
  )
}
