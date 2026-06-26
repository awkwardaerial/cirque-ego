import Link from "next/link";
import { VideoUploadForm } from "@/components/VideoUploadForm";

type SubmissionAccessProps = {
  shareToken: string;
  moveId: string;
  isLoggedIn: boolean;
  isMember: boolean;
  isTeacher: boolean;
};

export function SubmissionAccess({
  shareToken,
  moveId,
  isLoggedIn,
  isMember,
  isTeacher,
}: SubmissionAccessProps) {
  if (!isLoggedIn || !isMember) {
    return (
      <div className="rounded-xl border border-[var(--accent)]/40 bg-[var(--card)] p-4 sm:p-6">
        <h3 className="text-base font-semibold text-[var(--stone)] sm:text-lg">Upload videos</h3>
        <p className="mt-2 text-sm text-[var(--muted)]">
          {!isLoggedIn
            ? "Sign in with Google, then choose your role to upload or submit videos for this move."
            : "Join this class as a teacher or student to unlock uploads."}
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <Link
            href={`/join/${shareToken}?role=teacher`}
            className="btn-touch inline-flex flex-1 items-center justify-center rounded-lg bg-gradient-to-r from-[var(--accent)] to-[var(--accent-hot)] px-5 py-3 text-center text-sm font-semibold text-white"
          >
            <span className="sm:hidden">Teacher — upload demo</span>
            <span className="hidden sm:inline">Teacher — upload demo video</span>
          </Link>
          <Link
            href={`/join/${shareToken}?role=student`}
            className="btn-touch inline-flex flex-1 items-center justify-center rounded-lg border border-[var(--accent)] px-5 py-3 text-center text-sm font-semibold text-[var(--stone)] hover:bg-[var(--card)]"
          >
            <span className="sm:hidden">Student — submit video</span>
            <span className="hidden sm:inline">Student — submit video for grading</span>
          </Link>
        </div>
      </div>
    );
  }

  if (isTeacher) {
    return (
      <div className="space-y-4">
        <VideoUploadForm
          moveId={moveId}
          videoType="teacher_demo"
          label="Teacher demo video"
          submitLabel="Upload teacher demo"
        />
      </div>
    );
  }

  return (
    <VideoUploadForm
      moveId={moveId}
      videoType="student_submission"
      label="Student submission"
      submitLabel="Submit video for grading"
    />
  );
}
