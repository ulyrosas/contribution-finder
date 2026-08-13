# Contribution Finder

Find open-source GitHub issues to contribute to, filtered by skill, difficulty, and recency.

## How it works

Pick your skills → app queries GitHub for matching open issues → filter by difficulty and how recently they were updated.

## Setup

```bash
npm install
echo "VITE_GITHUB_TOKEN=your_token" > .env.local
npm run dev
```

Needs a GitHub personal access token (`VITE_GITHUB_TOKEN`) to query the search API without hitting rate limits.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview the build |
| `npm run lint` | Lint with oxlint |
| `npm test` | Run tests |
| `npm run test:ui` | Vitest UI |
| `npm run test:coverage` | Coverage report |

## Stack

React 19, Vite, Tailwind CSS, Vitest.
