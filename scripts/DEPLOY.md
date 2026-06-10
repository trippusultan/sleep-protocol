# Deploy Sleep Protocol

## 1. Initialize Git

```bash
cd /c/Users/Spoidy/sleep-protocol
git init
git add .
git commit -m "feat: initial v0.1 — landing page + 4 core features"
git branch -M main
```

## 2. Create a Free Repo on GitHub

- Go to https://github.com/new
- Name it: `sleep-protocol`
- Don't add README/.gitignore
- Create repo

Then:

```bash
git remote add origin https://github.com/<YOUR-USERNAME>/sleep-protocol.git
git push -u origin main
```

## 3. Deploy on Vercel (recommended, easiest)

1. Go to https://vercel.com/new
2. Import the `sleep-protocol` repo
3. Framework preset: Vite
4. Build command: `npm run build` (already set)
5. Output directory: `dist`
6. Click Deploy

Done. You'll get a URL like `https://sleep-protocol.vercel.app` in ~60 seconds.

### Optional: Custom domain
- Buy `sleep-protocol.app` or similar on Namecheap/Cloudflare
- Add it in Vercel settings → Domains

## 4. Alternative: Netlify Drop

If Git push fails or you're in a hurry:
```bash
cd /c/Users/Spoidy/sleep-protocol
npm run build
```
Then drag the `dist/` folder onto https://app.netlify.com/drop

No account required for preview. Sign up to keep the URL.

## 5. After Deploy

- Update the waitlist to a real email capture: convertkit, beehiiv, or even a Google Form for $0
- Add the deployed URL to your TikTok bio
- Start Batch 1 of TikTok scripts (see `scripts/TIKTOK-SCRIPTS.md`)

## 6. Future Additions

- Add PWA manifest for installable home screen icon
- Replace localStorage waitlist with Resend API or Formspree
- Add Stripe/Lemonsqueezy checkout when you're ready for $5/mo Pro
