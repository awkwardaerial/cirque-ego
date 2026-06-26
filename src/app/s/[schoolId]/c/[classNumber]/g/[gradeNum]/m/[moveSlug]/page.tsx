import Link from "next/link";
import { notFound } from "next/navigation";
import { and, asc, eq } from "drizzle-orm";
import { alias } from "drizzle-orm/pg-core";
import { auth } from "@/auth";
import { db } from "@/db";
import {
  classMemberships,
  curriculumGrades,
  moveVideos,
  moves,
  users,
} from "@/db/schema";
import { VideoCard } from "@/components/VideoCard";
import { SubmissionAccess } from "@/components/SubmissionAccess";
import { MoveEditor } from "@/components/MoveEditor";
import { getClassBySchoolAndNumber } from "@/lib/auth-helpers";
import { canManageCurriculum } from "@/lib/permissions";

export const dynamic = "force-dynamic";

export default async function MovePage({
  params,
}: {
  params: Promise<{
    schoolId: string;
    classNumber: string;
    gradeNum: string;
    moveSlug: string;
  }>;
}) {
  const { schoolId, classNumber, gradeNum, moveSlug } = await params;
  const classRow = await getClassBySchoolAndNumber(schoolId, classNumber);
  if (!classRow) notFound();

  const gradeNumber = parseInt(gradeNum, 10);
  const [grade] = await db
    .select()
    .from(curriculumGrades)
    .where(
      and(
        eq(curriculumGrades.classId, classRow.class.id),
        eq(curriculumGrades.gradeNumber, gradeNumber),
      ),
    )
    .limit(1);

  if (!grade) notFound();

  const [move] = await db
    .select()
    .from(moves)
    .where(and(eq(moves.gradeId, grade.id), eq(moves.slug, moveSlug)))
    .limit(1);

  if (!move) notFound();

  const session = await auth();
  const uploader = alias(users, "uploader");
  const grader = alias(users, "grader");

  const videos = await db
    .select({
      video: moveVideos,
      uploaderName: uploader.name,
      graderName: grader.name,
    })
    .from(moveVideos)
    .leftJoin(uploader, eq(moveVideos.uploadedByUserId, uploader.id))
    .leftJoin(grader, eq(moveVideos.gradedByUserId, grader.id))
    .where(eq(moveVideos.moveId, move.id))
    .orderBy(asc(moveVideos.submittedAt));

  let canTeach = false;
  let isMember = false;
  if (session?.user?.id) {
    const [membership] = await db
      .select()
      .from(classMemberships)
      .where(
        and(
          eq(classMemberships.userId, session.user.id),
          eq(classMemberships.classId, classRow.class.id),
        ),
      )
      .limit(1);
    isMember = !!membership;
    canTeach = await canManageCurriculum(
      session.user.id,
      session.user.role,
      session.user.schoolId,
      classRow.class.id,
    );
  }

  const teacherExample = videos.find((v) => v.video.isTeacherExample);
  const teacherVideos = videos.filter((v) => v.video.videoType === "teacher_demo");
  const studentVideos = videos.filter(
    (v) => v.video.videoType === "student_submission",
  );

  return (
    <div className="space-y-8">
      <nav className="text-sm text-[var(--muted)]">
        <Link href={`/s/${schoolId}/c/${classNumber}`} className="hover:text-white">
          ← {classRow.class.name}
        </Link>
        <span className="mx-2">/</span>
        <span>Grade {grade.gradeNumber}</span>
      </nav>

      <header className="space-y-3">
        <p className="text-sm text-[var(--muted)]">{grade.name}</p>
        <h1 className="text-2xl font-bold sm:text-3xl">{move.name}</h1>
        {move.description && (
          <p className="text-sm text-[var(--accent)]">{move.description}</p>
        )}
        {move.details && (
          <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 sm:p-5">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-[var(--accent)]">
              Move details
            </h2>
            <div className="mt-3 whitespace-pre-wrap break-words text-sm leading-relaxed text-[var(--stone)]">
              {move.details}
            </div>
          </div>
        )}
      </header>

      {canTeach && (
        <MoveEditor
          moveId={move.id}
          initialDescription={move.description}
          initialDetails={move.details}
        />
      )}

      <SubmissionAccess
        shareToken={classRow.class.shareToken}
        moveId={move.id}
        isLoggedIn={Boolean(session?.user)}
        isMember={isMember}
        isTeacher={canTeach}
      />

      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Teacher Example</h2>
        <p className="text-sm text-[var(--muted)]">
          The featured student submission teachers select as the model performance for this move.
        </p>
        {!teacherExample ? (
          <p className="text-sm text-[var(--muted)]">
            No Teacher Example yet. Teachers can pick the best student submission below.
          </p>
        ) : (
          <div className="max-w-2xl">
            <VideoCard
              video={{
                ...teacherExample.video,
                uploaderName: teacherExample.uploaderName,
                graderName: teacherExample.graderName,
              }}
              canGrade={false}
              canSetTeacherExample={canTeach}
              featured
            />
          </div>
        )}
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Teacher demos ({teacherVideos.length})</h2>
        {teacherVideos.length === 0 ? (
          <p className="text-sm text-[var(--muted)]">No teacher-uploaded demo videos yet.</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {teacherVideos.map((v) => (
              <VideoCard
                key={v.video.id}
                video={{
                  ...v.video,
                  uploaderName: v.uploaderName,
                  graderName: v.graderName,
                }}
                canGrade={false}
              />
            ))}
          </div>
        )}
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold">
          Student submissions ({studentVideos.length})
        </h2>
        {studentVideos.length === 0 ? (
          <p className="text-sm text-[var(--muted)]">No student submissions yet.</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {studentVideos.map((v) => (
              <VideoCard
                key={v.video.id}
                video={{
                  ...v.video,
                  uploaderName: v.uploaderName,
                  graderName: v.graderName,
                }}
                canGrade={canTeach}
                canSetTeacherExample={canTeach}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
