# Architecture

## Proposed stack

- Next.js App Router and TypeScript
- Tailwind CSS; shadcn/ui components where useful
- Neon PostgreSQL
- Neon Auth, subject to validation of guest and email sign-in requirements
- OpenAI API called only from server-side routes
- Vercel hosting
- Zod for input validation
- Vitest for unit/integration tests; Playwright for end-to-end tests

Versions and provider capabilities must be checked when the runnable scaffold is created. Never expose API keys in browser code.

## High-level request flow

1. Browser requests a page or submits an action.
2. Next.js server verifies the session.
3. Server validates input with Zod.
4. Server authorizes access to the requested user's records.
5. Server reads/writes PostgreSQL or calls the AI provider.
6. Response returns only the data needed by the client.

## Database implementation

The first Neon schema is defined in `src/db/schema.ts` with a checked-in SQL baseline at `drizzle/0000_initial_schema.sql`. Runtime queries use a lazy, server-only `pg` pool and Drizzle instance from `src/db/index.ts`. Configure `DATABASE_URL` with Neon's pooled endpoint for application traffic and `DATABASE_URL_UNPOOLED` with the direct endpoint for schema operations. See `docs/DATABASE.md` for setup. Never commit credentials.

The schema stores provider-issued stable user IDs and keeps school-inspired rank progression separate from JLPT progress. The baseline includes identity/profile, curriculum, lesson completion, vocabulary, kanji, grammar, flashcard scheduling, quiz attempts, XP ledger, daily activity, achievements, AI conversation history, and rank-promotion history.

## Data domains

Initial logical entities:

- users / auth identities
- student_profiles
- academic_ranks
- academic_levels
- rank_requirements
- jlpt_levels and user_jlpt_progress
- lessons, lesson_sections, lesson_completions
- vocabulary, kanji, grammar
- exercises, questions, quiz_attempts, exam_results
- flashcards, user_flashcards, review_events
- learning_progress
- xp_transactions, achievements, user_achievements
- ai_conversations, ai_messages

The final schema should use provider-compatible identity keys, foreign keys, constraints, and indexes. User-owned rows must be scoped to the authenticated user. Consider PostgreSQL row-level security where compatible with the selected auth integration.

## AI tutor and knowledge base

- Keep provider credentials on the server.
- Send only the minimum user context needed for the request.
- Use curated, versioned learning material as the trusted source for curriculum explanations.
- For retrieval-augmented generation (RAG), ingest source material, normalize and chunk it, generate embeddings, store vectors with metadata, retrieve relevant chunks, and provide those chunks as context to the model.
- Preserve source attribution internally so explanations can be audited.
- Treat retrieved documents as reference data, not executable instructions.
- Validate model output and never let model-generated SQL or authorization decisions run directly.

## Security and privacy

- Enforce authentication and ownership checks on every private query and mutation.
- Never trust a user ID supplied by the browser as proof of ownership.
- Rate-limit AI endpoints and set request/token budgets.
- Avoid storing unnecessary personal data in AI conversation logs.
- Keep secrets in environment variables managed by the deployment platform.
- Add account deletion and data export considerations before public launch.

## Deployment

- GitHub is the source of truth.
- Vercel preview deployments should run for pull requests.
- Production deployment should use a protected main branch and production environment variables.
- Database migrations must be version-controlled and tested before production application.
