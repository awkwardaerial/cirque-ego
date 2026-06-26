import { Suspense } from "react";
import { JoinClient } from "./JoinClient";

export default async function JoinPage({
  params,
  searchParams,
}: {
  params: Promise<{ token: string }>;
  searchParams: Promise<{ role?: string }>;
}) {
  const { token } = await params;
  const { role } = await searchParams;

  return (
    <Suspense fallback={<p className="text-center text-[var(--muted)]">Loading…</p>}>
      <JoinClient token={token} role={role === "teacher" ? "teacher" : "student"} />
    </Suspense>
  );
}
