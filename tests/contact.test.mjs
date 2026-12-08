import assert from 'node:assert/strict'
import test from 'node:test'
import { onRequestOptions, onRequestPost } from '../functions/api/contact.js'
import { LIMITS, singleLine } from '../tarvico-website/functions/api/contact.js'

const url = 'https://www.tarvico.com/api/contact'
const origin = new URL(url).origin
const submission = { name: 'Test <Sender>', email: 'test@example.com', type: 'General', message: 'One <two>\nThree' }
// Cloudflare's published Turnstile test secrets (always pass / always fail).
const TEST_SECRET = { pass: '1x0000000000000000000000000000000AA', fail: '2x0000000000000000000000000000000AA' }
const DUMMY_TOKEN = 'XXXX.DUMMY.TOKEN.XXXX'
const SITEVERIFY = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'
const RESEND = 'https://api.resend.com/emails'

function post(body, env = {}, headers = {}) {
  const request = new Request(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: origin, 'CF-Connecting-IP': '203.0.113.7', ...headers },
    body,
  })
  return onRequestPost({ request, env })
}

const json = value => JSON.stringify(value)
const noNetwork = t => t.mock.method(globalThis, 'fetch', () => { throw new Error('Unexpected outbound request') })

test('root Pages route rejects invalid submissions before contacting the provider', async t => {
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
  // An explicitly configured extra origin passes the origin check, then stops at the missing provider key.
  assert.equal((await post(json(submission), { CONTACT_ALLOWED_ORIGINS: 'https://tarvico.com' }, { Origin: 'https://tarvico.com' })).status, 503)
  const denied = await post(json(submission), {}, { Origin: 'https://evil.example' })
  assert.equal(denied.headers.get('Access-Control-Allow-Origin'), null)
})

test('content type, payload size and field limits', async t => {
  noNetwork(t)
  assert.equal((await post(json(submission), {}, { 'Content-Type': 'text/plain' })).status, 415)
  assert.equal((await post('name=a', {}, { 'Content-Type': 'application/x-www-form-urlencoded' })).status, 415)
  assert.equal((await post(json({ ...submission, message: 'x'.repeat(LIMITS.body) }))).status, 413)
  for (const extra of [
    { message: 'x'.repeat(LIMITS.message + 1) },
    { name: 'x'.repeat(LIMITS.name + 1) },
    { email: `${'x'.repeat(250)}@example.com` },
    { email: 'a@b.com\r\nBcc: x@y.com' },
    { type: 'Free money' },
    { submissionId: 'not-a-uuid' },
    { turnstileToken: 'x'.repeat(LIMITS.token + 1) },
    { company: 5 },
  ]) {
    assert.equal((await post(json({ ...submission, ...extra }))).status, 400, Object.keys(extra)[0])
  }
})

test('honeypot submissions are dropped silently', async t => {
  const fetch = noNetwork(t)
  const res = await post(json({ ...submission, company: 'Acme bots' }), { RESEND_API_KEY: 'local-test-only' })
  assert.equal(res.status, 200)
  assert.deepEqual(await res.json(), { success: true })
  assert.equal(fetch.mock.callCount(), 0)
})

test('header injection: subject text is a single line', () => {
  assert.equal(singleLine('Ann\r\nBcc: x@y.com\u0000'), 'Ann Bcc: x@y.com')
})

test('valid submissions use the existing provider and require an acceptance receipt', async t => {
  const logs = t.mock.method(console, 'error', () => {})
  const fakeKey = 'local-test-only'
  const env = { RESEND_API_KEY: fakeKey, TO_EMAIL: 'inbox@example.com' }
  const id = '6f1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d'
  const fetch = t.mock.method(globalThis, 'fetch', async (endpoint, request) => {
    assert.equal(endpoint, RESEND)
    assert.equal(request.method, 'POST')
    assert.equal(request.headers.Authorization, `Bearer ${fakeKey}`)
    assert.equal(request.headers['Idempotency-Key'], `tarvico-contact-${id}`)
    const payload = JSON.parse(request.body)
    assert.deepEqual(payload.to, ['inbox@example.com'])
    assert.equal(payload.reply_to, submission.email)
    assert.equal(payload.subject, '[General] Inquiry from Test Bcc: x@y.com — Tarvico')
    assert.match(payload.html, /One &lt;two&gt;<br \/>Three/)
    return Response.json({ id: 'local-test-receipt' })
  })

  const accepted = await post(json({ ...submission, name: 'Test\r\nBcc: x@y.com', submissionId: id }), env)
  assert.equal(accepted.status, 200)
  assert.deepEqual(await accepted.json(), { success: true })
  assert.equal(accepted.headers.get('Cache-Control'), 'no-store')
  assert.equal(fetch.mock.callCount(), 1)

  for (const providerResponse of [
    Response.json({ id: '' }),
    new Response('unexpected response', { status: 200 }),
    Response.json({ error: 'Sensitive provider diagnostic' }, { status: 403 }),
  ]) {
    fetch.mock.mockImplementationOnce(async () => providerResponse)
    const failure = await post(json(submission), env)
    assert.equal(failure.status, 502)
    const message = (await failure.json()).error
    assert.match(message, /Please try again/)
    assert.doesNotMatch(message, /Sensitive/)
  }
  fetch.mock.mockImplementationOnce(async () => { throw new Error('Sensitive exception') })
  assert.equal((await post(json(submission), env)).status, 502)
  assert.equal(logs.mock.callCount(), 4)
  assert.doesNotMatch(JSON.stringify(logs.mock.calls.map(call => call.arguments)), /Sensitive|test@example\.com|local-test-only/)
})

