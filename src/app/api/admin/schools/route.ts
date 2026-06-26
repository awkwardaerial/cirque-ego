import { NextResponse } from "next/server";
import { asc } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { classes, schools, schoolAdminInvites } from "@/db/schema";
import { canAccessSuperAdmin } from "@/lib/permissions";
import { slugify } from "@/lib/utils";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id || !canAccessSuperAdmin(session.user.role)) {
    return NextResponse.json({ error: "Super admin only" }, { status: 403 });
  }

  const allSchools = await db.select().from(schools).orderBy(asc(schools.name));
  const allClasses = await db.select().from(classes);
  const admins = await db.select().from(schoolAdminInvites);

  const schoolsWithClasses = allSchools.map((school) => ({
    school,
    classes: allClasses.filter((c) => c.schoolId === school.id),
  }));

  return NextResponse.json({ schools: schoolsWithClasses, pendingAdmins: admins });
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id || !canAccessSuperAdmin(session.user.role)) {
    return NextResponse.json({ error: "Super admin only" }, { status: 403 });
  }

  const body = (await request.json()) as {
    id: string;
    name: string;
    slug?: string;
    className?: string;
    classNumber?: string;
    adminEmail?: string;
  };

  const schoolId = body.id?.trim().toUpperCase();
  const name = body.name?.trim();
  if (!schoolId || !name) {
    return NextResponse.json({ error: "School ID and name required" }, { status: 400 });
  }

  const slug = body.slug?.trim() || slugify(name);
  const classNumber = body.classNumber?.trim() || "001";
  const className = body.className?.trim() || `${name} Class ${classNumber}`;
  const classId = `${schoolId}-${classNumber}`;
  const shareToken = slugify(`${schoolId}-${classNumber}`);

  await db
    .insert(schools)
    .values({ id: schoolId, name, slug, maxStudents: 200 })
    .onConflictDoNothing();

  await db
    .insert(classes)
    .values({
      id: classId,
      schoolId,
      classNumber,
      name: className,
      slug: slugify(className),
      description: `Curriculum for ${name}`,
      shareToken,
    })
    .onConflictDoNothing();

  if (body.adminEmail?.trim()) {
    await db
      .insert(schoolAdminInvites)
      .values({
        email: body.adminEmail.trim().toLowerCase(),
        schoolId,
        createdByUserId: session.user.id,
      })
      .onConflictDoNothing();
  }

  return NextResponse.json({
    school: { id: schoolId, name, slug },
    class: { id: classId, classNumber, shareToken },
  });
}
