import { eq } from "drizzle-orm";
import { db } from "@/db";
import { schoolAdminInvites, users } from "@/db/schema";

export async function applySchoolAdminInvite(email: string, userId: string) {
  const [invite] = await db
    .select()
    .from(schoolAdminInvites)
    .where(eq(schoolAdminInvites.email, email.toLowerCase()))
    .limit(1);

  if (!invite) return;

  await db
    .update(users)
    .set({
      role: "school_admin",
      schoolId: invite.schoolId,
    })
    .where(eq(users.id, userId));

  await db
    .delete(schoolAdminInvites)
    .where(eq(schoolAdminInvites.email, email.toLowerCase()));
}

export async function promoteSuperAdminIfConfigured(email: string, userId: string) {
  const superEmail = process.env.SUPER_ADMIN_EMAIL?.toLowerCase();
  if (!superEmail || email.toLowerCase() !== superEmail) return;

  await db
    .update(users)
    .set({ role: "super_admin", schoolId: null })
    .where(eq(users.id, userId));
}

export async function applyPendingRoles(email: string, userId: string) {
  await promoteSuperAdminIfConfigured(email, userId);
  await applySchoolAdminInvite(email, userId);
}
