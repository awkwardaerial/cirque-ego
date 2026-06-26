"use client";

import { useEffect, useState } from "react";
import { useSession, signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

type JoinClientProps = {
  token: string;
  role: "teacher" | "student";
};

export function JoinClient({ token, role }: JoinClientProps) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [joining, setJoining] = useState(false);

  useEffect(() => {
    if (status !== "authenticated" || !session || joining) return;

    async function join() {
      setJoining(true);
      const res = await fetch(`/api/join/${token}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role }),
      });

      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        setError(data.error ?? "Could not join class");
        setJoining(false);
        return;
      }

      const data = (await res.json()) as {
        schoolId: string;
        classNumber: string;
      };
      router.push(`/s/${data.schoolId}/c/${data.classNumber}`);
    }

    join();
  }, [status, session, role, router, joining, token]);

  if (status === "loading" || joining) {
    return <p className="text-center text-[var(--muted)]">Joining class…</p>;
  }

  if (!session) {
    return (
      <div className="mx-auto max-w-md space-y-4 text-center">
        <h1 className="text-2xl font-bold">
          Join as {role === "teacher" ? "Teacher" : "Student"}
        </h1>
        <p className="text-[var(--muted)]">
          Sign in with Google to join this class and{" "}
          {role === "teacher" ? "grade" : "submit"} videos.
        </p>
        <button
          type="button"
          onClick={() => signIn("google")}
          className="w-full rounded-lg bg-[var(--accent)] px-5 py-3 font-medium text-white"
        >
          Sign in with Google
        </button>
      </div>
    );
  }

  if (error) {
    return <p className="text-center text-red-400">{error}</p>;
  }

  return null;
}
