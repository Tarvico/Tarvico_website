import assert from 'node:assert/strict'
import test from 'node:test'
import { onRequestOptions, onRequestPost } from '../functions/api/contact.js'
import { LIMITS, singleLine } from '../tarvico-website/functions/api/contact.js'

const url = 'https://www.tarvico.com/api/contact'
const origin = new URL(url).origin
const ID = '6f1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d'
const submission = { name: 'Test <Sender>', email: 'test@example.com', type: 'General', message: 'One <two>\nThree', submissionId: ID }
// Cloudflare's published Turnstile test secrets (always pass / always fail / token already spent).
const TEST_SECRET = { pass: '1x0000000000000000000000000000000AA', fail: '2x0000000000000000000000000000000AA', spent: '3x0000000000000000000000000000000AA' }
const DUMMY_TOKEN = 'XXXX.DUMMY.TOKEN.XXXX'
const SITEVERIFY = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'
const RESEND = 'https://api.resend.com/emails'
const CONFIGURED = { RESEND_API_KEY: 'local-test-only', TURNSTILE_SECRET_KEY: TEST_SECRET.pass }

function post(body, env = {}, headers = {}, target = url) {
  const request = new Request(target, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: new URL(target).origin, 'CF-Connecting-IP': '203.0.113.7', ...headers },
    body,
  })
  return onRequestPost({ request, env })
}

const json = value => JSON.stringify(value)
const noNetwork = t => t.mock.method(globalThis, 'fetch', () => { throw new Error('Unexpected outbound request') })

// Siteverify as documented for the dummy test secrets: pass, fail, and "timeout-or-duplicate".
function siteverify(form) {
  const secret = form.get('secret')
  if (secret === TEST_SECRET.pass) return Response.json({ success: true, hostname: 'example.com', 'error-codes': [] })
  if (secret === TEST_SECRET.spent) return Response.json({ success: false, 'error-codes': ['timeout-or-duplicate'] })
  return Response.json({ success: false, 'error-codes': ['invalid-input-response'] })
}

test('root Pages route rejects invalid submissions before contacting any provider', async t => {
  const fetch = noNetwork(t)
  for (const body of ['{', '{}', '[]', 'null', '{"name":3,"email":true,"message":[]}', json({ ...submission, email: 'invalid' }), json({ ...submission, type: [] })]) {
    assert.equal((await post(body)).status, 400, body)
  }
  assert.equal((await post(json(submission))).status, 503)
  assert.equal(fetch.mock.callCount(), 0)
})

test('preflight answers without reflecting any origin', async () => {
  const preflight = await onRequestOptions({ request: new Request(url, { method: 'OPTIONS', headers: { Origin: 'https://evil.example' } }) })
  assert.equal(preflight.status, 204)
  assert.equal(preflight.headers.get('Access-Control-Allow-Origin'), null)
})

test('origin validation: same origin and configured origins only', async t => {
  noNetwork(t)
  assert.equal((await post(json(submission), {}, { Origin: 'https://evil.example' })).status, 403)
  assert.equal((await post(json(submission), {}, { Origin: 'null' })).status, 403)
  const noOrigin = new Request(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: json(submission) })
  assert.equal((await onRequestPost({ request: noOrigin, env: {} })).status, 403)
  // An explicitly configured extra origin passes the origin check, then stops at the missing secrets.
  assert.equal((await post(json(submission), { CONTACT_ALLOWED_ORIGINS: 'https://tarvico.com' }, { Origin: 'https://tarvico.com' })).status, 503)
  const denied = await post(json(submission), {}, { Origin: 'https://evil.example' })
  assert.equal(denied.headers.get('Access-Control-Allow-Origin'), null)
})

