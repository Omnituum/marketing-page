# Omnituum Marketing

Source of the [omnituum.com](https://omnituum.com/) website.

## What This Is

A static two-page site built with Vite:

- `/`: the home page (problem, approach, technology, assurance summary, contact);
- `/security/`: security and assurance.

Inquiries go through the contact form or an ordinary email address. The form posts to this site's own `/api/contact` Cloudflare Pages Function, which forwards one ordinary email to our inbox through Resend, an email delivery service; copies exist in the receiving mailbox and in the service's delivery records. Visits are measured with Cloudflare Web Analytics, which Cloudflare adds to the served pages; it is not part of the build.

## Getting Started

**Prerequisites:** Node.js >= 20, pnpm

```bash
# Install dependencies
pnpm install --frozen-lockfile

# Start dev server (port 3000)
pnpm dev

# Build (runs the claims and brand checks first)
pnpm build

# Preview the build
pnpm preview
```

No environment variables are needed for the static pages or the build. The contact function needs the deployment configuration below; without it the form refuses submissions (HTTP 503) rather than pretending success.

## Contact Function Configuration

`functions/api/contact.ts` runs as a Cloudflare Pages Function. It fails closed: if any of the following is missing, it answers 503 and sends nothing. Values are set in the Cloudflare Pages project, never committed.

| Setting | Kind | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | encrypted variable | Resend API key, restricted to sending |
| `CONTACT_TO_EMAIL` | variable | inbox that receives submissions |
| `CONTACT_FROM_EMAIL` | variable | sender on a Resend-verified domain |
| `INTAKE_IP_SALT` | encrypted variable | salt for the hashed per-IP rate-limit key |
| `INTAKE_RATE` | KV namespace binding | transient per-IP rate-limit counters (5 per 10 minutes) |
| `ALLOWED_ORIGINS` | variable, optional | comma-separated origin allow-list; set it to `https://omnituum.com,https://www.omnituum.com` in production (unset means every origin is accepted) |

The function stores no submissions: the only write is a TTL'd rate-limit counter keyed by a salted SHA-256 hash of the client IP. It logs no addresses, no message contents and no secrets.

## Checks

- `pnpm check:claims`: the copy lint for public wording.
- `pnpm check:contact`: behavioural check of the contact function's response paths, run with stubbed env, KV and fetch (part of `pnpm build`).
- `pnpm check:brand`: verifies the vendored brand files against `scripts/brand-allowlist.mjs`, and keeps colour on the design tokens.
- `pnpm check:publication`: blocks private records and internal identifiers from outgoing commits.
- `pnpm check:brand:selftest` and `pnpm check:publication:selftest`: negative controls for the two checks above.

## Repository Structure

```
omnituum-marketing/
├── index.html                   # Home page entry
├── security/index.html          # /security/ entry
├── functions/api/contact.ts     # Contact-form Pages Function (email via Resend)
├── src/
│   ├── main.tsx                 # Home page mount
│   ├── security-main.tsx        # /security/ mount
│   ├── components/              # Page sections, header and footer
│   ├── content/site.ts          # Shared wording: contact, status labels
│   └── brand/v1/                # Vendored brand files (see PROVENANCE.json)
├── public/                      # Favicons, share card, robots.txt, sitemap.xml
└── scripts/                     # Claims, brand and publication checks; brand sync
```

## Tech Stack

React 18 + TypeScript, Vite, Tailwind CSS.

## License

[MIT](LICENSE)
