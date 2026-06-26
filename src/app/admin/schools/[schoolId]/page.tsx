import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { SchoolAdminPanel } from "@/components/SchoolAdminPanel";
import { canManageSchool } from "@/lib/permissions";

export const dynamic = "force-dynamic";

export default async function SchoolAdminPage({
  params,
}: {
  params: Promise<{ schoolId: string }>;
}) {
  const { schoolId } = await params;
  const session = await auth();
  if (!session?.user) redirect("/login");

  if (!canManageSchool(session.user.role, session.user.schoolId, schoolId)) {
    return <p className="text-[var(--muted)]">You do not have access to this school.</p>;
  }

  return <SchoolAdminPanel schoolId={schoolId} />;
}
