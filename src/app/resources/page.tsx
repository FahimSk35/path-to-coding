import { Clock } from "lucide-react";
import AppShell from "@/components/AppShell";
import Badge, { difficultyTone } from "@/components/Badge";
import { getDb, schema } from "@/db";
import { requireUser } from "@/lib/auth";
import { getLearnerState } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function ResourcesPage() {
  const user = await requireUser();
  const [s, db] = await Promise.all([getLearnerState(user), getDb()]);
  const all = await db.select().from(schema.resources);
  const nameOf = new Map(s.skills.map((k) => [k.id, k.name]));
  const gapIds = new Set(s.gaps.filter((g) => g.priority !== "Met").map((g) => g.skillId));
  const forYou = all.filter((r) => gapIds.has(r.skillId));
  const rest = all.filter((r) => !gapIds.has(r.skillId));

  const Card = ({ r, rec }: { r: (typeof all)[number]; rec?: boolean }) => (
    <div className={`rounded-2xl border bg-white p-5 shadow-sm ${rec ? "border-brand-200" : "border-slate-200"}`}>
      <div className="flex flex-wrap gap-2">
        <Badge tone="indigo">{r.type}</Badge>
        <Badge tone={difficultyTone(r.difficulty)}>{r.difficulty}</Badge>
        <Badge tone="slate"><Clock className="h-3 w-3" /> {r.duration}</Badge>
      </div>
      <h3 className="mt-3 font-semibold text-ink">{r.title}</h3>
      <p className="mt-1 text-sm text-slate-500">{r.description}</p>
      <p className="mt-3 text-xs text-slate-400">Skill: {nameOf.get(r.skillId)}</p>
    </div>
  );

  return (
    <AppShell>
      <div className="mx-auto max-w-5xl">
        <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">Learning resources</h1>
        <h2 className="mt-8 font-semibold text-ink">Recommended for your gaps</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {forYou.map((r) => <Card key={r.id} r={r} rec />)}
          {!forYou.length && <p className="text-sm text-slate-500">Take the assessment to get recommendations.</p>}
        </div>
        <h2 className="mt-10 font-semibold text-ink">More resources</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {rest.map((r) => <Card key={r.id} r={r} />)}
        </div>
      </div>
    </AppShell>
  );
}
