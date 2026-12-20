# Product specification

## Audience

Absolute beginners first, with a curriculum that can expand through JLPT N1. The first release prioritizes a complete and reliable N5 learning journey.

## Product goals

1. Make Japanese study approachable and consistent.
2. Teach all four core skill areas: reading, listening, writing, and speaking/practical conversation.
3. Support durable retention through spaced repetition.
4. Give learners useful, level-aware AI guidance.
5. Make progress measurable without confusing gamification points with proficiency.

## Main product areas

### Dashboard
- Daily study goal and completion
- Current academic-inspired rank and progress to next promotion
- JLPT level and skill breakdown
- Streak, XP, recent activity, and recommended next lesson

### Curriculum
- Hiragana and katakana
- Vocabulary and kanji
- Grammar and sentence construction
- Reading and listening
- Guided lessons with examples, audio-ready content, and exercises

### Practice and assessment
- Multiple-choice and typed-answer quizzes
- Kana recognition and recall
- Vocabulary and kanji review
- Sentence ordering and construction
- Listening and reading comprehension
- JLPT-style practice tests with explanations

### Flashcards
- User-specific saved cards
- Spaced-repetition scheduling
- Due, new, and mastered card queues
- Review history

### AI tutor
- Explain grammar and usage at the learner's level
- Explain kanji readings and vocabulary nuance
- Translate with context rather than literal output only
- Correct learner-written sentences with reasons
- Run guided conversation and role-play
- Generate practice questions from approved curriculum content
- Clearly indicate uncertainty and avoid inventing linguistic rules

### Accounts and learner profile
- Individual user accounts and sessions
- Optional guest/username onboarding if the chosen auth provider safely supports it
- Email-based account recovery where supported
- User-specific goals, preferences, saved content, and progress
- Server-side authorization on every private data operation

## Academic-inspired rank system

Ranks are motivational stages inspired by Japanese education. They are not equivalents to native Japanese academic achievement.

| Rank | Internal stages | Learning emphasis |
|---|---|---|
| 小学生 — Elementary | Grades 1–6 | Kana, greetings, numbers, basic vocabulary, simple sentence patterns |
| 中学生 — Junior high | Grades 1–3 | Everyday conversation, foundational grammar, common kanji, short reading |
| 高校生 — High school | Grades 1–3 | More complex grammar, longer texts, listening, structured writing |
| 大学生 — University | Years 1–4 | Advanced reading, formal communication, academic vocabulary, discussion |
| 大学院生 — Graduate school | Master's / Doctoral | Specialized reading, research vocabulary, advanced writing and professional communication |

Promotion should be based on a configurable mastery rubric: assessment performance, retention, reading, listening, grammar, kanji, and practical language use. XP may unlock cosmetics or celebrate activity but must not independently grant a rank promotion.

## JLPT proficiency

Track N5, N4, N3, N2, and N1 separately from academic-inspired rank. Display assessed progress by skill and avoid claiming official JLPT certification unless the learner has passed an official exam.

## MVP acceptance criteria

- A learner can access a useful beginner dashboard.
- A learner can complete a kana lesson and receive feedback.
- Lesson completion and quiz results persist to the correct account.
- A learner can review saved vocabulary.
- The interface explains the difference between rank and JLPT level.
- Private routes and data are protected by server-side authentication and authorization.
- Core flows have automated tests.
