import AppShell from "@/components/AppShell";
import { requireUser } from "@/lib/auth";
import { getAllSkills, getCareerReqs, getCareers } from "@/lib/data";
import CareerClient from "./CareerClient";

export const dynamic = "force-dynamic";

export default async function CareerPage() {
  const user = await requireUser();
  const [careers, skills] = await Promise.all([getCareers(), getAllSkills()]);
  const names = new Map(skills.map((s) => [s.id, s.name]));
  const withReqs = await Promise.all(
    careers.map(async (c) => ({
      ...c,
      reqs: (await getCareerReqs(c.id))
        .map((r) => ({ name: names.get(r.skillId)!, target: r.target, jobShare: r.jobShare }))
        .sort((a, b) => b.jobShare - a.jobShare),
    })),
  );
  return (
    <AppShell>
      <CareerClient careers={withReqs} currentId={user.careerId} />
    </AppShell>
  );
}
