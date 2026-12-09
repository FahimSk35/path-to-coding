import { redirect } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import AuthForm from "@/components/AuthForm";
import { getUser } from "@/lib/auth";
import { getCareers } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function SignupPage() {
  if (await getUser()) redirect("/dashboard");
  const careers = await getCareers();
  return (
    <>
      <SiteHeader />
      <main className="px-4 py-16">
        <AuthForm mode="signup" careers={careers.map((c) => ({ id: c.id, title: c.title }))} />
      </main>
    </>
  );
}
