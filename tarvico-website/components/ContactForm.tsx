'use client'

// Contact form: submission logic is unchanged from the previous site
// (POST /api/contact, success only on an explicit acceptance receipt).
import { useState } from 'react'

const types = ['Investor Inquiry', 'Enterprise Partnership', 'Press & Media', 'Career Inquiry', 'General']

export default function ContactForm() {
  const [sent, setSent] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({ name: '', email: '', type: '', message: '' })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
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
    }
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
          <input id="contact-name" name="name" autoComplete="name" className="k-input" type="text" required
            value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Your name" />
        </div>
        <div className="k-field">
          <label htmlFor="contact-email">Email</label>
          <input id="contact-email" name="email" autoComplete="email" className="k-input" type="email" required
            value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="your@email.com" />
        </div>
      </div>
      <div className="k-field">
        <label htmlFor="contact-type">Inquiry type</label>
        <select id="contact-type" name="type" className="k-input" value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}>
          <option value="">Select inquiry type</option>
          {types.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>
      <div className="k-field">
        <label htmlFor="contact-message">Message</label>
        <textarea id="contact-message" name="message" className="k-input" required rows={6}
          value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} placeholder="Tell us about your inquiry..." />
      </div>
      {error && <div role="alert" className="contact-error">{error}</div>}
      <div className="contact-submit">
        <span className="k-mono">Typically replied within 2–3 business days.</span>
        <button type="submit" className="k-btn k-btn--primary" data-magnetic="" disabled={submitting}>
          {submitting ? 'Sending…' : 'Send message'}<span className="k-tri" aria-hidden="true" />
        </button>
      </div>
    </form>
  )
}
