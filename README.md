# SafeCircle — Women's Safety App Prototype

A women's safety app inspired by Life360 and Find My iPhone. Four pages:

- **Map** — fake live map of your circle, notification bell, recenter button.
- **Circle** — add / edit / remove members, see last-seen, status, battery.
- **Safe Mode** — start a tracked trip with a live countdown, voice-safeword copy, and an "I've arrived" 2FA flow.
- **Settings** — edit profile, change safeword, configure auto-alerts, location sharing, sign out / reset.

All state persists in `localStorage` (no backend). 

## Running locally

```bash
npm install
npm run dev
```

Open http://localhost:5173. The layout is constrained to `max-w-md` so on desktop it looks phone-shaped; on mobile it fills the screen.

## Building for production

```bash
npm run build
```

The static site is emitted to `dist/`.

## Deploying for free

### Recommended: Vercel

1. Push this repo to GitHub.
2. Go to https://vercel.com → **Add New… → Project** → import the repo.
3. Vercel auto-detects Vite. Confirm:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Click **Deploy**. Done — you'll get a `*.vercel.app` URL with HTTPS. Every push to `main` redeploys automatically.

### Alternative: Netlify drag-and-drop

1. Run `npm run build` locally.
2. Visit https://app.netlify.com/drop and drop the `dist/` folder.
3. Netlify gives you a public URL instantly. To re-deploy, drop a fresh `dist/` again, or connect the GitHub repo for auto-deploys.

### Alternative: Cloudflare Pages

1. Push to GitHub → https://dash.cloudflare.com/?to=/:account/pages → **Create application → Connect to Git**.
2. Build command: `npm run build`. Output: `dist`.

### Alternative: GitHub Pages

Requires a small config change because the site won't be served at the domain root. In [vite.config.ts](vite.config.ts) add `base: '/<your-repo-name>/'`, then use a GitHub Actions workflow to publish `dist/` to the `gh-pages` branch. Vercel is much easier — only do this if it's a hard requirement.

## Tech stack

Vite + React 18 + React Router 7 + Tailwind v4 + shadcn/ui + sonner toasts. No backend, no native APIs — the "map", voice listening, and SMS alerts are all faked for user testing.
