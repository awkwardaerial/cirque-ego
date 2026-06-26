import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { classMemberships, users } from "@/db/schema";
import { getClassByShareToken } from "@/lib/auth-helpers";
import type { ClassMemberRole } from "@/lib/types";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ token: string }> },
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  }

  const { token } = await params;
  const body = (await request.json()) as { role?: ClassMemberRole };
  const role = body.role ?? "student";

  if (role !== "teacher" && role !== "student") {
    return NextResponse.json({ error: "Invalid role" }, { status: 400 });
  }

  const classRow = await getClassByShareToken(token);
  if (!classRow) {
    return NextResponse.json({ error: "Class not found" }, { status: 404 });
  }

  await db
    .insert(classMemberships)
    .values({
      userId: session.user.id,
      classId: classRow.class.id,
      role,
    })
    .onConflictDoUpdate({
      target: [classMemberships.userId, classMemberships.classId],
      set: { role },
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
      .set({ role, schoolId: classRow.school.id })
      .where(eq(users.id, session.user.id));
  } else if (currentUser && !currentUser.schoolId) {
    await db
      .update(users)
      .set({ schoolId: classRow.school.id })
      .where(eq(users.id, session.user.id));
  }

  return NextResponse.json({
    ok: true,
    schoolId: classRow.school.id,
    classNumber: classRow.class.classNumber,
    role,
  });
}
