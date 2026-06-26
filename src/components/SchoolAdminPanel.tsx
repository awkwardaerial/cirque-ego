"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { InviteRole } from "@/lib/types";

type ClassRow = { id: string; classNumber: string; name: string };
type InviteRow = {
  invite: {
    id: string;
    code: string;
    role: InviteRole;
    label: string | null;
    recipientEmail: string | null;
    useCount: number;
    maxUses: number | null;
  };
  className: string;
  classNumber: string;
  joinUrl?: string;
};

type SchoolAdminPanelProps = {
  schoolId: string;
};

export function SchoolAdminPanel({ schoolId }: SchoolAdminPanelProps) {
  const [school, setSchool] = useState<{ id: string; name: string } | null>(null);
  const [classes, setClasses] = useState<ClassRow[]>([]);
  const [codes, setCodes] = useState<InviteRow[]>([]);
  const [adminEmail, setAdminEmail] = useState("");
  const [codeForm, setCodeForm] = useState({
    classId: "",
    role: "student" as InviteRole,
    label: "",
    recipientEmail: "",
    maxUses: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [lastJoinUrl, setLastJoinUrl] = useState<string | null>(null);

  async function load() {
    const [schoolRes, codesRes] = await Promise.all([
      fetch(`/api/admin/schools/${schoolId}`),
      fetch(`/api/admin/schools/${schoolId}/invite-codes`),
    ]);
    if (schoolRes.ok) {
      const data = (await schoolRes.json()) as {
        school: { id: string; name: string };
        classes: ClassRow[];
      };
      setSchool(data.school);
      setClasses(data.classes);
      if (!codeForm.classId && data.classes[0]) {
        setCodeForm((f) => ({ ...f, classId: data.classes[0].id }));
      }
    }
    if (codesRes.ok) {
      const data = (await codesRes.json()) as { codes: InviteRow[] };
      setCodes(data.codes);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [schoolId]);

  async function inviteAdmin(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await fetch(`/api/admin/schools/${schoolId}/admins`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: adminEmail }),
    });
    if (!res.ok) {
      const data = (await res.json()) as { error?: string };
      setError(data.error ?? "Failed");
      return;
    }
    setAdminEmail("");
    await load();
  }

  async function createCode(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLastJoinUrl(null);
    const res = await fetch(`/api/admin/schools/${schoolId}/invite-codes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        classId: codeForm.classId,
        role: codeForm.role,
        label: codeForm.label || undefined,
        recipientEmail: codeForm.recipientEmail || undefined,
        maxUses: codeForm.maxUses ? Number(codeForm.maxUses) : undefined,
      }),
    });
    if (!res.ok) {
      const data = (await res.json()) as { error?: string };
      setError(data.error ?? "Failed to create code");
      return;
    }
    const data = (await res.json()) as { joinUrl: string };
    setLastJoinUrl(data.joinUrl);
    setCodeForm((f) => ({ ...f, label: "", recipientEmail: "", maxUses: "" }));
    await load();
  }

  const baseUrl = typeof window !== "undefined" ? window.location.origin : "";

  return (
    <div className="space-y-10">
      <header>
        <p className="text-sm text-[var(--muted)]">School admin</p>
        <h1 className="text-2xl font-bold">{school?.name ?? schoolId}</h1>
        <p className="text-sm text-[var(--muted)]">
          School ID <span className="font-mono text-[var(--accent)]">{schoolId}</span>
        </p>
      </header>

      <section className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5">
        <h2 className="text-lg font-semibold">Invite codes for teachers & students</h2>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Generate a code or link to email. Students and teachers sign in with Google, then
          redeem the code.
        </p>
        <form onSubmit={createCode} className="mt-4 grid gap-3 sm:grid-cols-2">
          <select
            value={codeForm.classId}
            onChange={(e) => setCodeForm({ ...codeForm, classId: e.target.value })}
            className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-3 text-sm sm:col-span-2"
          >
            {classes.map((c) => (
              <option key={c.id} value={c.id}>
                Class #{c.classNumber} — {c.name}
              </option>
            ))}
          </select>
          <select
            value={codeForm.role}
            onChange={(e) =>
              setCodeForm({ ...codeForm, role: e.target.value as InviteRole })
            }
            className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-3 text-sm"
          >
            <option value="student">Student code</option>
            <option value="teacher">Teacher code</option>
          </select>
          <input
            placeholder="Label (e.g. Fall 2026 cohort)"
            value={codeForm.label}
            onChange={(e) => setCodeForm({ ...codeForm, label: e.target.value })}
            className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-3 text-sm"
          />
          <input
            type="email"
            placeholder="Recipient email (optional lock)"
            value={codeForm.recipientEmail}
            onChange={(e) => setCodeForm({ ...codeForm, recipientEmail: e.target.value })}
            className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-3 text-sm"
          />
          <input
            type="number"
            min={1}
            placeholder="Max uses (optional)"
            value={codeForm.maxUses}
            onChange={(e) => setCodeForm({ ...codeForm, maxUses: e.target.value })}
            className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-3 text-sm"
          />
          <button
            type="submit"
            className="btn-touch rounded-lg bg-[var(--accent)] px-4 py-3 text-sm font-medium text-white sm:col-span-2 sm:w-auto sm:py-2"
          >
            Generate invite code
          </button>
        </form>
        {lastJoinUrl && (
          <p className="mt-3 break-all text-sm">
            New link:{" "}
            <a href={lastJoinUrl} className="text-[var(--accent)] underline">
              {lastJoinUrl}
            </a>
          </p>
        )}
      </section>

      <section className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5">
        <h2 className="text-lg font-semibold">Add another school admin</h2>
        <form onSubmit={inviteAdmin} className="mt-3 flex flex-col gap-3 sm:flex-row">
          <input
            type="email"
            required
            placeholder="Admin email"
            value={adminEmail}
            onChange={(e) => setAdminEmail(e.target.value)}
            className="flex-1 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-3 text-sm"
          />
          <button
            type="submit"
            className="btn-touch rounded-lg border border-[var(--accent)] px-4 py-3 text-sm font-medium sm:w-auto sm:py-2"
          >
            Invite admin
          </button>
        </form>
      </section>

      {error && <p className="text-sm text-red-400">{error}</p>}

      <section>
        <h2 className="text-lg font-semibold">Active invite codes</h2>
        {codes.length === 0 ? (
          <p className="mt-2 text-sm text-[var(--muted)]">No codes yet.</p>
        ) : (
          <ul className="mt-3 space-y-3">
            {codes.map((row) => (
              <li
                key={row.invite.id}
                className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-4 text-sm"
              >
                <p className="font-mono text-lg text-[var(--accent)]">{row.invite.code}</p>
                <p className="text-[var(--muted)]">
                  {row.invite.role} · Class #{row.classNumber} {row.className}
                  {row.invite.label ? ` · ${row.invite.label}` : ""}
                </p>
                <p className="mt-1 break-all text-[var(--muted)]">
                  {baseUrl}/join/code/{row.invite.code}
                </p>
                <p className="text-xs text-[var(--muted)]">
                  Uses: {row.invite.useCount}
                  {row.invite.maxUses != null ? ` / ${row.invite.maxUses}` : ""}
                  {row.invite.recipientEmail ? ` · Locked to ${row.invite.recipientEmail}` : ""}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h2 className="text-lg font-semibold">Classes</h2>
        <ul className="mt-2 space-y-2">
          {classes.map((c) => (
            <li key={c.id}>
              <Link
                href={`/s/${schoolId}/c/${c.classNumber}`}
                className="text-[var(--accent)] underline"
              >
                Class #{c.classNumber} — {c.name}
              </Link>
              {" · "}
              <Link
                href={`/s/${schoolId}/c/${c.classNumber}/manage`}
                className="text-[var(--muted)] underline"
              >
                Curriculum editor
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
