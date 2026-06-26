import { NextResponse } from "next/server";
import { asc, eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { classes, schools, schoolAdminInvites } from "@/db/schema";
import { canManageSchool } from "@/lib/permissions";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ schoolId: string }> },
) {
  const session = await auth();
  const { schoolId } = await params;

  if (
    !session?.user?.id ||
    !canManageSchool(session.user.role, session.user.schoolId, schoolId)
  ) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const [school] = await db
    .select()
    .from(schools)
    .where(eq(schools.id, schoolId))
    .limit(1);

  if (!school) {
    return NextResponse.json({ error: "School not found" }, { status: 404 });
  }

  const classList = await db
    .select()
    .from(classes)
    .where(eq(classes.schoolId, schoolId))
    .orderBy(asc(classes.classNumber));

  const pendingAdmins = await db
    .select()
    .from(schoolAdminInvites)
    .where(eq(schoolAdminInvites.schoolId, schoolId));

  return NextResponse.json({ school, classes: classList, pendingAdmins });
}
