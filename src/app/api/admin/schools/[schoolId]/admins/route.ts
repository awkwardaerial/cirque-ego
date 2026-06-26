import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { schoolAdminInvites, users } from "@/db/schema";
import { canManageSchool } from "@/lib/permissions";
import { applySchoolAdminInvite } from "@/lib/user-roles";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ schoolId: string }> },
) {
  const session = await auth();
  const { schoolId } = await params;

  if (
    !session?.user?.id ||
    !canManageSchool(session.user.role, session.user.schoolId, schoolId)
  ) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = (await request.json()) as { email?: string };
  const email = body.email?.trim().toLowerCase();
  if (!email) {
    return NextResponse.json({ error: "Email required" }, { status: 400 });
  }

  await db
    .insert(schoolAdminInvites)
    .values({
      email,
      schoolId,
      createdByUserId: session.user.id,
    })
    .onConflictDoNothing();

  const [existingUser] = await db
    .select()
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  if (existingUser) {
    await applySchoolAdminInvite(email, existingUser.id);
  }

  return NextResponse.json({ ok: true, email });
}
