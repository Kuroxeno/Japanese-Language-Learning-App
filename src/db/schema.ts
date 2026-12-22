import {
  boolean,
  index,
  integer,
  jsonb,
  pgTable,
  primaryKey,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

const createdAt = () =>
  timestamp("created_at", { withTimezone: true }).defaultNow().notNull();
const updatedAt = () =>
  timestamp("updated_at", { withTimezone: true }).defaultNow().notNull();

/**
 * Application identity is the stable subject/id issued by the authentication
 * provider. Do not accept this value from an unauthenticated browser request.
 */
export const users = pgTable("users", {
  id: text("id").primaryKey(),
  email: text("email"),
  username: varchar("username", { length: 32 }),
  displayName: varchar("display_name", { length: 80 }),
  avatarUrl: text("avatar_url"),
  emailVerified: boolean("email_verified").default(false).notNull(),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
}, (table) => [
  uniqueIndex("users_email_unique").on(table.email),
  uniqueIndex("users_username_unique").on(table.username),
]);

export const academicRanks = pgTable("academic_ranks", {
  slug: varchar("slug", { length: 32 }).primaryKey(),
  nameJa: varchar("name_ja", { length: 40 }).notNull(),
  nameEn: varchar("name_en", { length: 60 }).notNull(),
  romanized: varchar("romanized", { length: 60 }).notNull(),
  sortOrder: integer("sort_order").notNull().unique(),
  description: text("description").notNull(),
});

export const academicLevels = pgTable("academic_levels", {
  id: uuid("id").defaultRandom().primaryKey(),
  rankSlug: varchar("rank_slug", { length: 32 })
    .notNull()
    .references(() => academicRanks.slug, { onDelete: "restrict" }),
  stageNumber: integer("stage_number").notNull(),
  label: varchar("label", { length: 60 }).notNull(),
  labelJa: varchar("label_ja", { length: 60 }).notNull(),
  milestoneDescription: text("milestone_description").notNull(),
  masteryRequirements: jsonb("mastery_requirements").$type<Record<string, number>>()
    .notNull()
    .default({}),
}, (table) => [
  uniqueIndex("academic_levels_rank_stage_unique").on(table.rankSlug, table.stageNumber),
  index("academic_levels_rank_idx").on(table.rankSlug),
]);

export const studentProfiles = pgTable("student_profiles", {
  userId: text("user_id").primaryKey().references(() => users.id, { onDelete: "cascade" }),
  timezone: varchar("timezone", { length: 64 }).default("Asia/Manila").notNull(),
  dailyGoalMinutes: integer("daily_goal_minutes").default(10).notNull(),
  currentAcademicLevelId: uuid("current_academic_level_id")
    .references(() => academicLevels.id, { onDelete: "set null" }),
  onboardingCompletedAt: timestamp("onboarding_completed_at", { withTimezone: true }),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
});

export const jlptLevels = pgTable("jlpt_levels", {
  code: varchar("code", { length: 2 }).primaryKey(),
  sortOrder: integer("sort_order").notNull().unique(),
  description: text("description").notNull(),
});

export const userJlptProgress = pgTable("user_jlpt_progress", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  jlptLevel: varchar("jlpt_level", { length: 2 }).notNull()
    .references(() => jlptLevels.code, { onDelete: "restrict" }),
  vocabularyPercent: integer("vocabulary_percent").default(0).notNull(),
  kanjiPercent: integer("kanji_percent").default(0).notNull(),
  grammarPercent: integer("grammar_percent").default(0).notNull(),
  readingPercent: integer("reading_percent").default(0).notNull(),
  listeningPercent: integer("listening_percent").default(0).notNull(),
  isCurrentTarget: boolean("is_current_target").default(false).notNull(),
  assessedAt: timestamp("assessed_at", { withTimezone: true }),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
}, (table) => [
  uniqueIndex("user_jlpt_progress_user_level_unique").on(table.userId, table.jlptLevel),
  index("user_jlpt_progress_user_idx").on(table.userId),
]);

export const lessons = pgTable("lessons", {
  id: uuid("id").defaultRandom().primaryKey(),
  slug: varchar("slug", { length: 120 }).notNull().unique(),
  title: varchar("title", { length: 160 }).notNull(),
  titleJa: varchar("title_ja", { length: 160 }),
  description: text("description").notNull(),
  category: varchar("category", { length: 32 }).notNull(),
  jlptLevel: varchar("jlpt_level", { length: 2 })
    .references(() => jlptLevels.code, { onDelete: "set null" }),
  sortOrder: integer("sort_order").default(0).notNull(),
  estimatedMinutes: integer("estimated_minutes").default(10).notNull(),
  content: jsonb("content").$type<Record<string, unknown>>().default({}).notNull(),
  isPublished: boolean("is_published").default(false).notNull(),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
}, (table) => [
  index("lessons_category_level_order_idx").on(table.category, table.jlptLevel, table.sortOrder),
]);

