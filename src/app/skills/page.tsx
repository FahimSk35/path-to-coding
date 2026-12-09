import Link from "next/link";
import AppShell from "@/components/AppShell";
import Badge, { priorityTone } from "@/components/Badge";
import ProgressBar from "@/components/ProgressBar";
import { requireUser } from "@/lib/auth";
import { getLearnerState } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function SkillsPage() {
  const user = await requireUser();
  const s = await getLearnerState(user);
  const nameOf = new Map(s.skills.map((k) => [k.id, k.name]));

  return (
    <AppShell>
      <div className="mx-auto max-w-4xl">
        <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">My skills &amp; gaps</h1>
        <p className="mt-2 text-slate-500">
          Your latest assessment scores compared with what {s.career?.title ?? "your career"} roles need.
          <span className="ml-1 text-slate-400">(Job share = approximate % of sampled postings mentioning the skill.)</span>
        </p>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="font-semibold text-ink">Career requirements</h2>
          <div className="mt-5 space-y-6">
            {s.gaps.map((g) => (
              <div key={g.skillId}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-ink">{g.name}</span>
                  <Badge tone={g.priority === "Met" ? "green" : priorityTone(g.priority)}>
                    {g.priority === "Met" ? "Target met" : `${g.priority} priority`}
                  </Badge>
                </div>
                <div className="relative mt-2 h-2.5 rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-brand-600" style={{ width: `${g.score ?? 0}%` }} />
                  <div className="absolute -top-1 h-4.5 w-0.5 bg-ink" style={{ left: `${g.target}%` }} />
                </div>
                <p className="mt-1.5 text-xs text-slate-500">
                  {g.score === null ? "Not assessed" : `${g.score}% now`} · target {g.target}% · ~{g.jobShare}% of jobs · {g.reason}
                </p>
              </div>
            ))}
            {!s.gaps.length && <p className="text-sm text-slate-500"><Link href="/career" className="font-semibold text-brand-600">Choose a career goal</Link> to see requirements.</p>}
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="font-semibold text-ink">Skill dependencies</h2>
          <p className="mt-1 text-sm text-slate-500">What to learn before each skill.</p>
          <ul className="mt-4 divide-y divide-slate-100">
            {s.skills.map((k) => (
              <li key={k.id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                <span className="font-medium text-slate-700">{k.name}</span>
                <span className="text-slate-500">
                  {k.requires.length ? `needs ${k.requires.map((r) => nameOf.get(r)).join(" + ")}` : "no prerequisites"}
                </span>
                <span className="w-24 text-right font-semibold text-ink">
                  {s.scores.has(k.id) ? `${s.scores.get(k.id)}%` : "—"}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-6">
          <ProgressBar value={s.readiness} />
          <p className="mt-2 text-sm text-slate-500">Career readiness: {s.readiness}%</p>
        </div>
      </div>
    </AppShell>
  );
}
