import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-12">
      <section className="space-y-6">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[var(--accent)]">
            Education Platform
          </p>
          <p className="max-w-2xl text-lg text-[var(--muted)]">
            Master your body. Defy gravity. Schools host circus curriculum by class —
            teachers post demo videos and grade student submissions for each move.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link
            href="/s/STRAPS-001/c/001"
            className="btn-touch inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-[var(--accent)] to-[var(--accent-hot)] px-5 py-3 font-medium text-white sm:py-2.5"
          >
            View Straps-A-Holics
          </Link>
          <Link
            href="/join/straps-aholics-demo?role=student"
            className="btn-touch inline-flex items-center justify-center rounded-lg border border-[var(--border)] px-5 py-3 sm:py-2.5 hover:border-[var(--accent)]"
          >
            Join as student
          </Link>
          <Link
            href="/join/straps-aholics-demo?role=teacher"
            className="btn-touch inline-flex items-center justify-center rounded-lg border border-[var(--border)] px-5 py-3 sm:py-2.5 hover:border-[var(--accent)]"
          >
            Join as teacher
          </Link>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {[
          {
            title: "School + Class #",
            body: "Each school gets an ID (e.g. STRAPS-001) and numbered classes students can bookmark.",
          },
          {
            title: "Moves by grade",
            body: "Curriculum is organized by grade level — 101 Foundations through 301 Level 2.",
          },
          {
            title: "Video + grading",
            body: "Teachers and students sign in with Google, upload videos per move, teachers assign letter grades.",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5"
          >
            <h2 className="font-semibold">{item.title}</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">{item.body}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