test('hostnames: with CONTACT_HOSTNAMES set, *.pages.dev requests never reach a provider', async t => {
  const fetch = noNetwork(t)
  const env = { ...CONFIGURED, CONTACT_HOSTNAMES: 'www.tarvico.com,tarvico.com' }
  const body = json({ ...submission, turnstileToken: DUMMY_TOKEN })
  // A direct request to the production alias or a deployment URL, with a matching forged Origin.
  for (const target of ['https://tarvico-website.pages.dev/api/contact', 'https://0123abcd.tarvico-website.pages.dev/api/contact']) {
    assert.equal((await post(body, env, {}, target)).status, 403, target)
  }
  assert.equal(fetch.mock.callCount(), 0)
})

test('content type, payload size and field limits', async t => {
  noNetwork(t)
  assert.equal((await post(json(submission), {}, { 'Content-Type': 'text/plain' })).status, 415)
  assert.equal((await post('name=a', {}, { 'Content-Type': 'application/x-www-form-urlencoded' })).status, 415)
  assert.equal((await post(json({ ...submission, message: 'x'.repeat(LIMITS.body) }))).status, 413)
  // A streamed body with no Content-Length is cut off at the byte limit (multi-byte text counts in bytes).
  const big = new TextEncoder().encode(json({ ...submission, message: 'é'.repeat(LIMITS.body / 2) }))
  const stream = new ReadableStream({ start(c) { for (let i = 0; i < big.length; i += 4096) c.enqueue(big.slice(i, i + 4096)); c.close() } })
  const chunked = new Request(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: origin }, body: stream, duplex: 'half' })
  assert.equal((await onRequestPost({ request: chunked, env: {} })).status, 413)
  for (const extra of [
    { message: 'x'.repeat(LIMITS.message + 1) },
    { name: 'x'.repeat(LIMITS.name + 1) },
    { email: `${'x'.repeat(250)}@example.com` },
    { email: 'a@b.com\r\nBcc: x@y.com' },
    { type: 'Free money' },
    { submissionId: 'not-a-uuid' },
    { submissionId: undefined },
    { turnstileToken: 'x'.repeat(LIMITS.token + 1) },
    { company: 5 },
  ]) {
    assert.equal((await post(json({ ...submission, ...extra }))).status, 400, Object.keys(extra)[0])
  }
})

test('honeypot submissions are dropped silently', async t => {
  const fetch = noNetwork(t)
  const res = await post(json({ ...submission, company: 'Acme bots' }), CONFIGURED)
  assert.equal(res.status, 200)
  assert.deepEqual(await res.json(), { success: true })
  assert.equal(fetch.mock.callCount(), 0)
})

test('header injection: subject text is a single line', () => {
  assert.equal(singleLine('Ann\r\nBcc: x@y.com\u0000'), 'Ann Bcc: x@y.com')
})

