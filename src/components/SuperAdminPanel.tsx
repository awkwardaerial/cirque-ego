"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type SchoolRow = {
  school: { id: string; name: string; slug: string };
  classes: { id: string; classNumber: string; name: string }[];
};

export function SuperAdminPanel() {
  const router = useRouter();
  const [schools, setSchools] = useState<SchoolRow[]>([]);
  const [pendingAdmins, setPendingAdmins] = useState<
    { email: string; schoolId: string }[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    id: "",
    name: "",
    classNumber: "001",
    adminEmail: "",
  });

  async function load() {
    const res = await fetch("/api/admin/schools");
    if (!res.ok) {
      setError("Could not load schools");
      setLoading(false);
      return;
    }
    const data = (await res.json()) as {
      schools: SchoolRow[];
      pendingAdmins: { email: string; schoolId: string }[];
    };
    setSchools(data.schools);
    setPendingAdmins(data.pendingAdmins);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function createSchool(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await fetch("/api/admin/schools", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (!res.ok) {
      const data = (await res.json()) as { error?: string };
      setError(data.error ?? "Failed to create school");
      return;
    }
    setForm({ id: "", name: "", classNumber: "001", adminEmail: "" });
    await load();
    router.refresh();
  }

  if (loading) return <p className="text-[var(--muted)]">Loading…</p>;

  return (
    <div className="space-y-10">
      <section className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5">
        <h2 className="text-lg font-semibold">Create school</h2>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Super Admins create schools and invite School Admins by email. They sign in with
          Google to activate access.
        </p>
        <form onSubmit={createSchool} className="mt-4 grid gap-3 sm:grid-cols-2">
          <input
            required
            placeholder="School ID (e.g. STRAPS-002)"
            value={form.id}
            onChange={(e) => setForm({ ...form, id: e.target.value })}
            className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-3 text-sm"
          />
          <input
            required
            placeholder="School name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-3 text-sm"
          />
          <input
            placeholder="First class # (default 001)"
            value={form.classNumber}
            onChange={(e) => setForm({ ...form, classNumber: e.target.value })}
            className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-3 text-sm"
          />
          <input
            type="email"
            placeholder="School admin email"
            value={form.adminEmail}
            onChange={(e) => setForm({ ...form, adminEmail: e.target.value })}
            className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-3 text-sm"
          />
          <button
            type="submit"
            className="btn-touch rounded-lg bg-[var(--accent)] px-4 py-3 text-sm font-medium text-white sm:col-span-2 sm:w-auto sm:py-2"
          >
            Create school + invite admin
          </button>
        </form>
        {error && <p className="mt-2 text-sm text-red-400">{error}</p>}
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Schools</h2>
        {schools.length === 0 ? (
          <p className="text-sm text-[var(--muted)]">No schools yet.</p>
        ) : (
          <ul className="space-y-3">
            {schools.map(({ school, classes: classList }) => (
              <li
                key={school.id}
                className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold">{school.name}</p>
                    <p className="text-sm text-[var(--muted)]">
                      ID <span className="font-mono text-[var(--accent)]">{school.id}</span>
                    </p>
                  </div>
                  <Link
                    href={`/admin/schools/${school.id}`}
                    className="text-sm text-[var(--accent)] underline"
                  >
                    School admin view →
                  </Link>
                </div>
                <ul className="mt-2 text-sm text-[var(--muted)]">
                  {classList.map((c) => (
                    <li key={c.id}>
                      Class #{c.classNumber}: {c.name}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        )}
      </section>

      {pendingAdmins.length > 0 && (
        <section>
          <h2 className="text-lg font-semibold">Pending school admin invites</h2>
          <ul className="mt-2 space-y-1 text-sm text-[var(--muted)]">
            {pendingAdmins.map((a) => (
              <li key={`${a.email}-${a.schoolId}`}>
                {a.email} → {a.schoolId}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
