CREATE TABLE IF NOT EXISTS "users" (
  "id" text PRIMARY KEY, "email" text, "username" varchar(32), "display_name" varchar(80),
  "avatar_url" text, "email_verified" boolean NOT NULL DEFAULT false,
  "created_at" timestamptz NOT NULL DEFAULT now(), "updated_at" timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS "users_email_unique" ON "users" ("email");
CREATE UNIQUE INDEX IF NOT EXISTS "users_username_unique" ON "users" ("username");

CREATE TABLE IF NOT EXISTS "academic_ranks" (
  "slug" varchar(32) PRIMARY KEY, "name_ja" varchar(40) NOT NULL, "name_en" varchar(60) NOT NULL,
  "romanized" varchar(60) NOT NULL, "sort_order" integer NOT NULL UNIQUE, "description" text NOT NULL
);
CREATE TABLE IF NOT EXISTS "academic_levels" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "rank_slug" varchar(32) NOT NULL REFERENCES "academic_ranks"("slug") ON DELETE RESTRICT,
  "stage_number" integer NOT NULL, "label" varchar(60) NOT NULL, "label_ja" varchar(60) NOT NULL,
  "milestone_description" text NOT NULL, "mastery_requirements" jsonb NOT NULL DEFAULT '{}'::jsonb,
  CONSTRAINT "academic_levels_rank_stage_unique" UNIQUE ("rank_slug","stage_number")
);
CREATE INDEX IF NOT EXISTS "academic_levels_rank_idx" ON "academic_levels" ("rank_slug");

CREATE TABLE IF NOT EXISTS "student_profiles" (
  "user_id" text PRIMARY KEY REFERENCES "users"("id") ON DELETE CASCADE,
  "timezone" varchar(64) NOT NULL DEFAULT 'Asia/Manila',
  "daily_goal_minutes" integer NOT NULL DEFAULT 10 CHECK ("daily_goal_minutes" BETWEEN 1 AND 1440),
  "current_academic_level_id" uuid REFERENCES "academic_levels"("id") ON DELETE SET NULL,
  "onboarding_completed_at" timestamptz, "created_at" timestamptz NOT NULL DEFAULT now(),
  "updated_at" timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "jlpt_levels" (
  "code" varchar(2) PRIMARY KEY CHECK ("code" IN ('N5','N4','N3','N2','N1')),
  "sort_order" integer NOT NULL UNIQUE, "description" text NOT NULL
);
CREATE TABLE IF NOT EXISTS "user_jlpt_progress" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "user_id" text NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
  "jlpt_level" varchar(2) NOT NULL REFERENCES "jlpt_levels"("code") ON DELETE RESTRICT,
  "vocabulary_percent" integer NOT NULL DEFAULT 0 CHECK ("vocabulary_percent" BETWEEN 0 AND 100),
  "kanji_percent" integer NOT NULL DEFAULT 0 CHECK ("kanji_percent" BETWEEN 0 AND 100),
  "grammar_percent" integer NOT NULL DEFAULT 0 CHECK ("grammar_percent" BETWEEN 0 AND 100),
  "reading_percent" integer NOT NULL DEFAULT 0 CHECK ("reading_percent" BETWEEN 0 AND 100),
  "listening_percent" integer NOT NULL DEFAULT 0 CHECK ("listening_percent" BETWEEN 0 AND 100),
  "is_current_target" boolean NOT NULL DEFAULT false, "assessed_at" timestamptz,
  "created_at" timestamptz NOT NULL DEFAULT now(), "updated_at" timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT "user_jlpt_progress_user_level_unique" UNIQUE ("user_id","jlpt_level")
);
CREATE INDEX IF NOT EXISTS "user_jlpt_progress_user_idx" ON "user_jlpt_progress" ("user_id");

CREATE TABLE IF NOT EXISTS "lessons" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(), "slug" varchar(120) NOT NULL UNIQUE,
  "title" varchar(160) NOT NULL, "title_ja" varchar(160), "description" text NOT NULL,
  "category" varchar(32) NOT NULL, "jlpt_level" varchar(2) REFERENCES "jlpt_levels"("code") ON DELETE SET NULL,
  "sort_order" integer NOT NULL DEFAULT 0, "estimated_minutes" integer NOT NULL DEFAULT 10 CHECK ("estimated_minutes" > 0),
  "content" jsonb NOT NULL DEFAULT '{}'::jsonb, "is_published" boolean NOT NULL DEFAULT false,
  "created_at" timestamptz NOT NULL DEFAULT now(), "updated_at" timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS "lessons_category_level_order_idx" ON "lessons" ("category","jlpt_level","sort_order");

