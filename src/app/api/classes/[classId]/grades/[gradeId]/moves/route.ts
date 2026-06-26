import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { curriculumGrades, moves } from "@/db/schema";
import { canManageCurriculum } from "@/lib/permissions";
import { slugify } from "@/lib/utils";

export async function POST(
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

  const [grade] = await db
    .select()
    .from(curriculumGrades)
    .where(eq(curriculumGrades.id, gradeId))
    .limit(1);

  if (!grade || grade.classId !== classId) {
    return NextResponse.json({ error: "Grade not found" }, { status: 404 });
  }

  const body = (await request.json()) as {
    name?: string;
    description?: string;
    details?: string;
    slug?: string;
  };

  if (!body.name?.trim()) {
    return NextResponse.json({ error: "Move name required" }, { status: 400 });
  }

  const slug = body.slug?.trim() || slugify(body.name);
  const moveId = `${gradeId}-${slug}`;

  const existingMoves = await db
    .select()
    .from(moves)
    .where(eq(moves.gradeId, gradeId));

  const [move] = await db
    .insert(moves)
    .values({
      id: moveId,
      gradeId,
      name: body.name.trim(),
      slug,
      description: body.description?.trim() || null,
      details: body.details?.trim() || null,
      sortOrder: existingMoves.length,
    })
    .onConflictDoUpdate({
      target: moves.id,
      set: {
        name: body.name.trim(),
        slug,
        description: body.description?.trim() || null,
        details: body.details?.trim() || null,
      },
    })
    .returning();

  return NextResponse.json({ move });
}
