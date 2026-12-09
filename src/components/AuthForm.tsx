"use client";

import { useActionState } from "react";
import Link from "next/link";
import { login, signup, type FormState } from "@/app/actions";

type Career = { id: string; title: string };

const input =
  "mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100";

export default function AuthForm({ mode, careers = [] }: { mode: "login" | "signup"; careers?: Career[] }) {
  const [state, action, pending] = useActionState<FormState, FormData>(mode === "login" ? login : signup, undefined);
  const isSignup = mode === "signup";

  return (
    <div className="mx-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <h1 className="text-2xl font-bold text-ink">{isSignup ? "Create your account" : "Welcome back"}</h1>
      <p className="mt-1 text-sm text-slate-500">
        {isSignup ? "Pick a career goal, then take a short skill assessment." : "Log in to see your roadmap."}
      </p>

      <form action={action} className="mt-6 space-y-4">
        {isSignup && (
          <label className="block text-sm font-medium text-slate-700">
            Full name
            <input name="name" required autoComplete="name" className={input} />
          </label>
        )}
        <label className="block text-sm font-medium text-slate-700">
          Email
          <input name="email" type="email" required autoComplete="email" className={input} />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Password
          <input
            name="password"
            type="password"
            required
            minLength={isSignup ? 8 : undefined}
            autoComplete={isSignup ? "new-password" : "current-password"}
            className={input}
          />
          {isSignup && <span className="mt-1 block text-xs font-normal text-slate-400">At least 8 characters.</span>}
        </label>
        {isSignup && (
          <label className="block text-sm font-medium text-slate-700">
            Career goal
            <select name="careerId" required defaultValue="" className={input}>
              <option value="" disabled>Choose one…</option>
              {careers.map((c) => (
                <option key={c.id} value={c.id}>{c.title}</option>
              ))}
            </select>
          </label>
        )}

        {state?.error && (
          <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">{state.error}</p>
        )}

        <button
          disabled={pending}
          className="w-full rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 disabled:bg-slate-300"
        >
          {pending ? "Please wait…" : isSignup ? "Sign up" : "Log in"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        {isSignup ? "Already have an account? " : "New here? "}
        <Link href={isSignup ? "/login" : "/signup"} className="font-semibold text-brand-600">
          {isSignup ? "Log in" : "Sign up"}
        </Link>
      </p>
    </div>
  );
}
