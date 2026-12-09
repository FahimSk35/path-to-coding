import { config } from "dotenv";
config({ path: ".env.local" });
import { migrate as migrateNeon } from "drizzle-orm/neon-http/migrator";
import { migrate as migratePglite } from "drizzle-orm/pglite/migrator";
import { getDb, schema } from "../src/db";
import { careerSeed, careerSkillSeed, questionSeed, resourceSeed, skillSeed } from "../src/db/seedData";

async function main() {
  const db = await getDb();
  const migrationsFolder = "./drizzle";
  if (process.env.DATABASE_URL) await migrateNeon(db as never, { migrationsFolder });
  else await migratePglite(db as never, { migrationsFolder });
  console.log("migrated");

  // Re-seed reference data (idempotent). Learner data is never touched.
  const s = schema;
  await db.delete(s.careerSkills);
  await db.delete(s.skillDeps);
  await db.delete(s.questions);
  await db.delete(s.resources);
  await db.delete(s.careers);
  await db.delete(s.skills);

  await db.insert(s.skills).values(skillSeed.map(({ requires: _r, ...k }) => k));
  await db.insert(s.skillDeps).values(skillSeed.flatMap((k) => k.requires.map((r) => ({ skillId: k.id, requiresId: r }))));
  await db.insert(s.careers).values(careerSeed);
  await db.insert(s.careerSkills).values(careerSkillSeed.map(([careerId, skillId, target, jobShare]) => ({ careerId, skillId, target, jobShare })));
  await db.insert(s.questions).values(questionSeed.map(([skillId, question, options, answer, code]) => ({ skillId, question, options, answer, code: code ?? null })));
  await db.insert(s.resources).values(resourceSeed.map(([skillId, title, type, difficulty, duration, description]) => ({ skillId, title, type, difficulty, duration, description })));
  console.log(`seeded: ${skillSeed.length} skills, ${questionSeed.length} questions, ${careerSeed.length} careers`);
}

main().then(() => process.exit(0), (e) => { console.error(e); process.exit(1); });