CREATE TABLE IF NOT EXISTS "lesson_progress" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "user_id" text NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
  "lesson_id" uuid NOT NULL REFERENCES "lessons"("id") ON DELETE CASCADE,
  "status" varchar(16) NOT NULL DEFAULT 'not_started' CHECK ("status" IN ('not_started','in_progress','completed')),
  "best_score" integer CHECK ("best_score" BETWEEN 0 AND 100),
  "attempts" integer NOT NULL DEFAULT 0 CHECK ("attempts" >= 0),
  "time_spent_seconds" integer NOT NULL DEFAULT 0 CHECK ("time_spent_seconds" >= 0),
  "started_at" timestamptz, "completed_at" timestamptz,
  "created_at" timestamptz NOT NULL DEFAULT now(), "updated_at" timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT "lesson_progress_user_lesson_unique" UNIQUE ("user_id","lesson_id")
);
CREATE INDEX IF NOT EXISTS "lesson_progress_user_status_idx" ON "lesson_progress" ("user_id","status");

CREATE TABLE IF NOT EXISTS "vocabulary" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(), "term" varchar(120) NOT NULL,
  "reading" varchar(160) NOT NULL, "meaning" text NOT NULL, "part_of_speech" varchar(40),
  "jlpt_level" varchar(2) REFERENCES "jlpt_levels"("code"),
  "example_japanese" text, "example_meaning" text, "created_at" timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT "vocabulary_term_reading_unique" UNIQUE ("term","reading")
);
CREATE INDEX IF NOT EXISTS "vocabulary_jlpt_idx" ON "vocabulary" ("jlpt_level");

CREATE TABLE IF NOT EXISTS "kanji" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(), "character" varchar(8) NOT NULL UNIQUE,
  "meanings" jsonb NOT NULL DEFAULT '[]'::jsonb, "on_readings" jsonb NOT NULL DEFAULT '[]'::jsonb,
  "kun_readings" jsonb NOT NULL DEFAULT '[]'::jsonb,
  "jlpt_level" varchar(2) REFERENCES "jlpt_levels"("code"),
  "stroke_count" integer CHECK ("stroke_count" > 0), "created_at" timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS "kanji_jlpt_idx" ON "kanji" ("jlpt_level");

CREATE TABLE IF NOT EXISTS "grammar_points" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(), "slug" varchar(120) NOT NULL UNIQUE,
  "title" varchar(160) NOT NULL, "pattern" varchar(160) NOT NULL, "explanation" text NOT NULL,
  "examples" jsonb NOT NULL DEFAULT '[]'::jsonb, "jlpt_level" varchar(2) REFERENCES "jlpt_levels"("code"),
  "created_at" timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS "grammar_points_jlpt_idx" ON "grammar_points" ("jlpt_level");

CREATE TABLE IF NOT EXISTS "flashcards" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "user_id" text NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
  "card_type" varchar(24) NOT NULL, "front" jsonb NOT NULL, "back" jsonb NOT NULL,
  "source_type" varchar(24), "source_id" uuid,
  "interval_days" integer NOT NULL DEFAULT 0 CHECK ("interval_days" >= 0),
  "ease_factor" integer NOT NULL DEFAULT 250 CHECK ("ease_factor" >= 130),
  "repetitions" integer NOT NULL DEFAULT 0 CHECK ("repetitions" >= 0),
  "due_at" timestamptz NOT NULL DEFAULT now(), "last_reviewed_at" timestamptz,
  "created_at" timestamptz NOT NULL DEFAULT now(), "updated_at" timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS "flashcards_user_due_idx" ON "flashcards" ("user_id","due_at");
CREATE INDEX IF NOT EXISTS "flashcards_user_type_idx" ON "flashcards" ("user_id","card_type");

CREATE TABLE IF NOT EXISTS "review_events" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "user_id" text NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
  "flashcard_id" uuid NOT NULL REFERENCES "flashcards"("id") ON DELETE CASCADE,
  "rating" integer NOT NULL CHECK ("rating" BETWEEN 0 AND 5),
  "previous_interval_days" integer NOT NULL DEFAULT 0,
  "next_interval_days" integer NOT NULL CHECK ("next_interval_days" >= 0),
  "reviewed_at" timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS "review_events_user_date_idx" ON "review_events" ("user_id","reviewed_at");
CREATE INDEX IF NOT EXISTS "review_events_card_date_idx" ON "review_events" ("flashcard_id","reviewed_at");

