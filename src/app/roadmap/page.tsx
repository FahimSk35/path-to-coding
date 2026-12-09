import Link from "next/link";
import { CircleCheck, Clock, Lock, Sparkles, Trophy } from "lucide-react";
import AppShell from "@/components/AppShell";
import Badge, { difficultyTone, statusTone } from "@/components/Badge";
import ProgressBar from "@/components/ProgressBar";
import { requireUser } from "@/lib/auth";
import { getLearnerState } from "@/lib/data";
import StageToggle from "./StageToggle";

export const dynamic = "force-dynamic";

export default async function RoadmapPage() {
  const user = await requireUser();
  const s = await getLearnerState(user);
  const done = s.roadmap.filter((x) => x.status === "Completed").length;
  const pct = s.roadmap.length ? Math.round((done / s.roadmap.length) * 100) : 0;
  const nameOf = new Map(s.skills.map((k) => [k.id, k.name]));

  return (
    <AppShell>
      <div className="mx-auto max-w-4xl">
        <p className="text-sm font-semibold text-brand-600">{s.career?.title ?? "No career chosen"}</p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl">Your learning roadmap</h1>
        <p className="mt-2 text-slate-500">
          Ordered by skill dependencies: each stage unlocks the next. A stage completes when you reach its target score or mark it done.
        </p>
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-2 flex justify-between text-sm">
            <span className="font-medium text-slate-700">{done} of {s.roadmap.length} stages complete</span>
            <span className="font-semibold text-brand-600">{pct}%</span>
          </div>
          <ProgressBar value={pct} />
        </div>

        {!s.career && (
          <p className="mt-6 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
            <Link href="/career" className="font-semibold underline">Choose a career goal</Link> to generate your roadmap.
          </p>
        )}
        {s.career && s.scores.size === 0 && (
          <p className="mt-6 rounded-xl bg-brand-50 p-4 text-sm text-brand-700">
            You haven&apos;t taken the assessment yet, so every stage is shown as not assessed.{" "}
            <Link href="/assessment" className="font-semibold underline">Take it now</Link>.
          </p>
        )}

        <ol className="mt-8 space-y-4">
          {s.roadmap.map((st) => {
            const isDone = st.status === "Completed";
            const next = st.status === "Recommended Next";
            const Icon = isDone ? CircleCheck : st.status === "Final Goal" ? Trophy : next ? Sparkles : Lock;
            return (
              <li key={st.skill.id} className={`rounded-2xl border bg-white p-6 shadow-sm ${next ? "border-brand-600 ring-1 ring-brand-600" : "border-slate-200"}`}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-4">
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${isDone ? "bg-emerald-500 text-white" : next ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-400"}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs text-slate-400">Stage {st.order}</p>
                      <h2 className="text-lg font-semibold text-ink">{st.skill.name}</h2>
                      <p className="mt-1 text-sm text-slate-500">{st.skill.description}</p>
                    </div>
                  </div>
                  <Badge tone={statusTone(st.status)}>{st.status}</Badge>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  <Badge tone={difficultyTone(st.skill.difficulty)}>{st.skill.difficulty}</Badge>
                  <Badge tone="slate"><Clock className="h-3 w-3" /> {st.skill.duration}</Badge>
                  <Badge tone={st.isCareerSkill ? "indigo" : "slate"}>{st.isCareerSkill ? "Required for career" : "Prerequisite"}</Badge>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">How deep</p>
                    <p className="mt-1 text-sm text-slate-700">{st.depth} (target {st.target}%)</p>
                    <p className="mt-1 text-sm text-slate-500">
                      Now: {st.score === null ? "not assessed" : `${st.score}%`}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Topics</p>
                    <p className="mt-1 text-sm text-slate-700">{st.skill.topics.join(" · ")}</p>
                    {st.skill.requires.length > 0 && (
                      <p className="mt-1 text-xs text-slate-400">Needs: {st.skill.requires.map((r) => nameOf.get(r)).join(", ")}</p>
                    )}
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-3">
                  <StageToggle skillId={st.skill.id} done={isDone} />
                  <Link href="/resources" className="text-sm font-semibold text-brand-600">Resources</Link>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </AppShell>
  );
}
