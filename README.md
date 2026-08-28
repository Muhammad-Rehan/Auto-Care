# Auto Care

A responsive automotive services website for Auto Care in Hackney, East London. The site presents vehicle sales, servicing, MOT testing, bodywork and mechanical repairs, with direct phone and WhatsApp contact actions throughout.

## Features

- Responsive marketing website built with Next.js App Router
- Service pages for sales, servicing, MOT, bodywork and repairs
- Detailed service guides for diagnostics, tyres, wheel alignment, air conditioning, electrics and seasonal checks
- Contact and enquiry form with input validation
- PostgreSQL enquiry storage through Drizzle ORM
- WhatsApp and telephone call-to-action links
- Customer reviews, FAQs, local area information and structured SEO metadata
- Responsive navigation with mobile menu and sticky mobile CTA
- Shared Auto Care branding, logo and favicon from `public/icon.png` and `public/favicon.png`

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Drizzle ORM and PostgreSQL
- Framer Motion
- Lucide React

## Requirements

- Node.js 20 or newer
- npm
- PostgreSQL, if enquiry persistence is required

## Getting Started

Install dependencies:

```bash
npm install
```

Create a local environment file named `.env.local`:

```env
DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DATABASE_NAME
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in a browser.

## Available Commands

```bash
npm run dev        # Start the development server
npm run build      # Create a production build
npm run start      # Start the production server
npm run lint       # Run ESLint
npm run typecheck  # Run TypeScript without emitting files
```

## Database

The database schema is defined in `src/db/schema.ts`. The application reads `DATABASE_URL` at runtime and stores submitted enquiries in PostgreSQL.

Drizzle Kit uses `drizzle.config.ts`. It also reads `DATABASE_URL`, so database credentials are not stored in the repository. Run Drizzle commands only after configuring the environment variable.

The health endpoint is available at:

```text
GET /api/health
```

The enquiry endpoint accepts:

```text
POST /api/enquiries
```

It validates the visitor's name, phone number, selected service, message and optional vehicle details before attempting to save the enquiry.

## Project Structure

```text
src/
  app/            App Router pages, layouts, metadata and API routes
  components/     Shared UI components
  db/             Drizzle database client and schema
  lib/            Site data, SEO helpers, FAQs, services and utilities
public/           Static assets such as the logo and favicon
```

Main routes include `/`, `/sales`, `/services`, `/mot`, `/bodywork`, `/repairs`, `/about`, `/reviews`, `/guides` and `/contact`.

## Environment and Secrets

Never commit `.env`, `.env.local`, database passwords, API keys or private certificates. These files and common secret formats are excluded by `.gitignore`. Use deployment-provider environment settings for production values.

`NEXT_PUBLIC_SITE_URL` is safe to expose in the browser because it is a public URL. `DATABASE_URL` must remain server-side and private.

## Deployment Notes

Build the project with:

```bash
npm run build
```

Set `DATABASE_URL` and `NEXT_PUBLIC_SITE_URL` in the hosting provider before starting the production server. The application expects a reachable PostgreSQL database for enquiry persistence; failed database writes are returned as accepted but not stored so that WhatsApp contact remains available.
