# Neon database setup

The project uses Neon PostgreSQL with Drizzle ORM.

## Connect the Neon project

In Neon Console, open **jlla-website** and select **Connect**. Choose the intended branch, database, and role. Copy two connection strings:

- `DATABASE_URL`: pooled hostname (includes `-pooler`) for application queries.
- `DATABASE_URL_UNPOOLED`: direct hostname (without `-pooler`) for schema migrations.

Create `.env.local` from `.env.example` and replace placeholders. Never commit `.env.local` or paste database credentials into chat. For Vercel, add both environment variables to Preview and Production settings.

## Install and migrate

```bash
npm install
npm run db:generate
npm run db:migrate
```

For a brand-new empty database, the checked-in `drizzle/0000_initial_schema.sql` can instead be run once in Neon SQL Editor. Choose either that baseline path or the Drizzle migration path; do not apply both to the same database. After baseline creation, use generated, committed Drizzle migrations for subsequent schema changes.

## Server-side application connection

`src/db/index.ts` exports a lazy, server-only Drizzle connection backed by a small PostgreSQL pool. Next.js builds do not require live database credentials. Never import this module in Client Components.

```ts
import { getDatabase } from "@/db";
import { lessons } from "@/db/schema";
import { eq } from "drizzle-orm";

const db = getDatabase();
const beginnerLessons = await db
  .select()
  .from(lessons)
  .where(eq(lessons.jlptLevel, "N5"));
```

## Tables

- Identity: `users`, `student_profiles`
- Academic ranks: `academic_ranks`, `academic_levels`, `rank_promotion_history`
- Separate JLPT proficiency: `jlpt_levels`, `user_jlpt_progress`
- Curriculum: `lessons`, `lesson_progress`, `vocabulary`, `kanji`, `grammar_points`
- Retention: `flashcards`, `review_events`
- Assessments: `quiz_attempts`
- Gamification: `xp_transactions`, `daily_activity`, `achievements`, `user_achievements`
- AI tutor: `ai_conversations`, `ai_messages`

The `users.id` is reserved for the stable subject issued by the authentication provider selected later; it is not a display name or email.

## Production security boundary

Authentication is not connected yet. Do not enable private learner queries or account creation until a provider is configured. Every user-owned query must derive user identity from a verified server session, never from a browser-supplied ID. This initial schema does not enable RLS because the provider's identity-to-Postgres claims integration has not been selected; add and test RLS with the auth integration before storing production user data. Keep direct migration credentials out of runtime/browser environments.
