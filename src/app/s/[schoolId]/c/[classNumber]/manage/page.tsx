import { redirect } from "next/navigation";
import { asc, eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { curriculumGrades, moves } from "@/db/schema";
import { CurriculumManager } from "@/components/CurriculumManager";
import { getClassBySchoolAndNumber } from "@/lib/auth-helpers";
import { canManageCurriculum } from "@/lib/permissions";

export const dynamic = "force-dynamic";

export default async function ManageCurriculumPage({
  params,
}: {
  params: Promise<{ schoolId: string; classNumber: string }>;
}) {
  const { schoolId, classNumber } = await params;
  const session = await auth();
  if (!session?.user) redirect("/login");

  const row = await getClassBySchoolAndNumber(schoolId, classNumber);
  if (!row) redirect("/");

  const allowed = await canManageCurriculum(
    session.user.id,
    session.user.role,
    session.user.schoolId,
    row.class.id,
  );

  if (!allowed) {
    return (
      <p className="text-[var(--muted)]">
        Teachers and school admins can edit curriculum. Join this class as a teacher first.
      </p>
    );
  }

  const grades = await db
    .select()
    .from(curriculumGrades)
    .where(eq(curriculumGrades.classId, row.class.id))
    .orderBy(asc(curriculumGrades.sortOrder));

  const allMoves = await Promise.all(
    grades.map(async (grade) => {
      const gradeMoves = await db
        .select()
        .from(moves)
        .where(eq(moves.gradeId, grade.id))
        .orderBy(asc(moves.sortOrder));
      return { gradeId: grade.id, moves: gradeMoves };
    }),
  );

  const movesByGrade: Record<string, (typeof moves.$inferSelect)[]> = {};
  for (const { gradeId, moves: gradeMoves } of allMoves) {
    movesByGrade[gradeId] = gradeMoves;
  }

  return (
    <CurriculumManager
      classId={row.class.id}
      schoolId={schoolId}
      classNumber={classNumber}
      grades={grades}
      movesByGrade={movesByGrade}
    />
  );
}
