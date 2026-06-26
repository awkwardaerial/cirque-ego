import Link from "next/link";

type ClassLinksProps = {
  schoolId: string;
  classNumber: string;
  shareToken: string;
  baseUrl?: string;
};

export function ClassLinks({
  schoolId,
  classNumber,
  shareToken,
  baseUrl = "",
}: ClassLinksProps) {
  const classUrl = `${baseUrl}/s/${schoolId}/c/${classNumber}`;
  const teacherJoin = `${baseUrl}/join/${shareToken}?role=teacher`;
  const studentJoin = `${baseUrl}/join/${shareToken}?role=student`;

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 sm:p-5">
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-[var(--muted)]">
        Class links
      </h2>
      <dl className="space-y-4 text-sm">
        <div className="grid grid-cols-2 gap-3 sm:block sm:space-y-0">
          <div>
            <dt className="text-[var(--muted)]">School ID</dt>
            <dd className="font-mono text-[var(--accent)]">{schoolId}</dd>
          </div>
          <div>
            <dt className="text-[var(--muted)]">Class #</dt>
            <dd className="font-mono">{classNumber}</dd>
          </div>
        </div>
        <div>
          <dt className="text-[var(--muted)]">Class page</dt>
          <dd className="mt-1">
            <Link href={classUrl} className="break-all text-[var(--accent)] underline">
              {classUrl}
            </Link>
          </dd>
        </div>
        <div>
          <dt className="text-[var(--muted)]">Teacher join</dt>
          <dd className="mt-1">
            <Link href={teacherJoin} className="break-all text-[var(--accent)] underline">
              {teacherJoin}
            </Link>
          </dd>
        </div>
        <div>
          <dt className="text-[var(--muted)]">Student join</dt>
          <dd className="mt-1">
            <Link href={studentJoin} className="break-all text-[var(--accent)] underline">
              {studentJoin}
            </Link>
          </dd>
        </div>
      </dl>
    </div>
  );
}
