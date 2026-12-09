"use server";

import bcrypt from "bcryptjs";
import { and, eq, inArray } from "drizzle-orm";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getDb, schema } from "@/db";
import { createSession, destroySession, requireUser } from "@/lib/auth";

export type FormState = { error?: string } | undefined;

export async function signup(_prev: FormState, form: FormData): Promise<FormState> {
  const name = String(form.get("name") ?? "").trim();
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const password = String(form.get("password") ?? "");
  const careerId = String(form.get("careerId") ?? "");
  if (name.length < 2) return { error: "Please enter your name." };
  if (!/^\S+@\S+\.\S+$/.test(email)) return { error: "Please enter a valid email." };
  if (password.length < 8) return { error: "Password must be at least 8 characters." };

  const db = await getDb();
  const [career] = await db.select().from(schema.careers).where(eq(schema.careers.id, careerId));
  if (!career) return { error: "Please choose a career goal." };
  const [existing] = await db.select().from(schema.users).where(eq(schema.users.email, email));
  if (existing) return { error: "An account with this email already exists." };

  const passwordHash = await bcrypt.hash(password, 10);
  const [user] = await db.insert(schema.users).values({ name, email, passwordHash, careerId }).returning();
  await createSession(user.id);
  redirect("/assessment");
}

export async function login(_prev: FormState, form: FormData): Promise<FormState> {
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const password = String(form.get("password") ?? "");
  const db = await getDb();
  const [user] = await db.select().from(schema.users).where(eq(schema.users.email, email));
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return { error: "Incorrect email or password." };
  }
  await createSession(user.id);
  redirect("/dashboard");
}

export async function logout() {
  await destroySession();
  redirect("/");
}

export async function setCareer(careerId: string) {
  const user = await requireUser();
  const db = await getDb();
  const [career] = await db.select().from(schema.careers).where(eq(schema.careers.id, careerId));
  if (!career) return;
  await db.update(schema.users).set({ careerId }).where(eq(schema.users.id, user.id));
  revalidatePath("/", "layout");
}

// Score is recomputed on the server from the answer key; the browser never sees answers.
export async function submitAssessment(answers: { questionId: number; choice: number }[]) {
  const user = await requireUser();
  const db = await getDb();
  const ids = answers.map((a) => a.questionId);
  if (!ids.length) return { ok: false as const };
  const qs = await db.select().from(schema.questions).where(inArray(schema.questions.id, ids));
  const choice = new Map(answers.map((a) => [a.questionId, a.choice]));
  const tally = new Map<string, { right: number; total: number }>();
  for (const q of qs) {
    const t = tally.get(q.skillId) ?? { right: 0, total: 0 };
    t.total += 1;
    if (choice.get(q.id) === q.answer) t.right += 1;
    tally.set(q.skillId, t);
  }
  const [attempt] = await db.insert(schema.attempts).values({ userId: user.id }).returning();
  const scores = [...tally].map(([skillId, t]) => ({ skillId, score: Math.round((t.right / t.total) * 100) }));
  await db.insert(schema.attemptScores).values(scores.map((s) => ({ attemptId: attempt.id, ...s })));
  revalidatePath("/", "layout");
  return { ok: true as const, scores };
}

export async function toggleProgress(skillId: string) {
  const user = await requireUser();
  const db = await getDb();
  const where = and(eq(schema.progress.userId, user.id), eq(schema.progress.skillId, skillId));
  const [row] = await db.select().from(schema.progress).where(where);
  if (!row) await db.insert(schema.progress).values({ userId: user.id, skillId, completed: true });
  else await db.update(schema.progress).set({ completed: !row.completed, updatedAt: new Date() }).where(where);
  revalidatePath("/", "layout");
}