export const lessonProgress = pgTable("lesson_progress", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  lessonId: uuid("lesson_id").notNull().references(() => lessons.id, { onDelete: "cascade" }),
  status: varchar("status", { length: 16 }).default("not_started").notNull(),
  bestScore: integer("best_score"),
  attempts: integer("attempts").default(0).notNull(),
  timeSpentSeconds: integer("time_spent_seconds").default(0).notNull(),
  startedAt: timestamp("started_at", { withTimezone: true }),
  completedAt: timestamp("completed_at", { withTimezone: true }),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
}, (table) => [
  uniqueIndex("lesson_progress_user_lesson_unique").on(table.userId, table.lessonId),
  index("lesson_progress_user_status_idx").on(table.userId, table.status),
]);

export const vocabulary = pgTable("vocabulary", {
  id: uuid("id").defaultRandom().primaryKey(),
  term: varchar("term", { length: 120 }).notNull(),
  reading: varchar("reading", { length: 160 }).notNull(),
  meaning: text("meaning").notNull(),
  partOfSpeech: varchar("part_of_speech", { length: 40 }),
  jlptLevel: varchar("jlpt_level", { length: 2 }).references(() => jlptLevels.code),
  exampleJapanese: text("example_japanese"),
  exampleMeaning: text("example_meaning"),
  createdAt: createdAt(),
}, (table) => [
  uniqueIndex("vocabulary_term_reading_unique").on(table.term, table.reading),
  index("vocabulary_jlpt_idx").on(table.jlptLevel),
]);

export const kanji = pgTable("kanji", {
  id: uuid("id").defaultRandom().primaryKey(),
  character: varchar("character", { length: 8 }).notNull().unique(),
  meanings: jsonb("meanings").$type<string[]>().notNull().default([]),
  onReadings: jsonb("on_readings").$type<string[]>().notNull().default([]),
  kunReadings: jsonb("kun_readings").$type<string[]>().notNull().default([]),
  jlptLevel: varchar("jlpt_level", { length: 2 }).references(() => jlptLevels.code),
  strokeCount: integer("stroke_count"),
  createdAt: createdAt(),
}, (table) => [index("kanji_jlpt_idx").on(table.jlptLevel)]);

export const grammarPoints = pgTable("grammar_points", {
  id: uuid("id").defaultRandom().primaryKey(),
  slug: varchar("slug", { length: 120 }).notNull().unique(),
  title: varchar("title", { length: 160 }).notNull(),
  pattern: varchar("pattern", { length: 160 }).notNull(),
  explanation: text("explanation").notNull(),
  examples: jsonb("examples").$type<Array<{ japanese: string; meaning: string }>>()
    .notNull().default([]),
  jlptLevel: varchar("jlpt_level", { length: 2 }).references(() => jlptLevels.code),
  createdAt: createdAt(),
}, (table) => [index("grammar_points_jlpt_idx").on(table.jlptLevel)]);

export const flashcards = pgTable("flashcards", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  cardType: varchar("card_type", { length: 24 }).notNull(),
  front: jsonb("front").$type<Record<string, unknown>>().notNull(),
  back: jsonb("back").$type<Record<string, unknown>>().notNull(),
  sourceType: varchar("source_type", { length: 24 }),
  sourceId: uuid("source_id"),
  intervalDays: integer("interval_days").default(0).notNull(),
  easeFactor: integer("ease_factor").default(250).notNull(),
  repetitions: integer("repetitions").default(0).notNull(),
  dueAt: timestamp("due_at", { withTimezone: true }).defaultNow().notNull(),
  lastReviewedAt: timestamp("last_reviewed_at", { withTimezone: true }),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
}, (table) => [
  index("flashcards_user_due_idx").on(table.userId, table.dueAt),
  index("flashcards_user_type_idx").on(table.userId, table.cardType),
]);

export const reviewEvents = pgTable("review_events", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  flashcardId: uuid("flashcard_id").notNull().references(() => flashcards.id, { onDelete: "cascade" }),
  rating: integer("rating").notNull(),
  previousIntervalDays: integer("previous_interval_days").default(0).notNull(),
  nextIntervalDays: integer("next_interval_days").notNull(),
  reviewedAt: timestamp("reviewed_at", { withTimezone: true }).defaultNow().notNull(),
}, (table) => [
  index("review_events_user_date_idx").on(table.userId, table.reviewedAt),
  index("review_events_card_date_idx").on(table.flashcardId, table.reviewedAt),
]);