test('valid submissions: Siteverify, then one provider call with an idempotency key and a required receipt', async t => {
  const logs = t.mock.method(console, 'error', () => {})
  const env = { ...CONFIGURED, TO_EMAIL: 'inbox@example.com' }
  const keys = []
  const fetch = t.mock.method(globalThis, 'fetch', async (endpoint, request) => {
    if (endpoint === SITEVERIFY) return siteverify(request.body)
    assert.equal(endpoint, RESEND)
    assert.equal(request.method, 'POST')
    assert.equal(request.headers.Authorization, 'Bearer local-test-only')
    keys.push(request.headers['Idempotency-Key'])
    const payload = JSON.parse(request.body)
    assert.deepEqual(payload.to, ['inbox@example.com'])
    assert.equal(payload.from, 'Tarvico Contact <noreply@updates.tarvico.com>')
    assert.equal(payload.reply_to, submission.email)
    assert.equal(payload.subject, '[General] Inquiry from Test Bcc: x@y.com — Tarvico')
    assert.match(payload.html, /One &lt;two&gt;<br \/>Three/)
    return Response.json({ id: 'local-test-receipt' })
  })
  const body = json({ ...submission, name: 'Test\r\nBcc: x@y.com', turnstileToken: DUMMY_TOKEN })

  const accepted = await post(body, env)
  assert.equal(accepted.status, 200)
  assert.deepEqual(await accepted.json(), { success: true })
  assert.equal(accepted.headers.get('Cache-Control'), 'no-store')
  assert.deepEqual(fetch.mock.calls.map(c => c.arguments[0]), [SITEVERIFY, RESEND])

  // A retry of the same message (new token, same submission id) carries the same idempotency key,
  // so the provider returns the original result instead of sending a second email.
  await post(body, env)
  assert.deepEqual(keys, [`tarvico-contact-${ID}`, `tarvico-contact-${ID}`])

  for (const providerResponse of [
    Response.json({ id: '' }),
    new Response('unexpected response', { status: 200 }),
    Response.json({ error: 'Sensitive provider diagnostic' }, { status: 403 }),
  ]) {
    fetch.mock.mockImplementation(async (endpoint, init) => (endpoint === SITEVERIFY ? siteverify(init.body) : providerResponse))
    const failure = await post(body, env)
    // Never 502: Cloudflare would replace the JSON with its own error page on the zone.
    assert.equal(failure.status, 503)
    const result = await failure.json()
    assert.match(result.error, /Please try again/)
    assert.equal(result.code, `provider_${providerResponse.status}`)
    assert.doesNotMatch(JSON.stringify(result), /Sensitive/)
  }
  // Resend's error name (a fixed identifier) is logged; its free-text message is not.
  fetch.mock.mockImplementation(async (endpoint, init) => (endpoint === SITEVERIFY ? siteverify(init.body) : Response.json({ statusCode: 403, name: 'validation_error', message: 'Sensitive test@example.com' }, { status: 403 })))
  assert.deepEqual(await (await post(body, env)).json(), { error: 'Your message could not be sent. Please try again or use one of the direct contact options.', code: 'provider_403' })
  assert.deepEqual(logs.mock.calls.at(-1).arguments.slice(1), [403, 'validation_error'])
  fetch.mock.mockImplementation(async (endpoint, init) => { if (endpoint === SITEVERIFY) return siteverify(init.body); throw new Error('Sensitive exception') })
  const unreachable = await post(body, env)
  assert.equal(unreachable.status, 503)
  assert.equal((await unreachable.json()).code, 'provider_unreachable')
  assert.equal(logs.mock.callCount(), 5)
  assert.doesNotMatch(JSON.stringify(logs.mock.calls.map(call => call.arguments)), /Sensitive|test@example\.com|local-test-only|DUMMY/)
})

test('Turnstile configured: a direct API request cannot send without a valid, unspent token', async t => {
  t.mock.method(console, 'error', () => {})
  const calls = []
  const fetch = t.mock.method(globalThis, 'fetch', async (endpoint, init) => {
    calls.push(endpoint)
    if (endpoint === SITEVERIFY) {
      assert.equal(init.body.get('response'), DUMMY_TOKEN)
      assert.equal(init.body.get('remoteip'), '203.0.113.7')
      assert.match(init.body.get('idempotency_key'), /^[0-9a-f-]{36}$/)
      return siteverify(init.body)
    }
    return Response.json({ id: 'local-test-receipt' })
  })
  const withToken = json({ ...submission, turnstileToken: DUMMY_TOKEN })

  // Missing token: rejected without any outbound call.
  assert.equal((await post(json(submission), CONFIGURED)).status, 400)
  assert.equal(fetch.mock.callCount(), 0)

  // Valid token: Siteverify first, then exactly one provider call.
  assert.equal((await post(withToken, CONFIGURED)).status, 200)
  assert.deepEqual(calls, [SITEVERIFY, RESEND])

  // Invalid token, and an expired or already-used token ("timeout-or-duplicate"): no email.
  for (const secret of [TEST_SECRET.fail, TEST_SECRET.spent]) {
    calls.length = 0
    const res = await post(withToken, { ...CONFIGURED, TURNSTILE_SECRET_KEY: secret })
    assert.equal(res.status, 400, secret)
    assert.match((await res.json()).error, /verify/)
    assert.deepEqual(calls, [SITEVERIFY])
  }
})