test('Turnstile: enforced when a secret is configured and verified server-side', async t => {
  t.mock.method(console, 'error', () => {})
  const calls = []
  const fetch = t.mock.method(globalThis, 'fetch', async (endpoint, init) => {
    calls.push(endpoint)
    if (endpoint === SITEVERIFY) {
      const form = init.body
      assert.equal(form.get('response'), DUMMY_TOKEN)
      assert.equal(form.get('remoteip'), '203.0.113.7')
      assert.match(form.get('idempotency_key'), /^[0-9a-f-]{36}$/)
      const pass = form.get('secret') === TEST_SECRET.pass
      // Shapes documented for the dummy test keys.
      return Response.json(pass ? { success: true, hostname: 'example.com', 'error-codes': [] } : { success: false, 'error-codes': ['invalid-input-response'] })
    }
    return Response.json({ id: 'local-test-receipt' })
  })
  const base = { RESEND_API_KEY: 'local-test-only' }

  // Missing token: rejected without any outbound call.
  assert.equal((await post(json(submission), { ...base, TURNSTILE_SECRET_KEY: TEST_SECRET.pass })).status, 400)
  assert.equal(fetch.mock.callCount(), 0)

  // Passing token: Siteverify first, then exactly one provider call.
  const ok = await post(json({ ...submission, turnstileToken: DUMMY_TOKEN }), { ...base, TURNSTILE_SECRET_KEY: TEST_SECRET.pass })
  assert.equal(ok.status, 200)
  assert.deepEqual(calls, [SITEVERIFY, RESEND])

  // Failing token: no email.
  calls.length = 0
  const bad = await post(json({ ...submission, turnstileToken: DUMMY_TOKEN }), { ...base, TURNSTILE_SECRET_KEY: TEST_SECRET.fail })
  assert.equal(bad.status, 400)
  assert.match((await bad.json()).error, /verify/)
  assert.deepEqual(calls, [SITEVERIFY])

  // Hostname pinning: test keys report example.com, so a production hostname list rejects them.
  calls.length = 0
  const pinned = await post(json({ ...submission, turnstileToken: DUMMY_TOKEN }), { ...base, TURNSTILE_SECRET_KEY: TEST_SECRET.pass, TURNSTILE_EXPECTED_HOSTNAMES: 'www.tarvico.com,tarvico.com' })
  assert.equal(pinned.status, 400)
  assert.deepEqual(calls, [SITEVERIFY])
})

test('Turnstile: replayed token, wrong action and outage all fail closed', async t => {
  t.mock.method(console, 'error', () => {})
  const env = { RESEND_API_KEY: 'local-test-only', TURNSTILE_SECRET_KEY: TEST_SECRET.pass }
  const body = json({ ...submission, turnstileToken: DUMMY_TOKEN })
  const fetch = t.mock.method(globalThis, 'fetch', async () => Response.json({ success: false, 'error-codes': ['timeout-or-duplicate'] }))
  assert.equal((await post(body, env)).status, 400)
  fetch.mock.mockImplementation(async () => Response.json({ success: true, action: 'login', hostname: 'www.tarvico.com' }))
  assert.equal((await post(body, env)).status, 400)
  fetch.mock.mockImplementation(async () => { throw new Error('network down') })
  assert.equal((await post(body, env)).status, 503)
  fetch.mock.mockImplementation(async () => new Response('<html>', { status: 500 }))
  assert.equal((await post(body, env)).status, 503)
  assert.equal(fetch.mock.calls.filter(c => c.arguments[0] === RESEND).length, 0)
})
