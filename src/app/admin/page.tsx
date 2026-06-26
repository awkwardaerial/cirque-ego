import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { SuperAdminPanel } from "@/components/SuperAdminPanel";
import { canAccessSuperAdmin } from "@/lib/permissions";

export const dynamic = "force-dynamic";

export default async function SuperAdminPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");
  if (!canAccessSuperAdmin(session.user.role)) {
    return (
      <p className="text-[var(--muted)]">
        Super Admin access only. Set <code className="text-[var(--accent)]">SUPER_ADMIN_EMAIL</code>{" "}
        in your environment to your Google email, then sign in again.
      </p>
    );
  }

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[var(--accent)]">
          Platform
        </p>
        <h1 className="text-2xl font-bold">Super Admin</h1>
        <p className="text-sm text-[var(--muted)]">
          Create schools and assign School Admins.
        </p>
      </header>
      <SuperAdminPanel />
    </div>
  );
}
