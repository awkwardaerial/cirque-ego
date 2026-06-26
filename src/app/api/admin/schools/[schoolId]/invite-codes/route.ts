import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { desc, eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { classes, inviteCodes } from "@/db/schema";
import { canManageSchool } from "@/lib/permissions";
import { generateInviteCode } from "@/lib/utils";
import type { InviteRole } from "@/lib/types";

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

  const codes = await db
    .select({
      invite: inviteCodes,
      className: classes.name,
      classNumber: classes.classNumber,
    })
    .from(inviteCodes)
    .innerJoin(classes, eq(inviteCodes.classId, classes.id))
    .where(eq(inviteCodes.schoolId, schoolId))
    .orderBy(desc(inviteCodes.createdAt));

  return NextResponse.json({ codes });
}

export async function POST(
  request: Request,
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

  const body = (await request.json()) as {
    classId?: string;
    role?: InviteRole;
    label?: string;
    recipientEmail?: string;
    maxUses?: number;
  };

  if (!body.classId || !body.role) {
    return NextResponse.json({ error: "Class and role required" }, { status: 400 });
  }

  const [classRow] = await db
    .select()
    .from(classes)
    .where(eq(classes.id, body.classId))
    .limit(1);

  if (!classRow || classRow.schoolId !== schoolId) {
    return NextResponse.json({ error: "Class not found" }, { status: 404 });
  }

  const code = generateInviteCode(body.role === "teacher" ? "T" : "S");

  const [invite] = await db
    .insert(inviteCodes)
    .values({
      id: randomUUID(),
      schoolId,
      classId: body.classId,
      code,
      role: body.role,
      createdByUserId: session.user.id,
      label: body.label?.trim() || null,
      recipientEmail: body.recipientEmail?.trim().toLowerCase() || null,
      maxUses: body.maxUses ?? null,
    })
    .returning();

  const baseUrl = process.env.NEXTAUTH_URL ?? "";
  return NextResponse.json({
    invite,
    joinUrl: `${baseUrl}/join/code/${code}`,
  });
}
