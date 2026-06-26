import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { and, eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import {
  classMemberships,
  curriculumGrades,
  moveVideos,
  moves,
} from "@/db/schema";
import { canManageCurriculum, isSuperAdmin } from "@/lib/permissions";

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  }

  const body = (await request.json()) as {
    moveId: string;
    videoUrl: string;
    title?: string;
    notes?: string;
    videoType: "teacher_demo" | "student_submission";
  };

  const { moveId, videoUrl, title, notes, videoType } = body;

  if (!moveId || !videoUrl || !videoType) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const [move] = await db.select().from(moves).where(eq(moves.id, moveId)).limit(1);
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

  const classId = gradeRow.grade.classId;

  const [membership] = await db
    .select()
    .from(classMemberships)
    .where(
      and(
        eq(classMemberships.userId, session.user.id),
        eq(classMemberships.classId, classId),
      ),
    )
    .limit(1);

  if (!membership) {
    return NextResponse.json({ error: "Not enrolled in this class" }, { status: 403 });
  }

  if (videoType === "teacher_demo") {
    const canUploadDemo =
      membership.role === "teacher" ||
      (await canManageCurriculum(
        session.user.id,
        session.user.role,
        session.user.schoolId,
        classId,
      ));
    if (!canUploadDemo) {
      return NextResponse.json({ error: "Teachers only" }, { status: 403 });
    }
  } else if (membership.role !== "student" && !isSuperAdmin(session.user.role)) {
    const isTeacherMember = membership.role === "teacher";
    if (isTeacherMember) {
      return NextResponse.json({ error: "Students only for submissions" }, { status: 403 });
    }
  }

  const [video] = await db
    .insert(moveVideos)
    .values({
      id: randomUUID(),
      moveId,
      uploadedByUserId: session.user.id,
      videoType,
      videoUrl: videoUrl.trim(),
      title: title?.trim() || null,
      notes: notes?.trim() || null,
    })
    .returning();

  return NextResponse.json({ video });
}
