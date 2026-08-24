# Deploying Blueprint to Vercel

The app is **local-first** right now: every module stores its data in the
browser (`localStorage`), auth is disabled (`AUTH_REQUIRED = false`), and the
production build needs **no environment variables**. That makes the first
deploy a genuine one-click, no-config job.

## First deploy (~2 minutes, one time)

1. Go to <https://vercel.com/new>.
2. **Import Git Repository** → pick `navid-sahraei/blueprint`.
   (If Vercel can't see it, click *Adjust GitHub App Permissions* and grant
   access to this repo.)
3. Vercel auto-detects **Next.js**. Leave every setting at its default:
   - Framework preset: Next.js
   - Build command: `next build` (default)
   - Output: default
   - **Environment Variables: none** — skip this section entirely.
4. Click **Deploy**.

You'll get a production URL like `blueprint-xxxx.vercel.app` serving the
latest version (currently v7). Every push to `main` re-deploys it
automatically.

## Keeping the previous versions live too

Each version is its own git branch (`v1.0-snapshot` … `v7.0-color-reactbits`),
and Vercel gives every branch its **own preview URL** — so nothing gets
overwritten:

- **Production** (`main`) = the latest version.
- To get a live URL for an older version, open the Vercel project →
  **Deployments** → **Create Deployment** (or the branch dropdown) and deploy
  the branch you want, e.g. `v4.0-redesign`. Vercel builds it at a distinct
  `…-git-v4-0-redesign-….vercel.app` URL.

Alternatively, pushing any new commit to a version branch triggers a preview
deploy for it automatically.

## Running it locally instead

No account needed — it's the same interactive app:

```bash
pnpm install
pnpm dev
# open http://localhost:3000
```

Every one of the eleven modules is reachable at `/app/<module>` and fully
usable; there is no paywall in the code (the "Pro" badges are cosmetic).

## When you're ready to add real accounts + sync

The only things that then need Vercel env vars are Supabase:

```
NEXT_PUBLIC_SUPABASE_URL=…
NEXT_PUBLIC_SUPABASE_ANON_KEY=…
```

…and flipping `AUTH_REQUIRED` to `true` in `src/lib/flags.ts`. Until then, the
public deploy runs fully without them.
