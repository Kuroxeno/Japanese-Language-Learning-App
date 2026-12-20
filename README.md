# 日本語 Journey — Japanese Language Learning App

A gamified Japanese-learning platform for absolute beginners, designed to grow from kana foundations to advanced JLPT preparation.

## Product vision

Help learners build lasting Japanese skills through structured lessons, active recall, spaced repetition, practical exercises, and an AI tutor—while making progress visible and motivating.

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
- Tailwind CSS and shadcn/ui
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

## Local development

The application scaffold is being built. Setup instructions will be added once the runnable app and dependency versions are committed.

## Development principles

- Beginner-first, accurate Japanese explanations.
- Accessible, responsive, calm interface; gamification should support learning rather than distract.
- Server-side protection for secrets and AI requests.
- Every user's learning data must be isolated and authorized.
- No XP-only rank promotions; assess retention and skill mastery.
- Test critical learning, authentication, and data-access flows before release.
