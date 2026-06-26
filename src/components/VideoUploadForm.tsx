"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type VideoUploadFormProps = {
  moveId: string;
  videoType: "teacher_demo" | "student_submission";
  label: string;
  submitLabel?: string;
};

export function VideoUploadForm({
  moveId,
  videoType,
  label,
  submitLabel = "Add video",
}: VideoUploadFormProps) {
  const router = useRouter();
  const [videoUrl, setVideoUrl] = useState("");
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const res = await fetch("/api/videos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ moveId, videoUrl, title, notes, videoType }),
    });

    if (!res.ok) {
      const data = (await res.json()) as { error?: string };
      setError(data.error ?? "Upload failed");
      setLoading(false);
      return;
    }

    setVideoUrl("");
    setTitle("");
    setNotes("");
    setLoading(false);
    router.refresh();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 sm:p-5"
    >
      <h3 className="mb-3 font-medium">{label}</h3>
      <p className="mb-3 text-xs text-[var(--muted)]">
        Paste a YouTube, Google Drive, or direct video URL. Date is recorded automatically.
      </p>
      <div className="space-y-3">
        <input
          type="url"
          required
          placeholder="https://youtube.com/watch?v=… or Google Drive link"
          value={videoUrl}
          onChange={(e) => setVideoUrl(e.target.value)}
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-3 text-sm sm:py-2"
        />
        <input
          type="text"
          placeholder="Title (optional)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-3 text-sm sm:py-2"
        />
        <textarea
          placeholder="Notes (optional)"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={2}
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-3 text-sm sm:py-2"
        />
        {error && <p className="text-sm text-red-400">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="btn-touch rounded-lg bg-[var(--accent)] px-4 py-3 text-sm font-medium text-white disabled:opacity-50 sm:w-auto sm:py-2"
        >
          {loading ? "Saving…" : submitLabel}
        </button>
      </div>
    </form>
  );
}
