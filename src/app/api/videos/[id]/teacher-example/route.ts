import { NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import {
  curriculumGrades,
  moveVideos,
  moves,
} from "@/db/schema";
import { canManageCurriculum } from "@/lib/permissions";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  }

  const { id } = await params;
  const body = (await request.json()) as { set?: boolean };
  const setExample = body.set !== false;

  const [video] = await db
    .select()
    .from(moveVideos)
    .where(eq(moveVideos.id, id))
    .limit(1);

  if (!video) {
    return NextResponse.json({ error: "Video not found" }, { status: 404 });
  }

  if (video.videoType !== "student_submission") {
    return NextResponse.json(
      { error: "Only student submissions can be set as the Teacher Example" },
      { status: 400 },
    );
  }

  const [move] = await db.select().from(moves).where(eq(moves.id, video.moveId)).limit(1);
  if (!move) {
    return NextResponse.json({ error: "Move not found" }, { status: 404 });
  }

  const [gradeRow] = await db
    .select({ grade: curriculumGrades })
    .from(curriculumGrades)
    .where(eq(curriculumGrades.id, move.gradeId))
    .limit(1);

  if (!gradeRow) {
    return NextResponse.json({ error: "Grade not found" }, { status: 404 });
  }

  const allowed = await canManageCurriculum(
    session.user.id,
    session.user.role,
    session.user.schoolId,
    gradeRow.grade.classId,
  );

  if (!allowed) {
    return NextResponse.json({ error: "Not a teacher for this class" }, { status: 403 });
  }

  if (!setExample) {
    const [updated] = await db
      .update(moveVideos)
      .set({
        isTeacherExample: false,
        promotedByUserId: null,
        promotedAt: null,
      })
      .where(eq(moveVideos.id, id))
      .returning();

    return NextResponse.json({ video: updated });
  }

  await db
    .update(moveVideos)
    .set({
      isTeacherExample: false,
      promotedByUserId: null,
      promotedAt: null,
    })
    .where(eq(moveVideos.moveId, video.moveId));

  const [updated] = await db
    .update(moveVideos)
    .set({
      isTeacherExample: true,
      promotedByUserId: session.user.id,
      promotedAt: new Date(),
    })
    .where(eq(moveVideos.id, id))
    .returning();

  return NextResponse.json({ video: updated });
}
