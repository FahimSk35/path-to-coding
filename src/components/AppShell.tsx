import type { ReactNode } from "react";
import { requireUser } from "@/lib/auth";
import { getLearnerState } from "@/lib/data";
import ShellClient from "./ShellClient";

// Server component: loads the logged-in learner (redirects to /login if none)
// and passes what the sidebar/top bar needs to the client shell.
export default async function AppShell({ children }: { children: ReactNode }) {
  const user = await requireUser();
  const state = await getLearnerState(user);
  const initials = user.name.split(/\s+/).map((p) => p[0]).slice(0, 2).join("").toUpperCase();
  return (
    <ShellClient
      name={user.name}
      initials={initials}
      careerTitle={state.career?.title ?? "No goal chosen"}
      done={state.roadmap.filter((s) => s.status === "Completed").length}
      total={state.roadmap.length}
    >
      {children}
    </ShellClient>
  );
}
