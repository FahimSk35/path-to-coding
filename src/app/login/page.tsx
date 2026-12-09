import { redirect } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import AuthForm from "@/components/AuthForm";
import { getUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  if (await getUser()) redirect("/dashboard");
  return (
    <>
      <SiteHeader />
      <main className="px-4 py-16">
        <AuthForm mode="login" />
      </main>
    </>
  );
}
