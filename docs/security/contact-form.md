# Contact form: abuse protection

`POST /api/contact` (`tarvico-website/functions/api/contact.js`, re-exported from `functions/api/contact.js`) sends one email through Resend to a fixed inbox. This document covers how it resists spam and abuse, what must be configured before release, and how to roll back.

References: Cloudflare Turnstile ([server-side validation](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/), [client-side rendering](https://developers.cloudflare.com/turnstile/get-started/client-side-rendering/), [hostname management](https://developers.cloudflare.com/turnstile/additional-configuration/hostname-management/), [testing](https://developers.cloudflare.com/turnstile/troubleshooting/testing/), [CSP](https://developers.cloudflare.com/turnstile/reference/content-security-policy/)), [WAF rate limiting rules](https://developers.cloudflare.com/waf/rate-limiting-rules/), [Pages custom domains and zone settings](https://developers.cloudflare.com/pages/configuration/custom-domains/), [Pages bindings](https://developers.cloudflare.com/pages/functions/bindings/), and Resend [idempotency keys](https://resend.com/docs/dashboard/emails/idempotency-keys).

## Layers

| Threat | Control | Where |
| --- | --- | --- |
| Automated submissions | Cloudflare Turnstile, **enforced once configured** (launch release 2026-12-08: not yet configured; see below). The widget (action `contact`) issues a single-use token, valid 300 s. The function verifies every token with Siteverify, sending `remoteip` and an `idempotency_key`. Missing, invalid, expired or replayed tokens are refused. With `TURNSTILE_SECRET_KEY` unset, no token is required and the other layers still apply. If Siteverify is unreachable the function refuses too (fails closed). In Production, `CONTACT_HOSTNAMES` also requires the token's hostname to be one of the site's and its action to be `contact`. | Function and form |
| Requests sent straight to the API | Every send needs a Turnstile token that passed Siteverify, whatever client sent it. With `CONTACT_HOSTNAMES` set, requests to any other hostname (the `tarvico-website.pages.dev` alias and per-deployment `*.tarvico-website.pages.dev` URLs, which run with Production variables) are refused with 403 before anything else. So every request that can send email comes through the `tarvico.com` zone and its WAF rate limiting rule. | Function |
| Simple bots that fill every field | A honeypot field `company`, placed off-screen, `aria-hidden`, not tabbable. A filled honeypot gets a normal-looking success with no email. | Function and form |
| High-volume or scripted POSTs | A WAF rate limiting rule on the `tarvico.com` zone (below). Pages Functions do not offer the Workers Rate Limiting binding, and the function keeps no counters of its own, so this belongs at the edge. | Cloudflare dashboard |
| Cross-site use from browsers | Origin check: a POST must come from the request's own origin or an origin in `CONTACT_ALLOWED_ORIGINS`. No `Access-Control-Allow-Origin` is sent, so other origins cannot read responses. CORS alone is not spam protection: non-browser clients can send any Origin, so Turnstile and rate limiting remain necessary. | Function |
| Oversized or malformed payloads | `Content-Type: application/json` only (415 otherwise). The body is read as a stream and cut off at 16 KB (413), whether or not a `Content-Length` is sent. Name ≤ 100, email ≤ 254, message ≤ 5000 characters, token ≤ 2048. Inquiry type comes from a fixed list. JSON object only. | Function; `maxLength` on the form |
| Header injection and mail abuse | The recipient is fixed server-side (`TO_EMAIL`). The subject is reduced to one line with control characters removed. Emails with whitespace, angle brackets, commas or line breaks are rejected before use as `reply_to`. The HTML body is escaped. No auto-reply goes to the submitter, so the form cannot send mail to third parties. | Function |
| Duplicate submissions | Each message must carry a `submissionId` (UUID) that stays the same across retries of the same text. The function passes it to Resend as `Idempotency-Key`; Resend honours it for 24 hours and returns the original result for a repeat. Turnstile tokens are single use, and the widget resets after every attempt. Both checks are enforced by the providers across every Cloudflare location. Nothing depends on in-memory state. | Form and function |
| Information leaks | Errors are short and generic. Provider and Siteverify details are never returned. Logs name the failure only: no token, secret, address or message text. Responses send `Cache-Control: no-store`. | Function |

## Configuration (Cloudflare Pages → Settings → Variables and Secrets)

Never commit values. The site key is public by design; the secret key and API key are not.

| Name | Kind | Production | Preview |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Build variable (public) | Real widget site key | Test key `1x00000000000000000000AA`, or the real key if the preview hostname is on the widget |
| `TURNSTILE_SECRET_KEY` | Secret | Real widget secret | Matching test secret `1x0000000000000000000000000000000AA`, or the real secret |
| `RESEND_API_KEY` | Secret | Existing value, unchanged | Unset, except for an authorized delivery test |
| `TO_EMAIL` | Plain | Existing value, unchanged | The authorized test recipient, during a delivery test only |
| `CONTACT_HOSTNAMES` | Plain | `www.tarvico.com,tarvico.com` | Unset (test keys report `example.com`) |
| `CONTACT_ALLOWED_ORIGINS` | Plain | Unset | Unset |

The endpoint sends nothing unless `RESEND_API_KEY` is set (503 otherwise). Turnstile is optional: the form renders the widget only when `NEXT_PUBLIC_TURNSTILE_SITE_KEY` was set at build time, and the endpoint requires a token only when `TURNSTILE_SECRET_KEY` is set. **Set the pair together** (secret and site key of one widget), then rebuild; setting only the secret makes every submission fail verification.

Widget (Cloudflare dashboard → Turnstile → Add widget): mode Managed; hostnames `tarvico.com` and `www.tarvico.com` (add a preview hostname only to test the real widget there); pre-clearance off.

CSP (`tarvico-website/public/_headers`): `https://challenges.cloudflare.com` is added to `script-src` and `frame-src`, as Cloudflare's Turnstile CSP reference requires. The script itself loads only on `/contact`, when the form mounts.

## WAF rate limiting rule (zone `tarvico.com`; not yet created)

Security → Security rules → Create rule → Rate limiting rules:

- Name: `Rate limit contact form submissions`
- Expression: `(http.request.uri.path eq "/api/contact" and http.request.method eq "POST")`
- Characteristics: IP (preset on Free)
- Rate: 5 requests per 10 seconds on Free; on Pro and above, 5 per 1 minute
- Action: Block on Free; Managed Challenge on Pro and above
- Duration: 10 seconds on Free; longer where the plan allows

Counters are per Cloudflare data centre. The rule applies to requests through the zone, that is the proxied custom domains `www.tarvico.com` and `tarvico.com`. It does not apply to `*.pages.dev`. With `CONTACT_HOSTNAMES` set in Production, the function refuses `*.pages.dev` requests itself, so the zone rule cannot be bypassed by calling a `pages.dev` URL. Preview deployments keep their own variables; leave `RESEND_API_KEY` unset there except during an authorized test. Check Security Events after deploying, and loosen the rule if real visitors are blocked.

## Tests

- `node --test tests/contact.test.mjs` runs 11 tests with mocked network calls, so nothing is sent. They cover:
  - validation and the preflight response
  - origin, hostname restriction, content type, streamed and declared body size, and field limits
  - honeypot and header injection
  - the provider receipt, and the idempotency key across retries
  - fail-closed Turnstile:
    - missing secret, missing token
    - Cloudflare's test secrets: pass, fail, and spent (`timeout-or-duplicate`)
    - production hostname and action
    - Siteverify outage
- Browser check of the client: build with the test site key and serve the export. `/api/contact` is intercepted in the browser, so no email is sent. The check covers:
  - the widget renders and issues a token
  - the token and `submissionId` are sent
  - a retry keeps its `submissionId` and sends a new token
  - the honeypot is hidden and empty
  - keyboard operation, focus and announcements
  - no CSP violations under the branch's CSP
- Test keys prove the integration only. Real-key validation (a real token, hostname and action, and one authorized delivery) needs the Tarvico account configuration and is recorded separately.

## Release order

1. Create the Turnstile widget, then set `TURNSTILE_SECRET_KEY` (secret), `NEXT_PUBLIC_TURNSTILE_SITE_KEY` (build variable) and `CONTACT_HOSTNAMES` (Production) for the target environment.
2. Deploy to a preview with test or real keys and verify. With the real secret, an authorized submission must succeed and a replayed token must fail.
3. Create the WAF rate limiting rule.
4. Merge to production only with authorization.

## Rollback

- **Code:** revert the merge commit and redeploy, or roll back to the previous Pages deployment. Both return the endpoint to its earlier behaviour (no Turnstile, no hostname restriction).
- **Turnstile outage (once configured):** the form refuses to send and shows the direct contact options. To restore sending quickly, remove `TURNSTILE_SECRET_KEY` and `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and redeploy, or roll back the deployment.
- **WAF rule:** disable it in Security rules.
