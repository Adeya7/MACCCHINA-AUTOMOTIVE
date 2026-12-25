
import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { getDealershipContext } from "../../lib/supabase/dealership-context";
import { DashboardShell } from "./DashboardShell";
export const instant = false;
function AccessMessage({
  title,
  message,
}: {
  title: string;
  message: string;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f4f6f9] px-6 text-[#10243d]">
      <section className="w-full max-w-lg rounded-xl border border-[#e3e6eb] bg-white p-8 shadow-sm">
        <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#a17c42]">
          MACCHINA AUTOMOTIVE
        </p>
        <h1 className="mb-3 text-2xl font-semibold">{title}</h1>
        <p className="text-sm leading-7 text-[#64748b]">{message}</p>
        <a href="/" className="mt-6 inline-block text-sm font-semibold text-[#98713a] hover:underline">
          Return to MACCHINA
        </a>
      </section>
    </main>
  );
}

export default async function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const context = await getDealershipContext();

  if (context.status === "unauthenticated") {
    redirect("/auth/login");
  }

  if (context.status === "no_membership") {
    return (
      <AccessMessage
        title="Dealership workspace not ready"
        message="Your account is signed in, but it does not currently have an active dealership membership. Please verify your email or contact MACCHINA support."
      />
    );
  }

  if (context.status === "multiple_memberships") {
    return (
      <AccessMessage
        title="Choose your dealership workspace"
        message="Your account is associated with more than one dealership. Workspace selection is not available yet, so access is paused to protect your dealership data."
      />
    );
  }

  if (context.status === "error") {
    return (
      <AccessMessage
        title="Workspace temporarily unavailable"
        message="We could not verify your dealership workspace. Please try again later."
      />
    );
  }

  return (
    <DashboardShell
      dealership={context.dealership}
      user={context.user}
      role={context.role}
    >
      {children}
    </DashboardShell>
  );
}
