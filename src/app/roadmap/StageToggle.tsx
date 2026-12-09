"use client";

import { useTransition } from "react";
import { Check, RotateCcw } from "lucide-react";
import { toggleProgress } from "@/app/actions";

export default function StageToggle({ skillId, done }: { skillId: string; done: boolean }) {
  const [pending, start] = useTransition();
  return (
    <button
      onClick={() => start(() => toggleProgress(skillId))}
      disabled={pending}
      className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold transition disabled:opacity-50 ${
        done ? "text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50" : "bg-brand-600 text-white hover:bg-brand-700"
      }`}
    >
      {done ? <><RotateCcw className="h-4 w-4" /> Mark not done</> : <><Check className="h-4 w-4" /> Mark as completed</>}
    </button>
  );
}
