# VC Precision AI Scout MVP

## Overview
A venture capital sourcing and enrichment platform. Discover, enrich, and manage companies with live AI-powered enrichment, lists, and saved searches.

## Features
- Sidebar navigation + global search
- Companies: search, filter, sort, paginate
- Company profile: overview, enrichment, notes, save-to-list
- Lists: create, manage, export (CSV/JSON), localStorage persistence
- Saved searches: create, manage, localStorage persistence
- Live enrichment: server-side API, never exposes keys to browser
- Responsive, premium UI (Tailwind CSS)

## Getting Started

### 1. Clone and Install
```sh
git clone <your-repo-url>
cd <project-folder>
npm install
```

### 2. Environment Variables
Copy `.env.example` to `.env.local` and add your enrichment provider API key if needed:
```sh
cp .env.example .env.local
```

### 3. Run Locally
```sh
npm run dev
```
Visit [http://localhost:3000](http://localhost:3000)

## Deployment
Deploy to [Vercel](https://vercel.com/) (recommended) or Netlify. Environment variables are supported.

## Environment Variables
- `ENRICHMENT_API_KEY` — Your enrichment provider API key (never exposed to browser)

## Data
- Mock companies: `lib/mockCompanies.json`
- All lists, notes, and saved searches are stored in browser localStorage

## Security
- All enrichment is server-side only (`/api/enrich`)
- No API keys are ever sent to the browser
- Only public pages are scraped

## Architecture
See the North Star diagram for aspirational flow. This MVP implements:
- UI/UX workflows
- One live enrichment path (server-side)
- Local caching and persistence

## License
MIT
