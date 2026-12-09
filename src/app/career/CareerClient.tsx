"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Brain, Check, ChartColumn, Layers, Monitor, Server, type LucideIcon } from "lucide-react";
import { setCareer } from "@/app/actions";
import ProgressBar from "@/components/ProgressBar";

type Career = {
  id: string; title: string; description: string; demand: string;
  reqs: { name: string; target: number; jobShare: number }[];
};

const icons: Record<string, LucideIcon> = { frontend: Monitor, backend: Server, fullstack: Layers, data: ChartColumn, ml: Brain };

export default function CareerClient({ careers, currentId }: { careers: Career[]; currentId: string | null }) {
  const [selected, setSelected] = useState(currentId ?? careers[0].id);
  const [pending, start] = useTransition();
  const router = useRouter();
  const chosen = careers.find((c) => c.id === selected)!;

  function save() {
    start(async () => {
      await setCareer(selected);
      router.push("/assessment");
    });
  }

  return (
    <div className="mx-auto max-w-5xl">
      <div className="text-center">
        <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">Choose your career goal</h1>
        <p className="mx-auto mt-3 max-w-xl text-slate-500">
          Your gaps and roadmap are built around the role you want. You can change this any time.
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {careers.map((career) => {
          const Icon = icons[career.id] ?? Monitor;
          const on = career.id === selected;
          return (
            <button
              key={career.id}
              onClick={() => setSelected(career.id)}
              className={`relative flex flex-col rounded-2xl border bg-white p-6 text-left transition hover:-translate-y-0.5 ${
                on ? "border-brand-600 shadow-lg shadow-brand-600/10 ring-1 ring-brand-600" : "border-slate-200 shadow-sm hover:border-slate-300"
              }`}
            >
              <span className={`absolute right-5 top-5 flex h-6 w-6 items-center justify-center rounded-full border-2 ${on ? "border-brand-600 bg-brand-600" : "border-slate-300"}`}>
                {on && <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} />}
              </span>
              <span className={`flex h-12 w-12 items-center justify-center rounded-xl ${on ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-600"}`}>
                <Icon className="h-6 w-6" />
              </span>
              <h2 className="mt-5 text-lg font-semibold text-ink">{career.title}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-500">{career.description}</p>
              <p className="mt-4 text-xs font-semibold text-emerald-600">{career.demand}</p>
            </button>
          );
        })}
      </div>

      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="font-semibold text-ink">What {chosen.title} jobs ask for</h2>
        <p className="mt-1 text-sm text-slate-500">
          Share of sampled job postings that mention each skill (approximate) and the depth we recommend.
        </p>
        <div className="mt-5 space-y-4">
          {chosen.reqs.map((r) => (
            <div key={r.name}>
              <div className="mb-1.5 flex justify-between text-sm">
                <span className="font-medium text-slate-700">{r.name}</span>
                <span className="text-slate-500">~{r.jobShare}% of jobs · target {r.target}%</span>
              </div>
              <ProgressBar value={r.jobShare} color="bg-brand-600" size="sm" />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row">
        <p className="text-sm text-slate-600">
          Selected goal: <span className="font-semibold text-ink">{chosen.title}</span>
        </p>
        <button
          onClick={save}
          disabled={pending}
          className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 disabled:bg-slate-300"
        >
          {pending ? "Saving…" : "Save & take assessment"} <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
