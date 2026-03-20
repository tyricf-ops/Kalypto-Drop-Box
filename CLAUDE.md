# CLAUDE.md — Polaris Project Instructions

## Project Overview
Polaris is a React + Vite political transparency app prototype. Editorial/newspaper aesthetic with Playfair Display, DM Sans, DM Mono fonts. Cream/gold/ink color palette.

## Tech Stack
- React 18 + React Router v6
- Vite 5 (dev server + build)
- Vanilla CSS (no Tailwind, no CSS-in-JS)
- No backend — all mock data in `src/data/`

## Setup & Run
```bash
npm install
npm run dev
```
Dev server runs on http://localhost:3000

## Project Structure
```
src/
├── main.jsx              # Entry point
├── App.jsx               # Root component, routing, global state
├── components/           # Shared components (Header, Footer)
├── pages/                # Route-level pages (Landing, Survey, Dashboard, OfficialDetail, Accountability)
├── data/                 # Mock data files (surveyQuestions, mockOfficials, mockActions)
├── services/             # API integration layer (opensecrets, congress, unified data)
├── styles/               # Global CSS with design tokens in CSS variables
└── assets/               # Static assets (currently empty)
```

## API Integration
The app uses a unified data service (`src/services/data.js`) that automatically uses live APIs when keys are present in `.env`, falling back to mock data otherwise. Components import from `services/data.js` and never need to know the source.

- `services/opensecrets.js` — OpenSecrets.org API (campaign finance, donors, lobbying)
- `services/congress.js` — Congress.gov API (members, bills, votes)
- `services/data.js` — Unified layer that bridges mock data and live APIs

To enable live data, copy `.env.example` to `.env` and add API keys:
```bash
cp .env.example .env
```

## Key Patterns
- State flows down from App.jsx — `userProfile` is the global state built by the Survey
- Each page has a co-located .css file (e.g. Dashboard.jsx + Dashboard.css)
- Design tokens are CSS custom properties in `styles/global.css` under `:root`
- Mock data is structured to mirror real API response shapes from OpenSecrets and Congress.gov
- All data files export plain JS arrays/objects — no async, no fetch yet

## Routes
- `/` — Landing page
- `/survey` — Alignment survey (builds userProfile)
- `/dashboard` — Political profile + matched officials (requires userProfile)
- `/official/:id` — Individual official detail page
- `/accountability` — Promise tracker with filters

## Style Rules
- Never use Inter, Roboto, or system fonts
- Gold (#c9a84c) is the primary accent
- Red (#b83232) = Republican, Blue (#2b4c8c) = Democrat, Gold = Independent
- All UI labels use DM Mono uppercase with letter-spacing
- Cards have white background with 1px border, no border-radius beyond 2px
- Newspaper/editorial tone — not startup SaaS aesthetic

## When Making Changes
- Keep components in their existing file structure
- New shared components go in `src/components/`
- New page-level routes go in `src/pages/` with co-located CSS
- New data sources go in `src/data/`
- New API integrations go in `src/services/` with a matching export in `services/data.js`
- Maintain the existing CSS variable system — don't hardcode colors
- Dashboard has search (name/state/committee), party filters (All/Dem/Rep/Ind), and sort (alignment/accountability/funding/name)
- All new filter/search UI should follow the `.filter-pill` and `.search-bar` patterns in Dashboard.css
