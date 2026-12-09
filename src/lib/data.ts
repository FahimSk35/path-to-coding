import "server-only";
import { and, desc, eq, inArray } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { skillSeed } from "@/db/seedData";
import { computeGaps, computeRoadmap, neededSkills, readiness, topoOrder, type Req, type SkillRow } from "./engine";

export async function getAllSkills(): Promise<SkillRow[]> {
  const db = await getDb();
  const [rows, deps] = await Promise.all([
    db.select().from(schema.skills),
    db.select().from(schema.skillDeps),
  ]);
  const pos = new Map(skillSeed.map((k, i) => [k.id, i]));
  rows.sort((a, b) => (pos.get(a.id) ?? 99) - (pos.get(b.id) ?? 99));
  return rows.map((s) => ({ ...s, requires: deps.filter((d) => d.skillId === s.id).map((d) => d.requiresId) }));
}

export async function getCareers() {
  const db = await getDb();
  return db.select().from(schema.careers);
}

export async function getCareerReqs(careerId: string): Promise<Req[]> {
  const db = await getDb();
  const rows = await db.select().from(schema.careerSkills).where(eq(schema.careerSkills.careerId, careerId));
  return rows.map((r) => ({ skillId: r.skillId, target: r.target, jobShare: r.jobShare }));
}

// Latest score per skill (newest attempt wins).
export async function getScores(userId: number) {
  const db = await getDb();
  const rows = await db
    .select({ skillId: schema.attemptScores.skillId, score: schema.attemptScores.score, at: schema.attempts.createdAt, id: schema.attempts.id })
    .from(schema.attemptScores)
    .innerJoin(schema.attempts, eq(schema.attempts.id, schema.attemptScores.attemptId))
    .where(eq(schema.attempts.userId, userId))
    .orderBy(desc(schema.attempts.id));
  const map = new Map<string, number>();
  for (const r of rows) if (!map.has(r.skillId)) map.set(r.skillId, r.score);
  return map;
}

export async function getCompleted(userId: number) {
  const db = await getDb();
  const rows = await db
    .select()
    .from(schema.progress)
    .where(and(eq(schema.progress.userId, userId), eq(schema.progress.completed, true)));
  return new Set(rows.map((r) => r.skillId));
}

export async function getAttemptCount(userId: number) {
  const db = await getDb();
  const rows = await db.select({ id: schema.attempts.id }).from(schema.attempts).where(eq(schema.attempts.userId, userId));
  return rows.length;
}

export async function getLearnerState(user: { id: number; careerId: string | null }) {
  const [skills, careers, scores, completed] = await Promise.all([
    getAllSkills(), getCareers(), getScores(user.id), getCompleted(user.id),
  ]);
  const career = careers.find((c) => c.id === user.careerId) ?? null;
  const reqs = career ? await getCareerReqs(career.id) : [];
  const gaps = computeGaps(skills, reqs, scores);
  const roadmap = computeRoadmap(skills, reqs, scores, completed);
  return { skills, careers, career, reqs, scores, completed, gaps, roadmap, readiness: readiness(gaps) };
}

export async function getAssessmentQuestions(careerId: string) {
  const db = await getDb();
  const skills = await getAllSkills();
  const reqs = await getCareerReqs(careerId);
  const ids = neededSkills(skills, reqs);
  const order = topoOrder(skills, ids).map((s) => s.id);
  const qs = await db.select().from(schema.questions).where(inArray(schema.questions.skillId, order));
  const names = new Map(skills.map((s) => [s.id, s.name]));
  return qs
    .sort((a, b) => order.indexOf(a.skillId) - order.indexOf(b.skillId) || a.id - b.id)
    // answer is NOT sent to the browser
    .map((q) => ({ id: q.id, skillId: q.skillId, category: names.get(q.skillId)!, question: q.question, code: q.code, options: q.options }));
}
