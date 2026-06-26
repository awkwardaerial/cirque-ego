"use client";

import Image from "next/image";
import Link from "next/link";
import { useSession, signIn, signOut } from "next-auth/react";
import { ROLE_LABELS } from "@/lib/types";

export function Header() {
  const { data: session, status } = useSession();
  const role = session?.user?.role;
  const schoolId = session?.user?.schoolId;

  return (
    <header
      className="sticky top-0 z-40 bg-[var(--banner)]"
      style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-6 sm:py-4">
        <Link href="/" className="flex min-w-0 shrink items-center">
          <Image
            src="/cirque-ego-wordmark.png"
            alt="Cirque-Ego"
            width={320}
            height={72}
            className="h-8 w-auto max-w-[min(100%,11rem)] object-contain object-left sm:h-11 sm:max-w-none"
            priority
          />
        </Link>
        <nav className="flex shrink-0 items-center gap-2 text-sm sm:gap-4">
          <Link
            href="/s/STRAPS-001/c/001"
            className="hidden text-[var(--muted)] transition-colors hover:text-[var(--stone)] md:inline"
          >
            Straps-A-Holics
          </Link>
          {status === "loading" ? (
            <span className="text-[var(--muted)]">…</span>
          ) : session ? (
            <div className="flex items-center gap-2 sm:gap-3">
              {(role === "super_admin" || role === "admin") && (
                <Link href="/admin" className="hidden text-xs text-[var(--accent)] sm:inline">
                  Super Admin
                </Link>
              )}
              {(role === "school_admin" || role === "super_admin" || role === "admin") &&
                schoolId && (
                  <Link
                    href={`/admin/schools/${schoolId}`}
                    className="hidden text-xs text-[var(--accent)] sm:inline"
                  >
                    School Admin
                  </Link>
                )}
              <span className="hidden max-w-[8rem] truncate text-[var(--muted)] lg:inline">
                {session.user.name} · {role ? ROLE_LABELS[role] : ""}
              </span>
              <button
                type="button"
                onClick={() => signOut()}
                className="min-h-[2.5rem] rounded-lg border border-[var(--border)] px-3 py-2 text-xs text-[var(--stone)] sm:min-h-0 sm:py-1.5 sm:text-sm"
              >
                Sign out
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => signIn("google")}
              className="min-h-[2.5rem] rounded-lg bg-gradient-to-r from-[var(--accent)] to-[var(--accent-hot)] px-3 py-2 text-xs font-medium text-white sm:min-h-0 sm:px-3 sm:py-1.5 sm:text-sm"
            >
              <span className="sm:hidden">Sign in</span>
              <span className="hidden sm:inline">Sign in with Google</span>
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
