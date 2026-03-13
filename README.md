# The Burrito Factory Website (Next.js App Router)

Production-ready restaurant website built with Next.js, TypeScript, and Tailwind CSS.

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Serverless catering endpoint (`app/api/catering/route.ts`)

## Project Structure

- `app/` - routes, layout, metadata, API handlers
- `components/` - reusable page sections and UI components
- `lib/` - shared logic and config composition
- `lib/config/restaurant.config.ts` - restaurant content
- `lib/config/brand.config.ts` - brand colors
- `public/images/` - static image assets

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Build and lint checks:

```bash
npm run lint
npm run build
```

## Environment Variables

Set these in `.env.local` and in Vercel project settings.

Public runtime values:

- `NEXT_PUBLIC_ORDER_URL`
- `NEXT_PUBLIC_PHONE`
- `NEXT_PUBLIC_INSTAGRAM_URL`
- `NEXT_PUBLIC_FACEBOOK_URL`
- `NEXT_PUBLIC_FORM_ENDPOINT` (optional, defaults to `/api/catering`)

Server-only values for catering email delivery:

- `RESEND_API_KEY`
- `CATERING_TO_EMAIL`
- `CATERING_FROM_EMAIL`

## Deploying to Vercel

1. Push repository to GitHub/GitLab/Bitbucket.
2. Import project in Vercel.
3. Add required environment variables.
4. Deploy with default Next.js build settings.

No structural changes are required for deployment.

## Content Updates

Edit these files for content or branding changes:

- `lib/config/restaurant.config.ts`
- `lib/config/brand.config.ts`
- `public/images/` (see `public/images/README.md` for recommended dimensions)