CREATE TABLE IF NOT EXISTS "quiz_attempts" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "user_id" text NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
  "lesson_id" uuid REFERENCES "lessons"("id") ON DELETE SET NULL,
  "assessment_type" varchar(32) NOT NULL,
  "jlpt_level" varchar(2) REFERENCES "jlpt_levels"("code"),
  "score" integer NOT NULL CHECK ("score" >= 0),
  "total_questions" integer NOT NULL CHECK ("total_questions" > 0),
  "answers" jsonb NOT NULL DEFAULT '[]'::jsonb,
  "duration_seconds" integer CHECK ("duration_seconds" >= 0),
  "completed_at" timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS "quiz_attempts_user_date_idx" ON "quiz_attempts" ("user_id","completed_at");
CREATE INDEX IF NOT EXISTS "quiz_attempts_user_type_idx" ON "quiz_attempts" ("user_id","assessment_type");

CREATE TABLE IF NOT EXISTS "xp_transactions" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "user_id" text NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
  "amount" integer NOT NULL, "reason" varchar(80) NOT NULL,
  "source_type" varchar(32) NOT NULL, "source_id" varchar(120) NOT NULL,
  "created_at" timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT "xp_transactions_idempotency_unique" UNIQUE ("user_id","source_type","source_id")
);
CREATE INDEX IF NOT EXISTS "xp_transactions_user_date_idx" ON "xp_transactions" ("user_id","created_at");

CREATE TABLE IF NOT EXISTS "daily_activity" (
  "user_id" text NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
  "activity_date" varchar(10) NOT NULL,
  "minutes_studied" integer NOT NULL DEFAULT 0 CHECK ("minutes_studied" >= 0),
  "lessons_completed" integer NOT NULL DEFAULT 0 CHECK ("lessons_completed" >= 0),
  "xp_earned" integer NOT NULL DEFAULT 0 CHECK ("xp_earned" >= 0),
  "created_at" timestamptz NOT NULL DEFAULT now(), "updated_at" timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY ("user_id","activity_date")
);
CREATE INDEX IF NOT EXISTS "daily_activity_date_idx" ON "daily_activity" ("activity_date");

CREATE TABLE IF NOT EXISTS "achievements" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(), "slug" varchar(80) NOT NULL UNIQUE,
  "title" varchar(120) NOT NULL, "description" text NOT NULL, "icon" varchar(40) NOT NULL,
  "xp_reward" integer NOT NULL DEFAULT 0 CHECK ("xp_reward" >= 0),
  "criteria" jsonb NOT NULL DEFAULT '{}'::jsonb
);
CREATE TABLE IF NOT EXISTS "user_achievements" (
  "user_id" text NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
  "achievement_id" uuid NOT NULL REFERENCES "achievements"("id") ON DELETE CASCADE,
  "unlocked_at" timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY ("user_id","achievement_id")
);

CREATE TABLE IF NOT EXISTS "ai_conversations" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "user_id" text NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
  "title" varchar(160), "context_jlpt_level" varchar(2) REFERENCES "jlpt_levels"("code"),
  "created_at" timestamptz NOT NULL DEFAULT now(), "updated_at" timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS "ai_conversations_user_updated_idx" ON "ai_conversations" ("user_id","updated_at");

CREATE TABLE IF NOT EXISTS "ai_messages" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "conversation_id" uuid NOT NULL REFERENCES "ai_conversations"("id") ON DELETE CASCADE,
  "role" varchar(16) NOT NULL CHECK ("role" IN ('system','user','assistant','tool')),
  "content" text NOT NULL, "model" varchar(80),
  "token_count" integer CHECK ("token_count" >= 0),
  "created_at" timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS "ai_messages_conversation_date_idx" ON "ai_messages" ("conversation_id","created_at");

CREATE TABLE IF NOT EXISTS "rank_promotion_history" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "user_id" text NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
  "from_level_id" uuid REFERENCES "academic_levels"("id") ON DELETE SET NULL,
  "to_level_id" uuid NOT NULL REFERENCES "academic_levels"("id") ON DELETE RESTRICT,
  "assessment_snapshot" jsonb NOT NULL DEFAULT '{}'::jsonb,
  "promoted_at" timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS "rank_promotion_history_user_date_idx" ON "rank_promotion_history" ("user_id","promoted_at");

INSERT INTO "academic_ranks" ("slug","name_ja","name_en","romanized","sort_order","description") VALUES
('elementary','小学生','Elementary','Shōgakusei',1,'Kana, basic vocabulary, greetings, and simple sentence patterns.'),
('junior-high','中学生','Junior High','Chūgakusei',2,'Everyday conversation, foundational grammar, common kanji, and short reading.'),
('high-school','高校生','High School','Kōkōsei',3,'More complex grammar, longer texts, listening, and structured writing.'),
('university','大学生','University','Daigakusei',4,'Advanced reading, formal communication, academic vocabulary, and discussion.'),
('graduate','大学院生','Graduate School','Daigakuinsei',5,'Specialized reading, research vocabulary, advanced writing, and professional communication.')
ON CONFLICT ("slug") DO NOTHING;

