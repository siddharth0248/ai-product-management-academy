# AI Product Management Academy

A public-facing learning platform prototype for aspiring AI Product Managers.

## What's included

- 12-module curriculum based on the learning outcomes in the IBM certificate outline shared by the project owner, with original lesson material.
- Interactive curriculum navigation and a first full lesson.
- Knowledge check with immediate feedback.
- Project portfolio and capstone brief.
- AI tutor endpoint using the OpenAI Responses API.
- Browser-local progress persistence (no account required for this prototype).

## Run locally

1. Install Node.js 20 or newer.
2. Copy `.env.example` to `.env.local`.
3. Add an OpenAI API key to `.env.local` if you want the live tutor.
4. Install dependencies and start:

```bash
npm install
npm run dev
```

Open http://localhost:3000.

The course, dashboard, lesson navigation, quiz, and browser-local progress work without an API key. The tutor displays a setup message until the server key is configured.

## Deploy

Deploy this repository as a Next.js app on Vercel or another Node-compatible host. Add `OPENAI_API_KEY` and optionally `OPENAI_MODEL` as server-side environment variables in the hosting dashboard. Do not commit `.env.local`.

## Current MVP limitations

- Progress is saved in the current browser only. It is not yet synced across devices or shared with an instructor.
- No sign-in or learner identity yet.
- The AI endpoint is a starter integration, not production-hardened. Before unrestricted public launch, add rate limiting, abuse protection (e.g. CAPTCHA/Turnstile), request logging with privacy controls, and usage budgets.
- The initial curriculum map is present; Module 1 has the most complete lesson content. Expand the remaining modules with reviewed lessons, examples, and assessments before describing the program as a complete 100-hour course.
- AI feedback is formative coaching, not an accredited certification or official IBM credential.

## Suggested next milestones

1. Expand all 12 modules into complete lessons, quizzes, and assignments.
2. Add Supabase Auth + Postgres for learner profiles and cross-device progress.
3. Add admin/instructor tools, cohorts, and progress analytics.
4. Add curated free resources and a versioned course-content review process.
5. Add production safeguards and deploy a public URL.

## Architecture

- Next.js App Router / React / TypeScript: web application.
- `app/api/tutor/route.ts`: server-side AI tutor.
- `lib/course.ts`: curriculum source of truth.
- `localStorage`: prototype progress persistence.
- Future: Supabase Auth/Postgres for identities and progress.

## Learning program design

The curriculum is an original course organized into four stages:
1. Product management foundations (Modules 1–4)
2. AI foundations (Modules 5–8)
3. AI product management (Modules 9–12)
4. Applied portfolio projects and a final capstone

Learners should demonstrate application through artifacts, not merely finish videos or read definitions.
