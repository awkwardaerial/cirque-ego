import Link from "next/link";
import { notFound } from "next/navigation";
import { asc, eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { curriculumGrades, moves } from "@/db/schema";
import { ClassLinks } from "@/components/ClassLinks";
import { getClassBySchoolAndNumber } from "@/lib/auth-helpers";
import { canManageCurriculum } from "@/lib/permissions";

export const dynamic = "force-dynamic";

export default async function ClassPage({
  params,
}: {
  params: Promise<{ schoolId: string; classNumber: string }>;
}) {
  const { schoolId, classNumber } = await params;
  const row = await getClassBySchoolAndNumber(schoolId, classNumber);

  if (!row) notFound();

  const { class: classRow, school } = row;

  const grades = await db
    .select()
    .from(curriculumGrades)
    .where(eq(curriculumGrades.classId, classRow.id))
    .orderBy(asc(curriculumGrades.sortOrder));

  const gradesWithMoves = await Promise.all(
    grades.map(async (grade) => {
      const gradeMoves = await db
        .select()
        .from(moves)
        .where(eq(moves.gradeId, grade.id))
        .orderBy(asc(moves.sortOrder));
      return { ...grade, moves: gradeMoves };
    }),
  );

  const baseUrl = process.env.NEXTAUTH_URL ?? "";
  const session = await auth();
  const canEdit =
    session?.user?.id &&
    (await canManageCurriculum(
      session.user.id,
      session.user.role,
      session.user.schoolId,
      classRow.id,
    ));

  return (
    <div className="space-y-12 sm:space-y-8">
      <header className="space-y-2">
        <p className="text-sm text-[var(--muted)]">
          {school.name} · School ID <span className="font-mono text-[var(--accent)]">{schoolId}</span>{" "}
          · Class # <span className="font-mono">{classNumber}</span>
        </p>
        <h1 className="text-2xl font-bold sm:text-3xl">{classRow.name}</h1>
        {classRow.description && (
          <p className="max-w-2xl text-[var(--muted)]">{classRow.description}</p>
        )}
        {canEdit && (
          <Link
            href={`/s/${schoolId}/c/${classNumber}/manage`}
            className="inline-flex text-sm font-medium text-[var(--accent)] underline"
          >
            Edit grades & movements →
          </Link>
        )}
      </header>

      <div className="rounded-xl border border-[var(--accent)]/40 bg-[var(--card)] p-4 sm:p-6">
        <h2 className="text-base font-semibold text-[var(--stone)] sm:text-lg">
          Teacher & student videos
        </h2>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Open any move below, then upload a teacher demo or submit a student video for grading.
        </p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <Link
            href={`/join/${classRow.shareToken}?role=teacher`}
            className="btn-touch inline-flex flex-1 items-center justify-center rounded-lg bg-gradient-to-r from-[var(--accent)] to-[var(--accent-hot)] px-5 py-3 text-center text-sm font-semibold text-white"
          >
            Join as teacher
          </Link>
          <Link
            href={`/join/${classRow.shareToken}?role=student`}
            className="btn-touch inline-flex flex-1 items-center justify-center rounded-lg border border-[var(--accent)] px-5 py-3 text-center text-sm font-semibold text-[var(--stone)]"
          >
            Join as student
          </Link>
        </div>
      </div>

      <ClassLinks
        schoolId={schoolId}
        classNumber={classNumber}
        shareToken={classRow.shareToken}
        baseUrl={baseUrl}
      />

      <section className="space-y-8">
        {gradesWithMoves.map((grade) => (
          <div key={grade.id}>
            <h2 className="mb-1 text-xl font-semibold">
              {grade.name}
              <span className="ml-2 text-sm font-normal text-[var(--muted)]">
                Grade {grade.gradeNumber}
              </span>
            </h2>
            {grade.description && (
              <p className="mb-4 text-sm text-[var(--muted)]">{grade.description}</p>
            )}
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {grade.moves.map((move) => (
                <li key={move.id}>
                  <Link
                    href={`/s/${schoolId}/c/${classNumber}/g/${grade.gradeNumber}/m/${move.slug}`}
                    className="block rounded-lg border border-[var(--border)] bg-[var(--card)] px-4 py-4 active:border-[var(--accent)] sm:py-3 sm:hover:border-[var(--accent)]"
                  >
                    <span className="font-medium">{move.name}</span>
                    {move.description && (
                      <p className="mt-1 line-clamp-2 text-xs text-[var(--muted)]">
                        {move.description}
                      </p>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </div>
  );
}
