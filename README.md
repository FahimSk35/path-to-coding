# Path To Coding

**Adaptive Programming Learning & Career Guidance System** (CSE-300 project).

Pick a career goal → take a skill assessment → see your skill gaps vs. what the career needs → follow a dependency-ordered learning roadmap that updates as you progress.

Built with Next.js (App Router), TypeScript, Tailwind CSS, Postgres (Neon) and Drizzle ORM.

## Features
- Email/password accounts (bcrypt + signed cookie session)
- Assessment with questions from the database, scored on the server
- Skill gap detection against career targets (with approximate job-posting share per skill)
- Skill dependency graph → ordered roadmap, progress tracking, resource recommendations
- AI-assisted development included as a skill

## Run locally
```bash
npm install
npm run db:setup   # creates tables + seeds data (uses an embedded dev DB when DATABASE_URL is empty)
npm run dev
```
Open http://localhost:3000

## Deploy (Vercel + Neon)
1. Create a free Neon Postgres database, copy its connection string.
2. Locally: put it in `.env.local` as `DATABASE_URL=...` and run `npm run db:setup` once.
3. Import this repo in Vercel and set env vars `DATABASE_URL` and `AUTH_SECRET` (see `.env.example`).

Note: job-market percentages in `src/db/seedData.ts` are approximate estimates.
