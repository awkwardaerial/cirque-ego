import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { curriculumGrades, moves } from "@/db/schema";
import { canManageCurriculum } from "@/lib/permissions";
import { slugify } from "@/lib/utils";

async function getMoveWithClass(moveId: string) {
  const [move] = await db.select().from(moves).where(eq(moves.id, moveId)).limit(1);
  if (!move) return null;
  const [grade] = await db
    .select()
    .from(curriculumGrades)
    .where(eq(curriculumGrades.id, move.gradeId))
    .limit(1);
  if (!grade) return null;
  return { move, classId: grade.classId };
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ moveId: string }> },
) {
  const session = await auth();
  const { moveId } = await params;

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  }

  const row = await getMoveWithClass(moveId);
  if (!row) {
    return NextResponse.json({ error: "Move not found" }, { status: 404 });
  }

  const allowed = await canManageCurriculum(
    session.user.id,
    session.user.role,
    session.user.schoolId,
    row.classId,
  );
  if (!allowed) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = (await request.json()) as {
    name?: string;
    description?: string | null;
    details?: string | null;
  };

  const updates: {
    name?: string;
    slug?: string;
    description?: string | null;
    details?: string | null;
  } = {};

  if (body.name !== undefined) {
    const name = body.name.trim();
    if (!name) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }
    updates.name = name;
    updates.slug = slugify(name);
  }
  if (body.description !== undefined) {
    updates.description = body.description?.trim() || null;
  }
  if (body.details !== undefined) {
    updates.details = body.details?.trim() || null;
  }

  const [updated] = await db
    .update(moves)
    .set(updates)
    .where(eq(moves.id, moveId))
    .returning();

  return NextResponse.json({ move: updated });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ moveId: string }> },
) {
  const session = await auth();
  const { moveId } = await params;

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  }

  const row = await getMoveWithClass(moveId);
  if (!row) {
    return NextResponse.json({ error: "Move not found" }, { status: 404 });
  }

  const allowed = await canManageCurriculum(
    session.user.id,
    session.user.role,
    session.user.schoolId,
    row.classId,
  );
  if (!allowed) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  await db.delete(moves).where(eq(moves.id, moveId));
  return NextResponse.json({ ok: true });
}
