import { redirect } from "next/navigation";
import AppShell from "@/components/AppShell";
import { requireUser } from "@/lib/auth";
import { getAssessmentQuestions } from "@/lib/data";
import AssessmentClient from "./AssessmentClient";

export const dynamic = "force-dynamic";

export default async function AssessmentPage() {
  const user = await requireUser();
  if (!user.careerId) redirect("/career");
  const questions = await getAssessmentQuestions(user.careerId);
  return (
    <AppShell>
      <AssessmentClient questions={questions} />
    </AppShell>
  );
}
