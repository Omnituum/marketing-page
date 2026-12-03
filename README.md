# Omnituum Marketing

Source of the [omnituum.com](https://omnituum.com/) website.

## What This Is

A static two-page site built with Vite:

- `/`: the home page (problem, approach, technology, assurance summary, contact);
- `/security/`: security and assurance.

Inquiries go to an ordinary email address. The site has no inquiry forms. Visits are measured with Cloudflare Web Analytics, which Cloudflare adds to the served pages; it is not part of the build.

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

No environment variables are needed.

## Checks

- `pnpm check:claims`: the copy lint for public wording.
- `pnpm check:brand`: verifies the vendored brand files against `scripts/brand-allowlist.mjs`, and keeps colour on the design tokens.
- `pnpm check:publication`: blocks private records and internal identifiers from outgoing commits.
- `pnpm check:brand:selftest` and `pnpm check:publication:selftest`: negative controls for the two checks above.

## Repository Structure

```
omnituum-marketing/
├── index.html                   # Home page entry
├── security/index.html          # /security/ entry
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
