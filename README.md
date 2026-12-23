# 日本語 Journey — Japanese Language Learning App

A gamified Japanese-learning platform for absolute beginners, designed to grow from kana foundations to advanced JLPT preparation. The initial frontend foundation is available on the `feat/initial-learning-app` branch.

## Product vision

Help learners build lasting Japanese skills through structured lessons, active recall, spaced repetition, practical exercises, and an AI tutor—while making progress visible and motivating.

## Current starter experience

- Responsive learning dashboard and academic-inspired rank display.
- Interactive five-vowel Hiragana lesson with answer feedback.
- Browser-local demo XP and lesson completion tracking.
- Practice landing page and beginner module roadmap.

Authentication, database-backed profiles, AI tutoring, and production progress synchronization are planned but not implemented.

## Core experience

- **Learn:** Hiragana, katakana, vocabulary, kanji, grammar, reading, and listening.
- **Practice:** Interactive quizzes, sentence building, review sessions, and JLPT-style tests.
- **Remember:** Flashcards and spaced repetition.
- **Get help:** An AI tutor that explains, corrects, translates, and practices Japanese with the learner.
- **Progress:** XP, streaks, achievements, learning analytics, and promotion exams.
- **Personalize:** Individual accounts and private learning progress.

## Two independent progression systems

1. **Academic-inspired rank:** 小学生 (elementary) → 中学生 (junior high) → 高校生 (high school) → 大学生 (university) → 大学院生 (graduate school).
2. **JLPT proficiency:** N5 → N4 → N3 → N2 → N1.

These systems are tracked independently. The school-stage ranks are a motivational learning metaphor, not a claim that a foreign learner's Japanese ability equals a Japanese student's academic or native-language ability. Rank promotions should depend on demonstrated mastery, not XP alone.

## Planned technology

- Next.js + TypeScript
- Responsive custom CSS design system (Tailwind/shadcn not yet added)
- Neon PostgreSQL and Neon Auth
- OpenAI API with server-side AI routes
- Vercel deployment
- GitHub for source control and milestone tracking
- Vitest and Playwright for testing

Technology choices will be validated during implementation before production credentials or migrations are added.

## Project tracking

- [Product specification](docs/PRODUCT_SPEC.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)
- [Progress checklist](docs/PROGRESS.md)

## Database setup

See [docs/DATABASE.md](docs/DATABASE.md) for Neon pooled/direct connection setup and schema migration instructions. Copy `.env.example` to `.env.local`; never commit real database credentials.

## Local development

Requirements: Node.js 20.9 or newer and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Useful checks:

```bash
npm run typecheck
npm run lint
npm run build
```

The current lesson stores demo progress in this browser's localStorage. It is not account-backed and will not sync across devices. Authentication, database persistence, AI tutoring, and production user data are not implemented yet.

## Development principles

- Beginner-first, accurate Japanese explanations.
- Accessible, responsive, calm interface; gamification should support learning rather than distract.
- Server-side protection for secrets and AI requests.
- Every user's learning data must be isolated and authorized.
- No XP-only rank promotions; assess retention and skill mastery.
- Test critical learning, authentication, and data-access flows before release.