test('Turnstile in production: hostname and action must match this site', async t => {
  t.mock.method(console, 'error', () => {})
  const env = { ...CONFIGURED, CONTACT_HOSTNAMES: 'www.tarvico.com,tarvico.com' }
  const body = json({ ...submission, turnstileToken: DUMMY_TOKEN })
  const verdicts = [
    [{ success: true, hostname: 'example.com' }, 400],                          // test keys: no action, wrong host
    [{ success: true, hostname: 'www.tarvico.com' }, 400],                      // no action
    [{ success: true, hostname: 'www.tarvico.com', action: 'login' }, 400],     // another widget action
    [{ success: true, hostname: 'evil.example', action: 'contact' }, 400],      // token minted elsewhere
    [{ success: true, hostname: 'www.tarvico.com', action: 'contact' }, 200],   // this site's widget
  ]
  for (const [result, status] of verdicts) {
    const fetch = t.mock.method(globalThis, 'fetch', async endpoint => (endpoint === SITEVERIFY ? Response.json(result) : Response.json({ id: 'local-test-receipt' })))
    assert.equal((await post(body, env)).status, status, JSON.stringify(result))
    fetch.mock.restore()
  }
})

test('Turnstile: wrong action and Siteverify outage fail closed', async t => {
  t.mock.method(console, 'error', () => {})
  const body = json({ ...submission, turnstileToken: DUMMY_TOKEN })
  const fetch = t.mock.method(globalThis, 'fetch', async () => Response.json({ success: true, action: 'login', hostname: 'www.tarvico.com' }))
  assert.equal((await post(body, CONFIGURED)).status, 400)
  fetch.mock.mockImplementation(async () => { throw new Error('network down') })
  assert.equal((await post(body, CONFIGURED)).status, 503)
  fetch.mock.mockImplementation(async () => new Response('<html>', { status: 500 }))
  assert.equal((await post(body, CONFIGURED)).status, 503)
  assert.equal(fetch.mock.calls.filter(c => c.arguments[0] === RESEND).length, 0)
})

test('Turnstile not configured: the other layers apply and one email is sent', async t => {
  t.mock.method(console, 'error', () => {})
  const calls = []
  t.mock.method(globalThis, 'fetch', async endpoint => { calls.push(endpoint); return Response.json({ id: 'local-test-receipt' }) })
  const env = { RESEND_API_KEY: 'local-test-only', CONTACT_HOSTNAMES: 'www.tarvico.com,tarvico.com' }
  // No email key: fail closed, nothing sent.
  assert.equal((await post(json(submission), { CONTACT_HOSTNAMES: env.CONTACT_HOSTNAMES })).status, 503)
  // Hostname, origin and input checks still refuse before any provider call.
  assert.equal((await post(json(submission), env, {}, 'https://tarvico-website.pages.dev/api/contact')).status, 403)
  assert.equal((await post(json(submission), env, { Origin: 'https://evil.example' })).status, 403)
  assert.equal((await post(json({ ...submission, email: 'invalid' }), env)).status, 400)
  assert.deepEqual(calls, [])
  // A valid submission: no Siteverify call, exactly one provider call, with or without a token field.
  assert.equal((await post(json(submission), env)).status, 200)
  assert.deepEqual(calls, [RESEND])
})

test('the email key is sent without surrounding whitespace', async t => {
  t.mock.method(console, 'error', () => {})
  const auth = []
  t.mock.method(globalThis, 'fetch', async (endpoint, init) => { auth.push(init.headers.Authorization); return Response.json({ id: 'local-test-receipt' }) })
  assert.equal((await post(json(submission), { RESEND_API_KEY: ' local-test-only\n' })).status, 200)
  assert.deepEqual(auth, ['Bearer local-test-only'])
  // Whitespace only counts as not configured: nothing is sent.
  assert.equal((await post(json(submission), { RESEND_API_KEY: ' \n' })).status, 503)
  assert.equal(auth.length, 1)
})
