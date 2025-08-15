# LawDrafts Landing — GitHub-ready prototype

This is a Vite + React prototype of the LawDrafts.in landing page you approved.

## What's included
- React app (src/App.jsx) with the landing page
- TailwindCSS configuration (tailwind.config.cjs + postcss.config.cjs)
- Vite config and package.json

## Quick start (locally)
```bash
# 1. clone or unzip
cd lawdrafts_repo

# 2. install
npm install

# 3. run dev server
npm run dev
# open http://localhost:5173
```

## Deploy to Vercel
1. Push this repo to GitHub.
2. On Vercel, import the repo and deploy (Vercel auto-detects Vite).
3. Add your custom domain in Vercel dashboard and follow DNS instructions.

## Notes & next steps
- The project uses minimal local UI primitives so it works without shadcn/ui. You can replace them later.
- I can:
  - add a placeholder AI document builder flow (multi-step form + preview),
  - wire Razorpay & Aadhaar eSign placeholders,
  - set up GitHub Actions or Vercel environment variables.

If you want, I can prepare the multi-step builder and hook up a simple serverless endpoint for generating document previews next.
