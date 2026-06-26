import { auth } from "@/auth";
import { db } from "@/db";
import { classMemberships, classes, schools } from "@/db/schema";
import { and, eq } from "drizzle-orm";
import type { UserRole } from "@/lib/types";

export async function requireAuth() {
  const session = await auth();
  if (!session?.user?.id) {
    return null;
  }
  return session;
}

export async function getClassBySchoolAndNumber(
  schoolId: string,
  classNumber: string,
) {
  const [row] = await db
    .select({
      class: classes,
      school: schools,
    })
    .from(classes)
    .innerJoin(schools, eq(classes.schoolId, schools.id))
    .where(
      and(eq(classes.schoolId, schoolId), eq(classes.classNumber, classNumber)),
    )
    .limit(1);

  return row ?? null;
}

export async function getClassByShareToken(shareToken: string) {
  const [row] = await db
    .select({
      class: classes,
      school: schools,
    })
    .from(classes)
    .innerJoin(schools, eq(classes.schoolId, schools.id))
    .where(eq(classes.shareToken, shareToken))
    .limit(1);

  return row ?? null;
}

export async function isClassMember(
  userId: string,
  classId: string,
  role?: UserRole,
) {
  const conditions = [
    eq(classMemberships.userId, userId),
    eq(classMemberships.classId, classId),
  ];

  const [membership] = await db
    .select()
    .from(classMemberships)
    .where(and(...conditions))
    .limit(1);

  if (!membership) return false;
  if (role && membership.role !== role) return false;
  return true;
}

export async function isTeacherForClass(userId: string, classId: string) {
  return isClassMember(userId, classId, "teacher");
}

export function formatDate(date: Date | null | undefined) {
  if (!date) return "—";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}
