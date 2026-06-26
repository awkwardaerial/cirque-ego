"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { formatDate, embedVideoUrl } from "@/lib/utils";
import { LETTER_GRADES } from "@/lib/types";
import type { MoveVideo } from "@/db/schema";

type VideoWithUser = MoveVideo & {
  uploaderName: string | null;
  graderName: string | null;
};

type VideoCardProps = {
  video: VideoWithUser;
  canGrade: boolean;
  canSetTeacherExample?: boolean;
  featured?: boolean;
};

export function VideoCard({
  video,
  canGrade,
  canSetTeacherExample = false,
  featured = false,
}: VideoCardProps) {
  const router = useRouter();
  const embed = embedVideoUrl(video.videoUrl);
  const [letterGrade, setLetterGrade] = useState(video.letterGrade ?? "");
  const [score, setScore] = useState(video.score?.toString() ?? "");
  const [feedback, setFeedback] = useState(video.teacherFeedback ?? "");
  const [saving, setSaving] = useState(false);
  const [promoting, setPromoting] = useState(false);

  async function saveGrade(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    await fetch(`/api/videos/${video.id}/grade`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        letterGrade: letterGrade || undefined,
        score: score ? Number(score) : undefined,
        teacherFeedback: feedback || undefined,
      }),
    });
    setSaving(false);
    router.refresh();
  }

  async function toggleTeacherExample(set: boolean) {
    setPromoting(true);
    await fetch(`/api/videos/${video.id}/teacher-example`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ set }),
    });
    setPromoting(false);
    router.refresh();
  }

  const isExample = video.isTeacherExample || featured;

  return (
    <article
      className={`overflow-hidden rounded-xl border bg-[var(--card)] ${
        isExample ? "border-[var(--accent)] ring-1 ring-[var(--accent)]/40" : "border-[var(--border)]"
      }`}
    >
      {embed && embed.includes("youtube.com") ? (
        <div className="aspect-video w-full bg-black">
          <iframe
            src={embed}
            title={video.title ?? "Video"}
            className="h-full w-full"
            allowFullScreen
          />
        </div>
      ) : embed ? (
        <div className="aspect-video w-full bg-black">
          <iframe src={embed} title={video.title ?? "Video"} className="h-full w-full" />
        </div>
      ) : (
        <div className="border-b border-[var(--border)] p-4">
          <a
            href={video.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--accent)] underline"
          >
            Open video →
          </a>
        </div>
      )}

      <div className="space-y-2 p-4 text-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-medium">{video.title ?? "Untitled"}</span>
          <div className="flex flex-wrap gap-1">
            {isExample && (
              <span className="rounded-full bg-[var(--accent)]/20 px-2 py-0.5 text-xs font-semibold text-[var(--accent)]">
                Teacher Example
              </span>
            )}
            <span
              className={`rounded-full px-2 py-0.5 text-xs ${
                video.videoType === "teacher_demo"
                  ? "bg-blue-900/50 text-blue-200"
                  : "bg-emerald-900/50 text-emerald-200"
              }`}
            >
              {video.videoType === "teacher_demo" ? "Teacher demo" : "Student submission"}
            </span>
          </div>
        </div>
        <p className="text-[var(--muted)]">
          By {video.uploaderName ?? "Unknown"} · Submitted {formatDate(video.submittedAt)}
        </p>
        {video.notes && <p>{video.notes}</p>}

        {video.videoType === "student_submission" && (
          <div className="mt-2 rounded-lg bg-[var(--background)] p-3">
            {video.letterGrade ? (
              <p>
                <span className="text-[var(--muted)]">Grade: </span>
                <strong className="text-[var(--accent)]">{video.letterGrade}</strong>
                {video.score != null && ` (${video.score}/100)`}
                {video.graderName && (
                  <span className="text-[var(--muted)]">
                    {" "}
                    · Graded by {video.graderName} on {formatDate(video.gradedAt)}
                  </span>
                )}
              </p>
            ) : (
              <p className="text-[var(--muted)]">Awaiting teacher grade</p>
            )}
            {video.teacherFeedback && (
              <p className="mt-1 text-[var(--muted)]">Feedback: {video.teacherFeedback}</p>
            )}
          </div>
        )}

        {canSetTeacherExample && video.videoType === "student_submission" && (
          <div className="border-t border-[var(--border)] pt-3">
            {video.isTeacherExample ? (
              <button
                type="button"
                disabled={promoting}
                onClick={() => toggleTeacherExample(false)}
                className="btn-touch rounded-lg border border-[var(--border)] px-4 py-3 text-sm text-[var(--muted)] sm:w-auto sm:py-2"
              >
                {promoting ? "Updating…" : "Remove as Teacher Example"}
              </button>
            ) : (
              <button
                type="button"
                disabled={promoting}
                onClick={() => toggleTeacherExample(true)}
                className="btn-touch rounded-lg bg-gradient-to-r from-[var(--accent)] to-[var(--accent-hot)] px-4 py-3 text-sm font-medium text-white sm:w-auto sm:py-2"
              >
                {promoting ? "Setting…" : "Set as Teacher Example"}
              </button>
            )}
          </div>
        )}

        {canGrade && video.videoType === "student_submission" && (
          <form onSubmit={saveGrade} className="mt-3 space-y-3 border-t border-[var(--border)] pt-3">
            <p className="text-xs font-semibold uppercase text-[var(--muted)]">Grade submission</p>
            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              <select
                value={letterGrade}
                onChange={(e) => setLetterGrade(e.target.value)}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-3 sm:w-auto sm:py-2"
              >
                <option value="">Letter grade</option>
                {LETTER_GRADES.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
              <input
                type="number"
                min={0}
                max={100}
                placeholder="Score /100"
                value={score}
                onChange={(e) => setScore(e.target.value)}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-3 sm:w-24 sm:py-2"
              />
            </div>
            <textarea
              placeholder="Teacher feedback"
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              rows={2}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-3 sm:py-2"
            />
            <button
              type="submit"
              disabled={saving}
              className="btn-touch rounded-lg bg-[var(--accent)] px-4 py-3 text-sm font-medium text-white sm:w-auto sm:py-2"
            >
              {saving ? "Saving…" : "Save grade"}
            </button>
          </form>
        )}
      </div>
    </article>
  );
}
