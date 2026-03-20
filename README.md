# Polaris — Political Profile Builder

A nonpartisan political transparency platform that connects personal interests to elected officials' actions. Built with React + Vite.

## Project Structure

```
polaris/
├── index.html                  # Root HTML
├── package.json                # Dependencies
├── vite.config.js              # Vite configuration
├── src/
│   ├── main.jsx                # React entry point
│   ├── App.jsx                 # Root component with routing
│   ├── components/
│   │   ├── Header.jsx          # Sticky header with nav
│   │   ├── Header.css
│   │   ├── Footer.jsx          # Footer with data sources
│   │   └── Footer.css
│   ├── pages/
│   │   ├── Landing.jsx         # Homepage / hero
│   │   ├── Landing.css
│   │   ├── Survey.jsx          # 6-question alignment survey
│   │   ├── Survey.css
│   │   ├── Dashboard.jsx       # Political profile + matched officials
│   │   ├── Dashboard.css
│   │   ├── OfficialDetail.jsx  # Individual official deep dive
│   │   ├── OfficialDetail.css
│   │   ├── Accountability.jsx  # Promise tracker + verification
│   │   └── Accountability.css
│   ├── data/
│   │   ├── surveyQuestions.js   # Survey question bank
│   │   ├── mockOfficials.js     # Mock elected officials
│   │   └── mockActions.js       # Mock legislative actions
│   ├── styles/
│   │   └── global.css           # Design system + CSS variables
│   └── assets/                  # Images, icons (empty for now)
```

## Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## Screens

1. **Landing** — Hero, core principles, CTA to start survey
2. **Survey** — 6-question alignment survey that builds a political interest profile
3. **Dashboard** — Two-column layout: matched officials (left) + relevant activity feed (right)
4. **Official Detail** — Deep dive on any official: alignment score, accountability score, funding breakdown, action timeline
5. **Accountability** — Promise tracker with status filters (Kept / Partial / In Progress / Broken)

## Design System

- **Fonts**: Playfair Display (display), DM Sans (body), DM Mono (UI/labels)
- **Palette**: Cream paper background, ink text, gold accents, red (R), blue (D), gold (I)
- **Aesthetic**: Editorial / newspaper — approachable but professional

## Data Architecture (Current: Mock Data)

All data is currently mock/static in `src/data/`. The next step is wiring up real data sources:

- **OpenSecrets API** — Campaign finance, donor data, lobbying
- **Congress.gov API** — Bills, votes, member info
- **ProPublica Congress API** — Voting records, statements
- **FollowTheMoney.org** — State-level campaign finance
- **FactCheck.org / PolitiFact** — Claim verification reference

## Next Steps

- [ ] Wire up OpenSecrets API for real donor/funding data
- [ ] Integrate Congress.gov API for live voting records
- [ ] Add geolocation to auto-detect user's representatives
- [ ] Build the mascot character system
- [ ] Implement the full verification pipeline with source citations
- [ ] Add user accounts for saving profiles and tracking over time
- [ ] Mobile responsive polish pass
- [ ] Rollout calendar + feedback trial rounds
