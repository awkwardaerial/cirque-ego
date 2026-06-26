import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { asc, eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { classes, curriculumGrades } from "@/db/schema";
import { canManageCurriculum } from "@/lib/permissions";

async function resolveClass(classId: string) {
  const [row] = await db
    .select()
    .from(classes)
    .where(eq(classes.id, classId))
    .limit(1);
  return row;
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ classId: string }> },
) {
  const { classId } = await params;
  const grades = await db
    .select()
    .from(curriculumGrades)
    .where(eq(curriculumGrades.classId, classId))
    .orderBy(asc(curriculumGrades.sortOrder));

  return NextResponse.json({ grades });
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ classId: string }> },
) {
  const session = await auth();
  const { classId } = await params;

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

  const body = (await request.json()) as {
    gradeNumber?: number;
    name?: string;
    description?: string;
  };

  if (!body.name?.trim() || body.gradeNumber == null) {
    return NextResponse.json({ error: "Grade number and name required" }, { status: 400 });
  }

  const classRow = await resolveClass(classId);
  if (!classRow) {
    return NextResponse.json({ error: "Class not found" }, { status: 404 });
  }

  const gradeId = `${classId}-g${body.gradeNumber}`;

  const [grade] = await db
    .insert(curriculumGrades)
    .values({
      id: gradeId,
      classId,
      gradeNumber: body.gradeNumber,
      name: body.name.trim(),
      description: body.description?.trim() || null,
      sortOrder: body.gradeNumber,
    })
    .onConflictDoUpdate({
      target: curriculumGrades.id,
      set: {
        name: body.name.trim(),
        description: body.description?.trim() || null,
        sortOrder: body.gradeNumber,
      },
    })
    .returning();

  return NextResponse.json({ grade });
}
