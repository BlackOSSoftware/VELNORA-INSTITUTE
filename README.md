# Prime Market Solutions

A Next.js website for Prime Market Solutions: trading signals, learning packages, services, and a professional research-desk experience.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Brand and packages

- Brand: Prime Market Solutions
- Logo assets: `public/logo-diamond.png`, `public/logo-diamond-mark.png` (generated from `assets/logo-diamond.png` by `scripts/process_logo.py`)
- Signal packages: 1 Month $499, 3 Months $1,200, 6 Months $1,900, 1 Year $2,999
- Learning packages: Basic $499, Basic to Advanced $1,100
- Learning format: 20 days of sessions + 1 year of assistance

## Contact settings

Copy `.env.example` to `.env.local` and update:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_CONTACT_EMAIL`
- `NEXT_PUBLIC_CONTACT_PHONE`
- `NEXT_PUBLIC_WHATSAPP` (digits only, with country code)

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — start production server
- `npm run lint` — lint the project
