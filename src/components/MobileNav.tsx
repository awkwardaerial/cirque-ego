"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signIn } from "next-auth/react";

const tabs = [
  { href: "/", label: "Home", icon: "⌂" },
  { href: "/s/STRAPS-001/c/001", label: "Class", icon: "◎" },
] as const;

export function MobileNav() {
  const pathname = usePathname();
  const { data: session } = useSession();

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[var(--border)] bg-black/95 backdrop-blur-md md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
      aria-label="Mobile navigation"
    >
      <div className="mx-auto flex max-w-lg items-stretch">
        {tabs.map((tab) => {
          const active =
            tab.href === "/"
              ? pathname === "/"
              : pathname.startsWith(tab.href);
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex flex-1 flex-col items-center justify-center gap-0.5 py-2.5 text-xs font-medium transition-colors ${
                active ? "text-[var(--accent)]" : "text-[var(--muted)]"
              }`}
            >
              <span className="text-base leading-none" aria-hidden>
                {tab.icon}
              </span>
              {tab.label}
            </Link>
          );
        })}
        {session ? (
          <Link
            href="/s/STRAPS-001/c/001"
            className="flex flex-1 flex-col items-center justify-center gap-0.5 py-2.5 text-xs font-medium text-[var(--muted)]"
          >
            <span className="text-base leading-none" aria-hidden>
              ●
            </span>
            {session.user.role === "teacher" ? "Teacher" : "Student"}
          </Link>
        ) : (
          <button
            type="button"
            onClick={() => signIn("google")}
            className="flex flex-1 flex-col items-center justify-center gap-0.5 py-2.5 text-xs font-medium text-[var(--accent)]"
          >
            <span className="text-base leading-none" aria-hidden>
              ↗
            </span>
            Sign in
          </button>
        )}
      </div>
    </nav>
  );
}
