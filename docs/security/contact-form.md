# Contact form: abuse protection

`POST /api/contact` (`tarvico-website/functions/api/contact.js`, re-exported from `functions/api/contact.js`) sends one email through Resend to a fixed inbox. This document covers how it resists spam and abuse, what must be configured before release, and how to roll back.

References: Cloudflare Turnstile ([server-side validation](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/), [client-side rendering](https://developers.cloudflare.com/turnstile/get-started/client-side-rendering/), [testing](https://developers.cloudflare.com/turnstile/troubleshooting/testing/), [CSP](https://developers.cloudflare.com/turnstile/reference/content-security-policy/)), [WAF rate limiting for forms](https://developers.cloudflare.com/use-cases/solutions/protect-sensitive-forms-fraud-abuse/), and Resend [idempotency keys](https://resend.com/docs/dashboard/emails/idempotency-keys).

## Layers

| Threat | Control | Where |
| --- | --- | --- |
| Automated submissions | Cloudflare Turnstile. The widget (action `contact`) issues a single-use token, valid 300 s. The function verifies every token with Siteverify, sending `remoteip` and an `idempotency_key`. Missing, invalid, expired or replayed tokens, or a wrong action, are refused; if Siteverify is unreachable the function refuses too (fails closed). Optional hostname pinning: `TURNSTILE_EXPECTED_HOSTNAMES`. | Function and form |
| Simple bots that fill every field | A honeypot field `company`, placed off-screen, `aria-hidden`, not tabbable. A filled honeypot gets a normal-looking success with no email. | Function and form |
| High-volume or scripted POSTs | A WAF rate limiting rule on the zone (below). The function can't count reliably across isolates without storage, so this belongs at the edge. | Cloudflare dashboard |
| Cross-site use from browsers | Origin check: a POST must come from the request's own origin or an origin in `CONTACT_ALLOWED_ORIGINS`. No `Access-Control-Allow-Origin` is sent, so other origins cannot read responses. CORS alone is not spam protection: non-browser clients can send any Origin, so Turnstile and rate limiting remain necessary. | Function |
| Oversized or malformed payloads | `Content-Type: application/json` only (415 otherwise); body ≤ 16 KB (413); name ≤ 100, email ≤ 254, message ≤ 5000 characters, token ≤ 2048; inquiry type from a fixed list; JSON object only. | Function; `maxLength` on the form |
| Header injection and mail abuse | The recipient is fixed server-side (`TO_EMAIL`). The subject is reduced to one line with control characters removed. Emails with whitespace, angle brackets, commas or line breaks are rejected before use as `reply_to`. The HTML body is escaped. No auto-reply goes to the submitter, so the form cannot send mail to third parties. | Function |
| Duplicate submissions | The submit button is disabled while sending. Each message carries a `submissionId` (UUID) that stays the same across retries of the same text; the function passes it to Resend as `Idempotency-Key`, which Resend honours for 24 hours. Turnstile tokens are single use, and the widget resets after every attempt. | Form and function |
| Information leaks | Errors are short and generic. Provider and Siteverify details are never returned. Logs name the failure only: no token, secret, address or message text. Responses send `Cache-Control: no-store`. | Function |

## Configuration (Cloudflare Pages → Settings → Variables and Secrets)

Never commit values. The site key is public by design; the secret key and API key are not.

| Name | Kind | Production | Preview |
| --- | --- | --- | --- |
| `RESEND_API_KEY` | Secret | Existing value, unchanged | Only for an authorized delivery test |
| `TO_EMAIL` | Plain | Existing value, unchanged | As production |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Build variable (public) | Real widget site key | Real key, or test key `1x00000000000000000000AA` |
| `TURNSTILE_SECRET_KEY` | Secret | Real widget secret | Matching secret, or test secret `1x0000000000000000000000000000000AA` |
| `TURNSTILE_EXPECTED_HOSTNAMES` | Plain | `www.tarvico.com,tarvico.com` | Unset (test keys report `example.com`) |
| `CONTACT_ALLOWED_ORIGINS` | Plain | Unset | Unset |

Turnstile is enforced only when `TURNSTILE_SECRET_KEY` is set, and the widget renders only when `NEXT_PUBLIC_TURNSTILE_SITE_KEY` was set at build time. **Set both, or neither.** A site key without the secret leaves the server unprotected; a secret without the site key makes every submission fail verification.

Widget (Cloudflare dashboard → Turnstile → Add widget): mode Managed; hostnames `tarvico.com` and `www.tarvico.com`, plus the Pages preview hostname if previews should use the real widget; pre-clearance off.

CSP (`tarvico-website/public/_headers`): `https://challenges.cloudflare.com` is added to `script-src` and `frame-src`, as Cloudflare's Turnstile CSP reference requires.

## WAF rate limiting rule (zone `tarvico.com`; not yet created)

Security → Security rules → Create rule → Rate limiting rules:

- Name: `Rate limit contact form submissions`
- Expression: `(http.request.uri.path eq "/api/contact" and http.request.method eq "POST")`
- Characteristics: IP (preset on Free)
- Rate: 5 requests per 10 seconds on Free; on Pro and above, 5 per 1 minute
- Action: Block on Free; Managed Challenge on Pro and above
- Duration: 10 seconds on Free; longer where the plan allows

Counters are per Cloudflare data centre. The rule covers the custom domains only, not `*.pages.dev`. The production alias is covered once its redirect to `https://www.tarvico.com` is active; preview hostnames rely on Turnstile and the function's own checks. Check Security Events after deploying, and loosen the rule if real visitors are blocked.

## Tests

- `node --test tests/contact.test.mjs` runs 9 tests with mocked network calls, so nothing is sent:
  - validation and the preflight response
  - origin, content type, size and field limits
  - honeypot and header injection
  - the provider receipt and the idempotency key
  - Turnstile pass, fail, missing token, hostname pinning, replay, wrong action and outage
- Browser check of the client: build with the test site key and serve the export. `/api/contact` is intercepted in the browser, so no email is sent. The check covers:
  - the widget renders and issues a token
  - the token and `submissionId` are sent
  - a retry keeps its `submissionId` and sends a new token
  - the honeypot is hidden and empty
  - no CSP violations under the branch's CSP

## Release order

1. Create the Turnstile widget, then set `TURNSTILE_SECRET_KEY` (secret) and `NEXT_PUBLIC_TURNSTILE_SITE_KEY` (build variable) for the target environment.
2. Deploy to a preview with test or real keys and verify. With the real secret, an authorized submission must succeed and a replayed token must fail.
3. Create the WAF rate limiting rule.
4. Merge to production only with authorization.

## Rollback

- **Code:** revert the merge commit and redeploy, or roll back to the previous Pages deployment.
- **Turnstile:** removing both Turnstile variables and rebuilding returns to the earlier behaviour (no widget, no verification). The origin, size, honeypot and idempotency protections stay in place.
- **WAF rule:** disable it in Security rules.
