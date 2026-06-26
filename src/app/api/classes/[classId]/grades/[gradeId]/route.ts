import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { curriculumGrades } from "@/db/schema";
import { canManageCurriculum } from "@/lib/permissions";

async function getGradeClassId(gradeId: string) {
  const [grade] = await db
    .select()
    .from(curriculumGrades)
    .where(eq(curriculumGrades.id, gradeId))
    .limit(1);
  return grade;
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ classId: string; gradeId: string }> },
) {
  const session = await auth();
  const { classId, gradeId } = await params;

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  }

  const allowed = await canManageCurriculum(
    session.user.id,
    session.user.role,
    session.user.schoolId,
    classId,
  );
  if (!allowed) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const grade = await getGradeClassId(gradeId);
  if (!grade || grade.classId !== classId) {
    return NextResponse.json({ error: "Grade not found" }, { status: 404 });
  }

  const body = (await request.json()) as {
    name?: string;
    description?: string | null;
    gradeNumber?: number;
  };

  const updates: {
    name?: string;
    description?: string | null;
    gradeNumber?: number;
    sortOrder?: number;
  } = {};

  if (body.name !== undefined) {
    const name = body.name.trim();
    if (!name) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }
    updates.name = name;
  }
  if (body.description !== undefined) {
    updates.description = body.description?.trim() || null;
  }
  if (body.gradeNumber !== undefined) {
    updates.gradeNumber = body.gradeNumber;
    updates.sortOrder = body.gradeNumber;
  }

  const [updated] = await db
    .update(curriculumGrades)
    .set(updates)
    .where(eq(curriculumGrades.id, gradeId))
    .returning();

  return NextResponse.json({ grade: updated });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ classId: string; gradeId: string }> },
) {
  const session = await auth();
  const { classId, gradeId } = await params;

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  }

  const allowed = await canManageCurriculum(
    session.user.id,
    session.user.role,
    session.user.schoolId,
    classId,
  );
  if (!allowed) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const grade = await getGradeClassId(gradeId);
  if (!grade || grade.classId !== classId) {
    return NextResponse.json({ error: "Grade not found" }, { status: 404 });
  }

  await db.delete(curriculumGrades).where(eq(curriculumGrades.id, gradeId));
  return NextResponse.json({ ok: true });
}
