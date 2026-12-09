import Link from "next/link";
import { ArrowRight, ClipboardCheck, CircleCheck, Compass, Gauge, Sparkles, Target } from "lucide-react";
import AppShell from "@/components/AppShell";
import Badge, { priorityTone, statusTone } from "@/components/Badge";
import ProgressBar from "@/components/ProgressBar";
import { requireUser } from "@/lib/auth";
import { getAttemptCount, getLearnerState } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const user = await requireUser();
  const [s, attempts] = await Promise.all([getLearnerState(user), getAttemptCount(user.id)]);
  const done = s.roadmap.filter((x) => x.status === "Completed").length;
  const pct = s.roadmap.length ? Math.round((done / s.roadmap.length) * 100) : 0;
  const next = s.roadmap.find((x) => x.status === "Recommended Next");
  const openGaps = s.gaps.filter((g) => g.priority !== "Met");

  const stats = [
    { label: "Career readiness", value: `${s.readiness}%`, note: s.career?.title ?? "Choose a goal", icon: Gauge },
    { label: "Roadmap stages done", value: `${done}/${s.roadmap.length}`, note: `${pct}% of roadmap`, icon: CircleCheck },
    { label: "Skills to improve", value: String(openGaps.length), note: "vs. career targets", icon: Target },
    { label: "Assessments taken", value: String(attempts), note: attempts ? "Retake to update scores" : "Take your first one", icon: ClipboardCheck },
  ];

  return (
    <AppShell>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">Welcome, {user.name.split(" ")[0]}</h1>
          <p className="mt-2 text-slate-500">
            Goal: <span className="font-semibold text-ink">{s.career?.title ?? "not set"}</span> · {pct}% of your roadmap complete.
          </p>
        </div>
        <Link href="/roadmap" className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700">
          Continue Learning <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((st) => {
          const Icon = st.icon;
          return (
            <div key={st.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">{st.label}</p>
                <Icon className="h-5 w-5 text-slate-400" />
              </div>
              <p className="mt-3 text-2xl font-bold text-ink">{st.value}</p>
              <p className="mt-1 text-xs text-slate-500">{st.note}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <div className="relative overflow-hidden rounded-2xl bg-ink p-6 text-white sm:p-8">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-600/30" />
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-brand-100">
                <Sparkles className="h-4 w-4" /> Personalized next step
              </span>
              {attempts === 0 ? (
                <>
                  <h2 className="mt-4 text-xl font-semibold sm:text-2xl">Take your skill assessment first</h2>
                  <p className="mt-3 text-sm text-slate-300">It finds your gaps and builds your roadmap.</p>
                  <Link href="/assessment" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-ink">
                    Start assessment <ArrowRight className="h-4 w-4" />
                  </Link>
                </>
              ) : (
                <>
                  <h2 className="mt-4 text-xl font-semibold sm:text-2xl">
                    {next ? `Your next focus: ${next.skill.name}` : "All roadmap stages complete. Nice work!"}
                  </h2>
                  {next && (
                    <p className="mt-3 text-sm text-slate-300">
                      {next.score === null ? "Not assessed yet" : `Current score ${next.score}%`} · aim for {next.target}% ({next.depth.toLowerCase()}).
                    </p>
                  )}
                  <Link href="/roadmap" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-ink">
                    View Learning Roadmap <ArrowRight className="h-4 w-4" />
                  </Link>
                </>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="font-semibold text-ink">Roadmap overview</h2>
            <div className="mt-4"><ProgressBar value={pct} /></div>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {s.roadmap.slice(0, 6).map((st) => (
                <div key={st.skill.id} className="rounded-xl border border-slate-200 p-4">
                  <p className="text-xs text-slate-400">Stage {st.order}</p>
                  <p className="mt-1 text-sm font-semibold text-ink">{st.skill.name}</p>
                  <div className="mt-3"><Badge tone={statusTone(st.status)}>{st.status}</Badge></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-rose-500" />
              <h2 className="font-semibold text-ink">Your skill gaps</h2>
            </div>
            <ul className="mt-5 space-y-4">
              {openGaps.slice(0, 6).map((g) => (
                <li key={g.skillId}>
                  <div className="flex justify-between gap-2">
                    <span className="text-sm font-medium">{g.name}</span>
                    <Badge tone={priorityTone(g.priority)}>{g.priority}</Badge>
                  </div>
                  <div className="relative mt-2 h-2 rounded-full bg-slate-100">
                    <div className="h-full rounded-full bg-slate-400" style={{ width: `${g.score ?? 0}%` }} />
                    <div className="absolute -top-1 h-4 w-0.5 bg-ink" style={{ left: `${g.target}%` }} />
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    {g.score === null ? "Not assessed" : `${g.score}% now`} · target {g.target}%
                  </p>
                </li>
              ))}
              {!openGaps.length && <li className="text-sm text-slate-500">No gaps. You meet every target.</li>}
            </ul>
            <Link href="/skills" className="mt-5 inline-block text-sm font-semibold text-brand-600">See all skills</Link>
          </div>

          <Link href="/career" className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-5 text-sm font-semibold text-slate-700 shadow-sm hover:border-brand-200">
            <Compass className="h-5 w-5 text-brand-600" /> Change career goal
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
