# Project progress

Last updated: 2026-12-22

Use this file as the source of truth for implementation progress. Update it in the same pull request as the work it describes.

## Current status

**Frontend foundation implemented on `feat/initial-learning-app`; validation and backend integration remain outstanding.**

The repository now contains a Next.js App Router application with a responsive dashboard, an interactive five-vowel Hiragana lesson, a practice landing page, local demo progress storage, deployment configuration, and a GitHub Actions validation workflow. This is a frontend starter, not a production-ready multi-user service.

## Milestones

- [x] GitHub repository identified and access verified
- [x] Product direction documented
- [x] Academic-inspired ranks defined separately from JLPT
- [x] Initial roadmap and architecture documented
- [x] Next.js application scaffold and core routes committed
- [x] Responsive dashboard and navigation implemented
- [x] First interactive Hiragana lesson implemented
- [x] Demo progress and XP persistence in browser storage
- [x] Vercel framework/build configuration added
- [x] GitHub Actions validation workflow added
- [ ] Install dependencies and verify typecheck, lint, and production build
- [ ] Add automated unit and end-to-end tests
- [x] Initial PostgreSQL schema and Neon connection layer committed
- [ ] Configure Neon connection strings and apply the initial migration
- [x] Initial Neon PostgreSQL schema and server-only connection module committed\n- [x] Pooled runtime and direct migration environment variables documented\n- [ ] Add real Neon credentials to local and Vercel environments\n- [ ] Apply baseline SQL and verify tables/seeds in Neon\n- [ ] Authentication and database-backed user identity-backed user identity
- [ ] User-specific server-side progress
- [ ] Flashcards and spaced repetition
- [ ] AI tutor and curated knowledge base
- [ ] Production deployment and smoke test

## Validation status

The source was committed through the GitHub integration. Neon connection and migration execution remain pending user-provided environment configuration. A local install/build could not be run in the current execution environment because outbound access to GitHub is unavailable. The CI workflow is configured to run type checking, linting, and a production build on pushes to `main` and pull requests; these checks have not yet reported a result for this branch.

## Important implementation boundaries

- Browser localStorage is demo-only and is not secure, synchronized, or shared between devices.
- The schema and database connection layer are committed, but the migration has not been applied to Neon. Authentication, database-backed learner flows, AI provider integration, and production user data persistence are not yet active.
- XP is awarded once for the first saved completion of the starter lesson.
- The current rank display is illustrative; real promotion requires a mastery rubric and persisted assessment data.
- Disabled/coming-soon modules are not implemented features.

## Definition of done

- [ ] Code is committed to GitHub
- [ ] Type checking passes
- [ ] Linting passes
- [ ] Relevant automated tests pass
- [ ] Manual acceptance criteria are verified
- [ ] Documentation and this checklist are updated
- [ ] Preview deployment and production environment are verified

## Notes and decisions

- Keep the first release focused on a polished beginner/N5 foundation.
- Academic-inspired ranks are motivational progression; JLPT is a separate proficiency track.
- Promotions require demonstrated mastery, not XP alone.
- Do not claim a feature is complete until it exists and has been tested.
