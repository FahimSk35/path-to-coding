import {
  boolean,
  integer,
  jsonb,
  pgTable,
  primaryKey,
  serial,
  text,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";

// ---------- Reference data (seeded once) ----------

export const skills = pgTable("skills", {
  id: text("id").primaryKey(), // e.g. "oop"
  name: text("name").notNull(),
  short: text("short").notNull(),
  description: text("description").notNull(),
  difficulty: text("difficulty").notNull(), // Beginner | Intermediate | Advanced
  duration: text("duration").notNull(), // e.g. "3 weeks"
  topics: jsonb("topics").$type<string[]>().notNull(),
});

// "skillId needs requiresId first" (skill dependency graph)
export const skillDeps = pgTable(
  "skill_deps",
  {
    skillId: text("skill_id").notNull().references(() => skills.id),
    requiresId: text("requires_id").notNull().references(() => skills.id),
  },
  (t) => [primaryKey({ columns: [t.skillId, t.requiresId] })],
);

export const careers = pgTable("careers", {
  id: text("id").primaryKey(), // e.g. "backend"
  title: text("title").notNull(),
  description: text("description").notNull(),
  demand: text("demand").notNull(),
});

// Job-market requirement: how deep a career needs a skill, and how many
// job postings mention it (percent, from our job-market analysis).
export const careerSkills = pgTable(
  "career_skills",
  {
    careerId: text("career_id").notNull().references(() => careers.id),
    skillId: text("skill_id").notNull().references(() => skills.id),
    target: integer("target").notNull(), // 0-100 depth needed
    jobShare: integer("job_share").notNull(), // % of job postings mentioning it
  },
  (t) => [primaryKey({ columns: [t.careerId, t.skillId] })],
);

export const questions = pgTable("questions", {
  id: serial("id").primaryKey(),
  skillId: text("skill_id").notNull().references(() => skills.id),
  question: text("question").notNull(),
  code: text("code"),
  options: jsonb("options").$type<string[]>().notNull(),
  answer: integer("answer").notNull(),
});

export const resources = pgTable("resources", {
  id: serial("id").primaryKey(),
  skillId: text("skill_id").notNull().references(() => skills.id),
  title: text("title").notNull(),
  type: text("type").notNull(), // Course | Video | Article | Practice
  difficulty: text("difficulty").notNull(),
  duration: text("duration").notNull(),
  description: text("description").notNull(),
});

// ---------- Learner data ----------

export const users = pgTable(
  "users",
  {
    id: serial("id").primaryKey(),
    name: text("name").notNull(),
    email: text("email").notNull(),
    passwordHash: text("password_hash").notNull(),
    careerId: text("career_id").references(() => careers.id),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [uniqueIndex("users_email_idx").on(t.email)],
);

// One row per assessment taken; scores kept per skill.
export const attempts = pgTable("attempts", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const attemptScores = pgTable(
  "attempt_scores",
  {
    attemptId: integer("attempt_id").notNull().references(() => attempts.id),
    skillId: text("skill_id").notNull().references(() => skills.id),
    score: integer("score").notNull(), // 0-100
  },
  (t) => [primaryKey({ columns: [t.attemptId, t.skillId] })],
);

// Learner marks a skill as studied/completed on the roadmap.
export const progress = pgTable(
  "progress",
  {
    userId: integer("user_id").notNull().references(() => users.id),
    skillId: text("skill_id").notNull().references(() => skills.id),
    completed: boolean("completed").notNull().default(true),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.skillId] })],
);
