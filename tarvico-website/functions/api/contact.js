/**
 * Cloudflare Pages Function — POST /api/contact
 *
 * Environment variables (Cloudflare Pages → Settings → Variables and Secrets; never commit values):
 *   RESEND_API_KEY        secret   Resend API key. Without it the endpoint answers 503.
 *   TURNSTILE_SECRET_KEY  secret   Optional. When set, every submission must carry a valid Turnstile
 *                                  token (Siteverify). Pair it with the public NEXT_PUBLIC_TURNSTILE_SITE_KEY
 *                                  build variable of the same widget, and set both together. When unset,
 *                                  the hostname, origin, input, honeypot and idempotency layers still apply.
 *   TO_EMAIL              plain    Destination inbox. Defaults to info@tarvico.com.
 *   CONTACT_HOSTNAMES     plain    Comma-separated hostnames the endpoint serves, e.g.
 *                                  "www.tarvico.com,tarvico.com". When set (Production), requests to any
 *                                  other hostname (the *.pages.dev aliases) are refused, so every send
 *                                  passes the zone's WAF rate limiting rule, and Siteverify must report one
 *                                  of these hostnames and the "contact" action. Leave unset where
 *                                  Turnstile test keys are used (they report example.com).
 *   CONTACT_ALLOWED_ORIGINS       plain, optional  Extra comma-separated origins allowed besides the
 *                                  request's own origin. Not needed for the site's own form.
 *
 * The "from" address must be on a domain verified in the Resend account.
 *
 * Layers, in order: hostname, content type, body size, origin, JSON shape and field limits, honeypot,
 * configuration, Turnstile Siteverify (when configured), then one Resend call with an idempotency key. Rate limiting
 * belongs at the edge (a WAF rate limiting rule on the zone); see docs/security/contact-form.md.
 * No state is kept in memory: duplicates are stopped by single-use Turnstile tokens and by Resend's
 * idempotency keys, both enforced by the providers across all instances.
 */

// Sent from the updates.tarvico.com subdomain, the domain verified in Resend.
const FROM_EMAIL = 'Tarvico Contact <noreply@updates.tarvico.com>'
const SITEVERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'
const TURNSTILE_ACTION = 'contact'

export const LIMITS = Object.freeze({ body: 16 * 1024, name: 100, email: 254, message: 5000, token: 2048 })
export const INQUIRY_TYPES = Object.freeze(['Investor Inquiry', 'Enterprise Partnership', 'Press & Media', 'Career Inquiry', 'General'])

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const EMAIL = /^[^\s@<>()",;:\\[\]]+@[^\s@<>()",;:\\[\]]+\.[^\s@<>()",;:\\[\]]+$/
// C0 controls except tab, newline and carriage return, plus DEL and C1.
const CONTROL = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F]/
const CONTROL_ALL = new RegExp(CONTROL.source, 'g')

const BASE_HEADERS = { 'Cache-Control': 'no-store' }

function reply(body, status) {
  return Response.json(body, { status, headers: BASE_HEADERS })
}

const GENERIC_INVALID = 'Please check the form and try again.'

const fail = {
  contentType: () => reply({ error: 'Unsupported request.' }, 415),
  tooLarge: () => reply({ error: 'Your message is too long. Please shorten it and try again.' }, 413),
  origin: () => reply({ error: 'This request is not allowed.' }, 403),
  host: () => reply({ error: 'This request is not allowed.' }, 403),
  invalid: (msg = GENERIC_INVALID) => reply({ error: msg }, 400),
  verify: () => reply({ error: 'We could not verify this submission. Please complete the check and try again.' }, 400),
  unavailable: () => reply({ error: 'The contact service is temporarily unavailable. Please use one of the direct contact options.' }, 503),
  // 503, not 502: on the zone, Cloudflare replaces a 502 from the site with its own HTML error page,
  // which hides this message from the form. `code` carries only the provider's HTTP status.
  provider: code => reply({ error: 'Your message could not be sent. Please try again or use one of the direct contact options.', code }, 503),
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/** One line of plain text, safe for a mail subject: no line breaks or control characters. */
export function singleLine(value) {
  return String(value).replace(/[\r\n\t]+/g, ' ').replace(CONTROL_ALL, '').replace(/\s{2,}/g, ' ').trim()
}

function listEnv(value) {
  return String(value || '').split(',').map(s => s.trim()).filter(Boolean)
}

/** True when CONTACT_HOSTNAMES is unset, or lists the hostname this request was made to. */
export function hostAllowed(request, env) {
  const hosts = listEnv(env?.CONTACT_HOSTNAMES)
  return !hosts.length || hosts.includes(new URL(request.url).hostname)
}

/** Reads at most `limit` bytes of the body. Returns the text, or null when the body is larger. */
async function readCapped(request, limit) {
  if (!request.body) return ''
  const reader = request.body.getReader()
  const chunks = []
  let size = 0
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    size += value.byteLength
    if (size > limit) { await reader.cancel().catch(() => {}); return null }
    chunks.push(value)
  }
  const bytes = new Uint8Array(size)
  let at = 0
  for (const c of chunks) { bytes.set(c, at); at += c.byteLength }
  return new TextDecoder().decode(bytes)
}

