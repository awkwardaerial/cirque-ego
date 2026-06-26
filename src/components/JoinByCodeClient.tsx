"use client";

import { useEffect, useState } from "react";
import { useSession, signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

type JoinByCodeClientProps = {
  code: string;
};

export function JoinByCodeClient({ code }: JoinByCodeClientProps) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [joining, setJoining] = useState(false);

  useEffect(() => {
    if (status !== "authenticated" || !session || joining) return;

    async function redeem() {
      setJoining(true);
      const res = await fetch(`/api/join/code/${code}`, { method: "POST" });
      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        setError(data.error ?? "Invalid code");
        setJoining(false);
        return;
      }
      const data = (await res.json()) as {
        schoolId: string;
        classNumber: string;
      };
      router.push(`/s/${data.schoolId}/c/${data.classNumber}`);
    }

    redeem();
  }, [status, session, code, joining, router]);

  if (status === "loading" || joining) {
    return <p className="text-center text-[var(--muted)]">Redeeming invite code…</p>;
  }

  if (!session) {
    return (
      <div className="mx-auto max-w-md space-y-4 text-center">
        <h1 className="text-2xl font-bold">Join with invite code</h1>
        <p className="font-mono text-xl text-[var(--accent)]">{code}</p>
        <p className="text-[var(--muted)]">
          Sign in with Google to join your school class.
        </p>
        <button
          type="button"
          onClick={() => signIn("google")}
          className="btn-touch w-full rounded-lg bg-[var(--accent)] px-5 py-3 font-medium text-white"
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
