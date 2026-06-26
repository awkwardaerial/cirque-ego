import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { classMemberships, classes } from "@/db/schema";
import type { UserRole } from "@/lib/types";

export function isSuperAdmin(role: UserRole) {
  return role === "super_admin" || role === "admin";
}

export function isSchoolAdminForSchool(
  role: UserRole,
  userSchoolId: string | null | undefined,
  schoolId: string,
) {
  return isSuperAdmin(role) || (role === "school_admin" && userSchoolId === schoolId);
}

export async function isTeacherMember(userId: string, classId: string) {
  const [membership] = await db
    .select()
    .from(classMemberships)
    .where(
      and(
        eq(classMemberships.userId, userId),
        eq(classMemberships.classId, classId),
        eq(classMemberships.role, "teacher"),
      ),
    )
    .limit(1);
  return Boolean(membership);
}

export async function canManageCurriculum(
  userId: string,
  role: UserRole,
  userSchoolId: string | null | undefined,
  classId: string,
) {
  if (isSuperAdmin(role)) return true;

  const [classRow] = await db
    .select()
    .from(classes)
    .where(eq(classes.id, classId))
    .limit(1);

  if (!classRow) return false;

  if (isSchoolAdminForSchool(role, userSchoolId, classRow.schoolId)) return true;

  return isTeacherMember(userId, classId);
}

export async function canManageSchool(
  role: UserRole,
  userSchoolId: string | null | undefined,
  schoolId: string,
) {
  return isSchoolAdminForSchool(role, userSchoolId, schoolId);
}

export function canAccessSuperAdmin(role: UserRole) {
  return isSuperAdmin(role);
}
