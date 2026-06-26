import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import { DrizzleAdapter } from "@auth/drizzle-adapter";
import { eq } from "drizzle-orm";
import { db, useLocalDatabase } from "@/db";
import {
  users,
  accounts,
  sessions,
  verificationTokens,
} from "@/db/schema";
import type { UserRole } from "@/lib/types";
import { applyPendingRoles } from "@/lib/user-roles";

const hasGoogleAuth =
  Boolean(process.env.AUTH_GOOGLE_ID) && Boolean(process.env.AUTH_GOOGLE_SECRET);

const providers = hasGoogleAuth
  ? [
      Google({
        clientId: process.env.AUTH_GOOGLE_ID!,
        clientSecret: process.env.AUTH_GOOGLE_SECRET!,
      }),
    ]
  : [];

async function syncLocalUser(user: {
  id?: string;
  email?: string | null;
  name?: string | null;
  image?: string | null;
}) {
  if (!user.email) return user.id ?? "";

  const userId = user.id ?? user.email;
  const [existing] = await db
    .select()
    .from(users)
    .where(eq(users.email, user.email))
    .limit(1);

  if (!existing) {
    await db.insert(users).values({
      id: userId,
      email: user.email,
      name: user.name ?? null,
      image: user.image ?? null,
      role: "student",
    });
    await applyPendingRoles(user.email, userId);
  } else {
    await applyPendingRoles(user.email, existing.id);
  }

  return existing?.id ?? userId;
}

const baseConfig = {
  providers,
  pages: { signIn: "/login" },
  trustHost: true,
};

export const { handlers, auth, signIn, signOut } = NextAuth(
  useLocalDatabase()
    ? {
        ...baseConfig,
        session: { strategy: "jwt" },
        callbacks: {
          async signIn({ user, account }) {
            const userId = await syncLocalUser(user);
            if (account?.provider && account.providerAccountId) {
              await db
                .insert(accounts)
                .values({
                  userId,
                  type: "oauth",
                  provider: account.provider,
                  providerAccountId: account.providerAccountId,
                })
                .onConflictDoNothing();
            }
            return true;
          },
          async jwt({ token, user }) {
            if (user?.email) {
              token.sub = await syncLocalUser(user);
            }
            if (token.sub) {
              const [row] = await db
                .select()
                .from(users)
                .where(eq(users.id, token.sub))
                .limit(1);
              if (row) {
                token.role = row.role;
                token.schoolId = row.schoolId;
              }
            }
            return token;
          },
          async session({ session, token }) {
            if (session.user) {
              session.user.id = token.sub ?? "";
              session.user.role = (token.role as UserRole) ?? "student";
              session.user.schoolId = (token.schoolId as string | null) ?? null;
            }
            return session;
          },
        },
      }
    : {
        ...baseConfig,
        adapter: DrizzleAdapter(db, {
          usersTable: users,
          accountsTable: accounts,
          sessionsTable: sessions,
          verificationTokensTable: verificationTokens,
        }),
        callbacks: {
          async signIn({ user }) {
            if (user.email && user.id) {
              await applyPendingRoles(user.email, user.id);
            }
            return true;
          },
          async session({ session, user }) {
            if (session.user) {
              const [row] = await db
                .select()
                .from(users)
                .where(eq(users.id, user.id))
                .limit(1);
              session.user.id = user.id;
              session.user.role = (row?.role ?? user.role) as UserRole;
              session.user.schoolId = row?.schoolId ?? user.schoolId ?? null;
            }
            return session;
          },
        },
      },
);
