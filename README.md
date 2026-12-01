# Zedy Hans Madridano — Portfolio

A responsive Next.js portfolio for sharing background, selected work, skills, and contact information.

## Requirements

- Node.js 22.13 or newer
- pnpm 10.14.0

## Run locally

```powershell
pnpm install --frozen-lockfile
Copy-Item .env.example .env.local
# Set NEXT_PUBLIC_SITE_URL to the local address or leave it at http://localhost:3000
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). Stop the server with `Ctrl+C` before starting another copy.

## Validate and build

```powershell
pnpm lint
pnpm typecheck
pnpm audit
pnpm build
pnpm start
```

## Deploy to Vercel

1. Import the Git repository into Vercel.
2. Set **Root Directory** to `portfolio`.
3. Use Node.js 22.x and pnpm 10.14.0.
4. Set `NEXT_PUBLIC_SITE_URL` to the canonical HTTPS URL for the production site.
5. Deploy. Vercel supplies `VERCEL_URL` for preview builds; previews are marked `noindex`.

`NEXT_PUBLIC_CONTACT_EMAIL` is the published contact address, not a secret. It defaults to the address currently provided by the site owner. Update it in the deployment environment if needed.

## Security and privacy

- The application has no API routes, database, analytics, or third-party runtime scripts.
- Contact uses a `mailto:` link. It opens the visitor’s configured email app; this site does not collect or store message data.
- A per-request nonce Content Security Policy is applied through `proxy.ts`; additional browser security headers are configured in `next.config.ts`.
- Production dependencies are pinned by `pnpm-lock.yaml`. Run `pnpm audit` before deployment and after dependency changes.
- Keep `.env.local` and all real secrets out of version control. Only public, browser-visible configuration should use the `NEXT_PUBLIC_` prefix.

Project details for private work are intentionally limited. Education and credential pages use resume-listed facts; certificate scans and issue dates can be added when available.
