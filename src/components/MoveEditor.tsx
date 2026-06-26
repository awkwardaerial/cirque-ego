"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type MoveEditorProps = {
  moveId: string;
  initialDescription: string | null;
  initialDetails: string | null;
};

export function MoveEditor({
  moveId,
  initialDescription,
  initialDetails,
}: MoveEditorProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [description, setDescription] = useState(initialDescription ?? "");
  const [details, setDetails] = useState(initialDetails ?? "");

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const res = await fetch(`/api/moves/${moveId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ description, details }),
    });

    setSaving(false);
    if (!res.ok) {
      const data = (await res.json()) as { error?: string };
      setError(data.error ?? "Failed to save");
      return;
    }

    setOpen(false);
    router.refresh();
  }

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="text-sm font-medium text-[var(--accent)]"
      >
        {open ? "Cancel edit" : "Edit description & details"}
      </button>

      {open && (
        <form onSubmit={save} className="mt-4 space-y-3">
          <label className="block text-sm">
            <span className="font-medium text-[var(--stone)]">Short description</span>
            <span className="mt-1 block text-xs text-[var(--muted)]">
              Shown under the move title (e.g. prerequisites).
            </span>
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-2 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm"
            />
          </label>
          <label className="block text-sm">
            <span className="font-medium text-[var(--stone)]">Full move details</span>
            <span className="mt-1 block text-xs text-[var(--muted)]">
              Rubric, cues, progression ladder, grading criteria.
            </span>
            <textarea
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              rows={12}
              className="mt-2 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 font-mono text-xs leading-relaxed"
            />
          </label>
          {error && <p className="text-sm text-red-400">{error}</p>}
          <button
            type="submit"
            disabled={saving}
            className="btn-touch rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
          >
            {saving ? "Saving…" : "Save changes"}
          </button>
        </form>
      )}
    </div>
  );
}