INSERT INTO "academic_levels" ("rank_slug","stage_number","label","label_ja","milestone_description","mastery_requirements")
SELECT r.slug, n.stage, n.label, n.label_ja, n.description, n.requirements::jsonb
FROM (VALUES
 ('elementary',1,'Grade 1','小学一年','Recognize the five hiragana vowels and begin basic greetings.','{"lesson_mastery":1,"quiz_percent":70}'),
 ('elementary',2,'Grade 2','小学二年','Read the basic hiragana chart and recognize common classroom words.','{"quiz_percent":75,"kana_mastery":50}'),
 ('elementary',3,'Grade 3','小学三年','Read and write basic hiragana words and simple expressions.','{"quiz_percent":75,"kana_mastery":75}'),
 ('elementary',4,'Grade 4','小学四年','Recognize katakana and common loanwords.','{"quiz_percent":80,"kana_mastery":90}'),
 ('elementary',5,'Grade 5','小学五年','Use beginner vocabulary and simple sentence patterns.','{"quiz_percent":80,"vocabulary_mastery":50}'),
 ('elementary',6,'Grade 6','小学六年','Complete the beginner kana and vocabulary foundation.','{"quiz_percent":80,"vocabulary_mastery":70}'),
 ('junior-high',1,'Year 1','中学一年','Build core particles and everyday sentence patterns.','{"quiz_percent":80,"grammar_mastery":40}'),
 ('junior-high',2,'Year 2','中学二年','Read short passages and use common kanji.','{"quiz_percent":80,"kanji_mastery":40}'),
 ('junior-high',3,'Year 3','中学三年','Handle common everyday exchanges and short reading.','{"quiz_percent":85,"reading_mastery":60}'),
 ('high-school',1,'Year 1','高校一年','Understand a wider range of grammar and listening topics.','{"quiz_percent":85,"listening_mastery":50}'),
 ('high-school',2,'Year 2','高校二年','Read longer passages and write connected sentences.','{"quiz_percent":85,"reading_mastery":70}'),
 ('high-school',3,'Year 3','高校三年','Use intermediate Japanese across reading, listening, and writing.','{"quiz_percent":85,"skill_balance":70}'),
 ('university',1,'Year 1','大学一年','Expand formal communication and advanced reading.','{"quiz_percent":85,"reading_mastery":75}'),
 ('university',2,'Year 2','大学二年','Discuss topics with more nuanced vocabulary.','{"quiz_percent":85,"vocabulary_mastery":75}'),
 ('university',3,'Year 3','大学三年','Read and summarize longer, more demanding material.','{"quiz_percent":90,"reading_mastery":85}'),
 ('university',4,'Year 4','大学四年','Demonstrate advanced, independent language use.','{"quiz_percent":90,"skill_balance":85}'),
 ('graduate',1,'Master''s','修士','Read specialized material and communicate in a professional context.','{"quiz_percent":90,"advanced_reading":70}'),
 ('graduate',2,'Doctoral','博士','Demonstrate specialized reading, writing, and discussion ability.','{"quiz_percent":90,"advanced_reading":85}')
) AS n(rank_slug,stage,label,label_ja,description,requirements)
JOIN "academic_ranks" r ON r.slug=n.rank_slug
ON CONFLICT ("rank_slug","stage_number") DO NOTHING;

INSERT INTO "jlpt_levels" ("code","sort_order","description") VALUES
('N5',1,'Basic Japanese: understanding some basic expressions and sentences.'),
('N4',2,'Basic Japanese: understanding familiar daily topics.'),
('N3',3,'Intermediate bridge: understanding Japanese used in everyday situations to a degree.'),
('N2',4,'Upper-intermediate: understanding Japanese used in everyday situations and varied contexts.'),
('N1',5,'Advanced: understanding Japanese used in a broad range of circumstances.')
ON CONFLICT ("code") DO NOTHING;

INSERT INTO "lessons" ("slug","title","title_ja","description","category","jlpt_level","sort_order","estimated_minutes","content","is_published")
VALUES ('hiragana-vowels','Meet the five vowels','五つの母音','Learn the sounds and recognize the first five hiragana characters.','hiragana','N5',1,8,
'{"characters":[{"character":"あ","romaji":"a","sound":"ah","example":"あさ","meaning":"morning"},{"character":"い","romaji":"i","sound":"ee","example":"いえ","meaning":"house"},{"character":"う","romaji":"u","sound":"oo","example":"うみ","meaning":"sea"},{"character":"え","romaji":"e","sound":"eh","example":"えき","meaning":"station"},{"character":"お","romaji":"o","sound":"oh","example":"おに","meaning":"ogre"}]}',true)
ON CONFLICT ("slug") DO NOTHING;