export const quizAttempts = pgTable("quiz_attempts", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  lessonId: uuid("lesson_id").references(() => lessons.id, { onDelete: "set null" }),
  assessmentType: varchar("assessment_type", { length: 32 }).notNull(),
  jlptLevel: varchar("jlpt_level", { length: 2 }).references(() => jlptLevels.code),
  score: integer("score").notNull(),
  totalQuestions: integer("total_questions").notNull(),
  answers: jsonb("answers").$type<Array<Record<string, unknown>>>().notNull().default([]),
  durationSeconds: integer("duration_seconds"),
  completedAt: timestamp("completed_at", { withTimezone: true }).defaultNow().notNull(),
}, (table) => [
  index("quiz_attempts_user_date_idx").on(table.userId, table.completedAt),
  index("quiz_attempts_user_type_idx").on(table.userId, table.assessmentType),
]);

export const xpTransactions = pgTable("xp_transactions", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  amount: integer("amount").notNull(),
  reason: varchar("reason", { length: 80 }).notNull(),
  sourceType: varchar("source_type", { length: 32 }).notNull(),
  sourceId: varchar("source_id", { length: 120 }).notNull(),
  createdAt: createdAt(),
}, (table) => [
  uniqueIndex("xp_transactions_idempotency_unique").on(table.userId, table.sourceType, table.sourceId),
  index("xp_transactions_user_date_idx").on(table.userId, table.createdAt),
]);

export const dailyActivity = pgTable("daily_activity", {
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  activityDate: varchar("activity_date", { length: 10 }).notNull(),
  minutesStudied: integer("minutes_studied").default(0).notNull(),
  lessonsCompleted: integer("lessons_completed").default(0).notNull(),
  xpEarned: integer("xp_earned").default(0).notNull(),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
}, (table) => [
  primaryKey({ columns: [table.userId, table.activityDate] }),
  index("daily_activity_date_idx").on(table.activityDate),
]);

export const achievements = pgTable("achievements", {
  id: uuid("id").defaultRandom().primaryKey(),
  slug: varchar("slug", { length: 80 }).notNull().unique(),
  title: varchar("title", { length: 120 }).notNull(),
  description: text("description").notNull(),
  icon: varchar("icon", { length: 40 }).notNull(),
  xpReward: integer("xp_reward").default(0).notNull(),
  criteria: jsonb("criteria").$type<Record<string, unknown>>().notNull().default({}),
});

export const userAchievements = pgTable("user_achievements", {
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  achievementId: uuid("achievement_id").notNull().references(() => achievements.id, { onDelete: "cascade" }),
  unlockedAt: timestamp("unlocked_at", { withTimezone: true }).defaultNow().notNull(),
}, (table) => [
  primaryKey({ columns: [table.userId, table.achievementId] }),
]);

export const aiConversations = pgTable("ai_conversations", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  title: varchar("title", { length: 160 }),
  contextJlptLevel: varchar("context_jlpt_level", { length: 2 }).references(() => jlptLevels.code),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
}, (table) => [index("ai_conversations_user_updated_idx").on(table.userId, table.updatedAt)]);

export const aiMessages = pgTable("ai_messages", {
  id: uuid("id").defaultRandom().primaryKey(),
  conversationId: uuid("conversation_id").notNull()
    .references(() => aiConversations.id, { onDelete: "cascade" }),
  role: varchar("role", { length: 16 }).notNull(),
  content: text("content").notNull(),
  model: varchar("model", { length: 80 }),
  tokenCount: integer("token_count"),
  createdAt: createdAt(),
}, (table) => [index("ai_messages_conversation_date_idx").on(table.conversationId, table.createdAt)]);

export const rankPromotionHistory = pgTable("rank_promotion_history", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  fromLevelId: uuid("from_level_id").references(() => academicLevels.id, { onDelete: "set null" }),
  toLevelId: uuid("to_level_id").notNull().references(() => academicLevels.id, { onDelete: "restrict" }),
  assessmentSnapshot: jsonb("assessment_snapshot").$type<Record<string, unknown>>().notNull().default({}),
  promotedAt: timestamp("promoted_at", { withTimezone: true }).defaultNow().notNull(),
}, (table) => [index("rank_promotion_history_user_date_idx").on(table.userId, table.promotedAt)]);

export const schema = {
  users,
  academicRanks,
  academicLevels,
  studentProfiles,
  jlptLevels,
  userJlptProgress,
  lessons,
  lessonProgress,
  vocabulary,
  kanji,
  grammarPoints,
  flashcards,
  reviewEvents,
  quizAttempts,
  xpTransactions,
  dailyActivity,
  achievements,
  userAchievements,
  aiConversations,
  aiMessages,
  rankPromotionHistory,
};
