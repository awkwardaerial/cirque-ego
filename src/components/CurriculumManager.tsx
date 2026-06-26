"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type Grade = {
  id: string;
  gradeNumber: number;
  name: string;
  description: string | null;
};

type Move = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  details: string | null;
  gradeId: string;
};

type CurriculumManagerProps = {
  classId: string;
  schoolId: string;
  classNumber: string;
  grades: Grade[];
  movesByGrade: Record<string, Move[]>;
};

export function CurriculumManager({
  classId,
  schoolId,
  classNumber,
  grades,
  movesByGrade,
}: CurriculumManagerProps) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [gradeForm, setGradeForm] = useState({
    gradeNumber: "",
    name: "",
    description: "",
  });
  const [moveForm, setMoveForm] = useState({
    gradeId: grades[0]?.id ?? "",
    name: "",
    description: "",
    details: "",
  });
  const [editingGradeId, setEditingGradeId] = useState<string | null>(null);
  const [editingMoveId, setEditingMoveId] = useState<string | null>(null);
  const [gradeEdit, setGradeEdit] = useState({
    name: "",
    description: "",
    gradeNumber: "",
  });
  const [moveEdit, setMoveEdit] = useState({
    name: "",
    description: "",
    details: "",
  });

  async function addGrade(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await fetch(`/api/classes/${classId}/grades`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        gradeNumber: Number(gradeForm.gradeNumber),
        name: gradeForm.name,
        description: gradeForm.description || undefined,
      }),
    });
    if (!res.ok) {
      const data = (await res.json()) as { error?: string };
      setError(data.error ?? "Failed to add grade");
      return;
    }
    setGradeForm({ gradeNumber: "", name: "", description: "" });
    router.refresh();
  }

  async function addMove(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await fetch(`/api/classes/${classId}/grades/${moveForm.gradeId}/moves`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: moveForm.name,
        description: moveForm.description || undefined,
        details: moveForm.details || undefined,
      }),
    });
    if (!res.ok) {
      const data = (await res.json()) as { error?: string };
      setError(data.error ?? "Failed to add move");
      return;
    }
    setMoveForm((f) => ({ ...f, name: "", description: "", details: "" }));
    router.refresh();
  }

  async function deleteGrade(gradeId: string) {
    if (!confirm("Delete this grade and all its moves?")) return;
    await fetch(`/api/classes/${classId}/grades/${gradeId}`, { method: "DELETE" });
    router.refresh();
  }

  async function deleteMove(moveId: string) {
    if (!confirm("Delete this move?")) return;
    await fetch(`/api/moves/${moveId}`, { method: "DELETE" });
    router.refresh();
  }

  function startEditGrade(grade: Grade) {
    setEditingGradeId(grade.id);
    setEditingMoveId(null);
    setGradeEdit({
      name: grade.name,
      description: grade.description ?? "",
      gradeNumber: String(grade.gradeNumber),
    });
  }

  function startEditMove(move: Move) {
    setEditingMoveId(move.id);
    setEditingGradeId(null);
    setMoveEdit({
      name: move.name,
      description: move.description ?? "",
      details: move.details ?? "",
    });
  }

  async function saveGradeEdit(gradeId: string, e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await fetch(`/api/classes/${classId}/grades/${gradeId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: gradeEdit.name,
        description: gradeEdit.description,
        gradeNumber: Number(gradeEdit.gradeNumber),
      }),
    });
    if (!res.ok) {
      const data = (await res.json()) as { error?: string };
      setError(data.error ?? "Failed to update grade");
      return;
    }
    setEditingGradeId(null);
    router.refresh();
  }

  async function saveMoveEdit(moveId: string, e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await fetch(`/api/moves/${moveId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: moveEdit.name,
        description: moveEdit.description,
        details: moveEdit.details,
      }),
    });
    if (!res.ok) {
      const data = (await res.json()) as { error?: string };
      setError(data.error ?? "Failed to update move");
      return;
    }
    setEditingMoveId(null);
    router.refresh();
  }

  return (
    <div className="space-y-10">
      <header>
        <Link
          href={`/s/${schoolId}/c/${classNumber}`}
          className="text-sm text-[var(--muted)] hover:text-white"
        >
          ← Back to class
        </Link>
        <h1 className="mt-2 text-2xl font-bold">Edit curriculum</h1>
        <p className="text-sm text-[var(--muted)]">
          Add grade categories and movements. Edit descriptions and full rubric text for any existing item.
        </p>
      </header>

      <section className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5">
        <h2 className="font-semibold">Add grade category</h2>
        <form onSubmit={addGrade} className="mt-3 grid gap-3 sm:grid-cols-3">
          <input
            required
            type="number"
            placeholder="Grade # (e.g. 101)"
            value={gradeForm.gradeNumber}
            onChange={(e) => setGradeForm({ ...gradeForm, gradeNumber: e.target.value })}
            className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-3 text-sm"
          />
          <input
            required
            placeholder="Grade name"
            value={gradeForm.name}
            onChange={(e) => setGradeForm({ ...gradeForm, name: e.target.value })}
            className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-3 text-sm sm:col-span-2"
          />
          <textarea
            placeholder="Grade description"
            value={gradeForm.description}
            onChange={(e) => setGradeForm({ ...gradeForm, description: e.target.value })}
            rows={2}
            className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-3 text-sm sm:col-span-3"
          />
          <button
            type="submit"
            className="btn-touch rounded-lg bg-[var(--accent)] px-4 py-3 text-sm font-medium text-white sm:w-auto sm:py-2"
          >
            Add grade
          </button>
        </form>
      </section>

      <section className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5">
        <h2 className="font-semibold">Add movement</h2>
        <form onSubmit={addMove} className="mt-3 grid gap-3">
          <select
            value={moveForm.gradeId}
            onChange={(e) => setMoveForm({ ...moveForm, gradeId: e.target.value })}
            className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-3 text-sm"
          >
            {grades.map((g) => (
              <option key={g.id} value={g.id}>
                Grade {g.gradeNumber} — {g.name}
              </option>
            ))}
          </select>
          <input
            required
            placeholder="Movement name"
            value={moveForm.name}
            onChange={(e) => setMoveForm({ ...moveForm, name: e.target.value })}
            className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-3 text-sm"
          />
          <input
            placeholder="Short description"
            value={moveForm.description}
            onChange={(e) => setMoveForm({ ...moveForm, description: e.target.value })}
            className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-3 text-sm"
          />
          <textarea
            placeholder="Full movement details (from your curriculum PDF — objectives, cues, pass criteria)"
            value={moveForm.details}
            onChange={(e) => setMoveForm({ ...moveForm, details: e.target.value })}
            rows={6}
            className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-3 text-sm"
          />
          <button
            type="submit"
            className="btn-touch rounded-lg bg-[var(--accent)] px-4 py-3 text-sm font-medium text-white sm:w-auto sm:py-2"
          >
            Add movement
          </button>
        </form>
      </section>

      {error && <p className="text-sm text-red-400">{error}</p>}

      <section className="space-y-6">
        <h2 className="text-lg font-semibold">Current curriculum</h2>
        {grades.length === 0 ? (
          <p className="text-sm text-[var(--muted)]">No grades yet.</p>
        ) : (
          grades.map((grade) => (
            <div
              key={grade.id}
              className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  {editingGradeId === grade.id ? (
                    <form onSubmit={(e) => saveGradeEdit(grade.id, e)} className="grid gap-2">
                      <input
                        required
                        value={gradeEdit.gradeNumber}
                        onChange={(e) =>
                          setGradeEdit({ ...gradeEdit, gradeNumber: e.target.value })
                        }
                        type="number"
                        placeholder="Grade #"
                        className="w-28 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm"
                      />
                      <input
                        required
                        value={gradeEdit.name}
                        onChange={(e) => setGradeEdit({ ...gradeEdit, name: e.target.value })}
                        placeholder="Grade name"
                        className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm"
                      />
                      <textarea
                        value={gradeEdit.description}
                        onChange={(e) =>
                          setGradeEdit({ ...gradeEdit, description: e.target.value })
                        }
                        placeholder="Grade description"
                        rows={2}
                        className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm"
                      />
                      <div className="flex gap-2">
                        <button
                          type="submit"
                          className="rounded-lg bg-[var(--accent)] px-3 py-2 text-xs font-medium text-white"
                        >
                          Save grade
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingGradeId(null)}
                          className="text-xs text-[var(--muted)]"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  ) : (
                    <>
                      <h3 className="font-semibold">
                        {grade.name}{" "}
                        <span className="text-sm font-normal text-[var(--muted)]">
                          #{grade.gradeNumber}
                        </span>
                      </h3>
                      {grade.description && (
                        <p className="text-sm text-[var(--muted)]">{grade.description}</p>
                      )}
                    </>
                  )}
                </div>
                {editingGradeId !== grade.id && (
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => startEditGrade(grade)}
                      className="text-xs text-[var(--accent)]"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteGrade(grade.id)}
                      className="text-xs text-red-400"
                    >
                      Delete grade
                    </button>
                  </div>
                )}
              </div>
              <ul className="mt-3 space-y-2">
                {(movesByGrade[grade.id] ?? []).map((move) => (
                  <li
                    key={move.id}
                    className="rounded-lg border border-[var(--border)] p-3 text-sm"
                  >
                    {editingMoveId === move.id ? (
                      <form onSubmit={(e) => saveMoveEdit(move.id, e)} className="grid gap-2">
                        <input
                          required
                          value={moveEdit.name}
                          onChange={(e) => setMoveEdit({ ...moveEdit, name: e.target.value })}
                          placeholder="Movement name"
                          className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm"
                        />
                        <input
                          value={moveEdit.description}
                          onChange={(e) =>
                            setMoveEdit({ ...moveEdit, description: e.target.value })
                          }
                          placeholder="Short description (prerequisites, summary)"
                          className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm"
                        />
                        <textarea
                          value={moveEdit.details}
                          onChange={(e) => setMoveEdit({ ...moveEdit, details: e.target.value })}
                          placeholder="Full movement details"
                          rows={8}
                          className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-xs leading-relaxed"
                        />
                        <div className="flex gap-2">
                          <button
                            type="submit"
                            className="rounded-lg bg-[var(--accent)] px-3 py-2 text-xs font-medium text-white"
                          >
                            Save move
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingMoveId(null)}
                            className="text-xs text-[var(--muted)]"
                          >
                            Cancel
                          </button>
                        </div>
                      </form>
                    ) : (
                      <>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <Link
                            href={`/s/${schoolId}/c/${classNumber}/g/${grade.gradeNumber}/m/${move.slug}`}
                            className="font-medium text-[var(--accent)] underline"
                          >
                            {move.name}
                          </Link>
                          <div className="flex gap-3">
                            <button
                              type="button"
                              onClick={() => startEditMove(move)}
                              className="text-xs text-[var(--accent)]"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteMove(move.id)}
                              className="text-xs text-red-400"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                        {move.description && (
                          <p className="mt-1 text-[var(--muted)]">{move.description}</p>
                        )}
                        {move.details && (
                          <p className="mt-1 line-clamp-3 whitespace-pre-wrap text-xs text-[var(--stone)]">
                            {move.details}
                          </p>
                        )}
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}
      </section>
    </div>
  );
}