/** Same-origin requests, plus any origin listed in CONTACT_ALLOWED_ORIGINS. A missing Origin is refused. */
export function originAllowed(request, env) {
  const origin = request.headers.get('origin')
  if (!origin) return false
  let parsed
  try { parsed = new URL(origin) } catch { return false }
  if (parsed.origin === new URL(request.url).origin) return true
  return listEnv(env?.CONTACT_ALLOWED_ORIGINS).includes(parsed.origin)
}

function buildEmailHtml({ name, email, type, message }) {
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br />')
  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8" /></head>
<body style="font-family: Arial, sans-serif; color: #222; max-width: 600px; margin: 0 auto; padding: 2rem;">
  <div style="border-left: 3px solid #C9A447; padding-left: 1rem; margin-bottom: 2rem;">
    <p style="margin: 0; font-size: 0.75rem; letter-spacing: 0.15em; text-transform: uppercase; color: #888;">
      Tarvico Contact Form
    </p>
    <h1 style="margin: 0.25rem 0 0; font-size: 1.3rem; font-weight: 400;">
      New ${escapeHtml(type || 'General')} Inquiry
    </h1>
  </div>

  <table style="width: 100%; border-collapse: collapse; margin-bottom: 1.5rem;">
    <tr>
      <td style="padding: 0.5rem 0; color: #888; font-size: 0.85rem; width: 100px;">Name</td>
      <td style="padding: 0.5rem 0; font-size: 0.9rem;">${escapeHtml(name)}</td>
    </tr>
    <tr>
      <td style="padding: 0.5rem 0; color: #888; font-size: 0.85rem;">Email</td>
      <td style="padding: 0.5rem 0; font-size: 0.9rem;">
        <a href="mailto:${escapeHtml(email)}" style="color: #C9A447;">${escapeHtml(email)}</a>
      </td>
    </tr>
    <tr>
      <td style="padding: 0.5rem 0; color: #888; font-size: 0.85rem;">Type</td>
      <td style="padding: 0.5rem 0; font-size: 0.9rem;">${escapeHtml(type || 'Not specified')}</td>
    </tr>
  </table>

  <div style="background: #f7f7f5; padding: 1.25rem; border-radius: 2px; font-size: 0.9rem; line-height: 1.7;">
    ${safeMessage}
  </div>

  <p style="margin-top: 2rem; font-size: 0.75rem; color: #aaa;">
    Sent via tarvico.com — reply directly to this email to respond to ${escapeHtml(name)}.
  </p>
</body>
</html>`
}

/** Validates and normalises a parsed body. Returns { value } or { error }. */
export function validateSubmission(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return { error: GENERIC_INVALID }
  const { name, email, type, message, company, submissionId, turnstileToken } = body

  if (![name, email, message].every(v => typeof v === 'string' && v.trim())) return { error: 'Name, email, and message are required.' }
  for (const v of [type, company, submissionId, turnstileToken]) {
    if (v != null && typeof v !== 'string') return { error: GENERIC_INVALID }
  }

  const cleanName = singleLine(name)
  const cleanEmail = email.trim()
  const cleanMessage = message.replace(/\r\n?/g, '\n').replace(CONTROL_ALL, '').trim()
  const cleanType = type ? singleLine(type) : ''

  if (!cleanName || cleanName.length > LIMITS.name) return { error: `Please enter a name of up to ${LIMITS.name} characters.` }
  if (cleanEmail.length > LIMITS.email || !EMAIL.test(cleanEmail) || CONTROL.test(cleanEmail)) return { error: 'Invalid email address.' }
  if (!cleanMessage || cleanMessage.length > LIMITS.message) return { error: `Please keep your message under ${LIMITS.message} characters.` }
  if (cleanType && !INQUIRY_TYPES.includes(cleanType)) return { error: 'Invalid inquiry type.' }
  // Every message carries a client-generated id, so every send has an idempotency key.
  if (!submissionId || !UUID.test(submissionId)) return { error: GENERIC_INVALID }
  if (turnstileToken && turnstileToken.length > LIMITS.token) return { error: GENERIC_INVALID }

  return {
    value: {
      name: cleanName, email: cleanEmail, type: cleanType, message: cleanMessage,
      honeypot: typeof company === 'string' && company.trim() !== '',
      submissionId,
      turnstileToken: turnstileToken || null,
    },
  }
}

/** Calls Siteverify. Returns 'ok', 'rejected' or 'unavailable'. Never logs the token or the secret. */
export async function verifyTurnstile(token, request, env) {
  if (!token) return 'rejected'
  const form = new FormData()
  form.append('secret', env.TURNSTILE_SECRET_KEY)
  form.append('response', token)
  const ip = request.headers.get('CF-Connecting-IP')
  if (ip) form.append('remoteip', ip)
  form.append('idempotency_key', crypto.randomUUID())

  let result
  try {
    const res = await fetch(SITEVERIFY_URL, { method: 'POST', body: form, signal: AbortSignal.timeout(8000) })
    result = await res.json()
  } catch {
    console.error('Contact verification service unreachable.')
    return 'unavailable'
  }
  if (result?.success !== true) return 'rejected'
  const hostnames = listEnv(env.CONTACT_HOSTNAMES)
  if (hostnames.length) {
    // Production: the token must come from this site's widget, rendered on one of its hostnames.
    if (result.action !== TURNSTILE_ACTION || !hostnames.includes(result.hostname)) return 'rejected'
  } else if (result.action != null && result.action !== TURNSTILE_ACTION) {
    // Test keys report no action; a real token from another widget action is still refused.
    return 'rejected'
  }
  return 'ok'
}

export async function onRequestPost(context) {
  const { request, env } = context

  if (!hostAllowed(request, env)) return fail.host()

  const contentType = (request.headers.get('content-type') || '').split(';')[0].trim().toLowerCase()
  if (contentType !== 'application/json') return fail.contentType()

  const declared = Number(request.headers.get('content-length'))
  if (Number.isFinite(declared) && declared > LIMITS.body) return fail.tooLarge()

  if (!originAllowed(request, env)) return fail.origin()

  let raw
  try { raw = await readCapped(request, LIMITS.body) } catch { return fail.invalid() }
  if (raw === null) return fail.tooLarge()

  let body
  try { body = JSON.parse(raw) } catch { return fail.invalid('Invalid JSON body.') }

  const checked = validateSubmission(body)
  if (checked.error) return fail.invalid(checked.error)
  const submission = checked.value

  // Honeypot: a field people never see or fill. Answer as if accepted so automated senders learn nothing.
  if (submission.honeypot) return reply({ success: true }, 200)

  // Fail closed: without the email key nothing is sent.
  // Trimmed: a key saved with a stray space or line break would otherwise reach Resend as an invalid key (401).
  const apiKey = typeof env?.RESEND_API_KEY === 'string' ? env.RESEND_API_KEY.trim() : ''
  if (!apiKey) {
    console.error('Contact endpoint is not configured: RESEND_API_KEY')
    return reply({ error: 'Email service is not configured. Please contact us directly.' }, 503)
  }

  // Turnstile is enforced once its secret is configured.
  if (env?.TURNSTILE_SECRET_KEY) {
    const verdict = await verifyTurnstile(submission.turnstileToken, request, env)
    if (verdict === 'unavailable') return fail.unavailable()
    if (verdict !== 'ok') return fail.verify()
  }

  const toEmail = env?.TO_EMAIL || 'info@tarvico.com'
  const headers = { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` }
  // Resend keeps idempotency keys for 24 hours, so a retried or double-sent form sends one email.
  headers['Idempotency-Key'] = `tarvico-contact-${submission.submissionId}`

  const resendPayload = {
    from: FROM_EMAIL,
    to: [toEmail],
    reply_to: submission.email,
    subject: singleLine(`[${submission.type || 'General'}] Inquiry from ${submission.name} — Tarvico`),
    html: buildEmailHtml(submission),
  }

  let resendRes
  try {
    resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers,
      body: JSON.stringify(resendPayload),
    })
  } catch (err) {
    console.error('Contact email provider request failed.', err?.name || 'Error')
    return fail.provider('provider_unreachable')
  }

  const receipt = await resendRes.json().catch(() => null)
  if (!resendRes.ok || typeof receipt?.id !== 'string' || !receipt.id.trim()) {
    // Resend's error name is a fixed identifier such as "validation_error"; its message can echo
    // submitted data, so only the status and the name are logged.
    const name = typeof receipt?.name === 'string' && /^[a-z_]{1,64}$/.test(receipt.name) ? receipt.name : 'unknown'
    console.error('Contact email provider did not confirm acceptance.', resendRes.status, name)
    return fail.provider(`provider_${resendRes.status}`)
  }

  return reply({ success: true }, 200)
}

// The site's own form is same-origin and never preflights. No Access-Control-Allow-Origin header is
// sent, so other origins cannot read responses, and the origin check above refuses their POSTs.
export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: { Allow: 'POST, OPTIONS', 'Cache-Control': 'no-store' } })
}
