import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { classMemberships, classes, inviteCodes, users } from "@/db/schema";

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ code: string }> },
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  }

  const { code } = await params;
  const normalized = code.trim().toUpperCase();

  const [invite] = await db
    .select()
    .from(inviteCodes)
    .where(eq(inviteCodes.code, normalized))
    .limit(1);

  if (!invite) {
    return NextResponse.json({ error: "Invalid invite code" }, { status: 404 });
  }

  if (invite.expiresAt && invite.expiresAt < new Date()) {
    return NextResponse.json({ error: "Invite code expired" }, { status: 410 });
  }

  if (invite.maxUses != null && invite.useCount >= invite.maxUses) {
    return NextResponse.json({ error: "Invite code fully used" }, { status: 410 });
  }

  if (
    invite.recipientEmail &&
    session.user.email?.toLowerCase() !== invite.recipientEmail.toLowerCase()
  ) {
    return NextResponse.json(
      { error: "This code was issued for a different email address" },
      { status: 403 },
    );
  }

  await db
    .insert(classMemberships)
    .values({
      userId: session.user.id,
      classId: invite.classId,
      role: invite.role,
    })
    .onConflictDoUpdate({
      target: [classMemberships.userId, classMemberships.classId],
      set: { role: invite.role },
    });

  const [currentUser] = await db
    .select()
    .from(users)
    .where(eq(users.id, session.user.id))
    .limit(1);

  if (
    currentUser &&
    currentUser.role !== "super_admin" &&
    currentUser.role !== "school_admin" &&
    currentUser.role !== "admin"
  ) {
    await db
      .update(users)
      .set({
        role: invite.role,
        schoolId: invite.schoolId,
      })
      .where(eq(users.id, session.user.id));
  } else if (currentUser && !currentUser.schoolId) {
    await db
      .update(users)
      .set({ schoolId: invite.schoolId })
      .where(eq(users.id, session.user.id));
  }

  await db
    .update(inviteCodes)
    .set({ useCount: invite.useCount + 1 })
    .where(eq(inviteCodes.id, invite.id));

  const [klass] = await db
    .select()
    .from(classes)
    .where(eq(classes.id, invite.classId))
    .limit(1);

  return NextResponse.json({
    ok: true,
    role: invite.role,
    schoolId: invite.schoolId,
    classNumber: klass?.classNumber,
  });
}
