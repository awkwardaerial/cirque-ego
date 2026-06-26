import {
  pgTable,
  text,
  timestamp,
  integer,
  boolean,
  primaryKey,
  pgEnum,
} from "drizzle-orm/pg-core";
import type { AdapterAccountType } from "next-auth/adapters";

export const userRoleEnum = pgEnum("user_role", [
  "super_admin",
  "school_admin",
  "teacher",
  "student",
  "admin",
]);

export const inviteRoleEnum = pgEnum("invite_role", ["teacher", "student"]);
export const videoTypeEnum = pgEnum("video_type", [
  "teacher_demo",
  "student_submission",
]);

export const schools = pgTable("schools", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  maxStudents: integer("max_students").notNull().default(200),
  createdAt: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
});

export const classes = pgTable("classes", {
  id: text("id").primaryKey(),
  schoolId: text("school_id")
    .notNull()
    .references(() => schools.id, { onDelete: "cascade" }),
  classNumber: text("class_number").notNull(),
  name: text("name").notNull(),
  slug: text("slug").notNull(),
  description: text("description"),
  shareToken: text("share_token").notNull().unique(),
  createdAt: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
});

export const curriculumGrades = pgTable("curriculum_grades", {
  id: text("id").primaryKey(),
  classId: text("class_id")
    .notNull()
    .references(() => classes.id, { onDelete: "cascade" }),
  gradeNumber: integer("grade_number").notNull(),
  name: text("name").notNull(),
  description: text("description"),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const moves = pgTable("moves", {
  id: text("id").primaryKey(),
  gradeId: text("grade_id")
    .notNull()
    .references(() => curriculumGrades.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  slug: text("slug").notNull(),
  description: text("description"),
  details: text("details"),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const users = pgTable("users", {
  id: text("id").primaryKey(),
  name: text("name"),
  email: text("email").notNull().unique(),
  emailVerified: timestamp("email_verified", { mode: "date" }),
  image: text("image"),
  role: userRoleEnum("role").notNull().default("student"),
  schoolId: text("school_id").references(() => schools.id),
  createdAt: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
});

export const accounts = pgTable(
  "accounts",
  {
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    type: text("type").$type<AdapterAccountType>().notNull(),
    provider: text("provider").notNull(),
    providerAccountId: text("provider_account_id").notNull(),
    refresh_token: text("refresh_token"),
    access_token: text("access_token"),
    expires_at: integer("expires_at"),
    token_type: text("token_type"),
    scope: text("scope"),
    id_token: text("id_token"),
    session_state: text("session_state"),
  },
  (account) => [
    primaryKey({ columns: [account.provider, account.providerAccountId] }),
  ],
);

export const sessions = pgTable("sessions", {
  sessionToken: text("session_token").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  expires: timestamp("expires", { mode: "date" }).notNull(),
});

export const verificationTokens = pgTable(
  "verification_tokens",
  {
    identifier: text("identifier").notNull(),
    token: text("token").notNull(),
    expires: timestamp("expires", { mode: "date" }).notNull(),
  },
  (vt) => [primaryKey({ columns: [vt.identifier, vt.token] })],
);

export const classMemberships = pgTable(
  "class_memberships",
  {
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    classId: text("class_id")
      .notNull()
      .references(() => classes.id, { onDelete: "cascade" }),
    role: userRoleEnum("role").notNull(),
    joinedAt: timestamp("joined_at", { mode: "date" }).defaultNow().notNull(),
  },
  (m) => [primaryKey({ columns: [m.userId, m.classId] })],
);

export const moveVideos = pgTable("move_videos", {
  id: text("id").primaryKey(),
  moveId: text("move_id")
    .notNull()
    .references(() => moves.id, { onDelete: "cascade" }),
  uploadedByUserId: text("uploaded_by_user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  videoType: videoTypeEnum("video_type").notNull(),
  videoUrl: text("video_url").notNull(),
  title: text("title"),
  notes: text("notes"),
  submittedAt: timestamp("submitted_at", { mode: "date" }).defaultNow().notNull(),
  letterGrade: text("letter_grade"),
  score: integer("score"),
  teacherFeedback: text("teacher_feedback"),
  gradedByUserId: text("graded_by_user_id").references(() => users.id),
  gradedAt: timestamp("graded_at", { mode: "date" }),
  isTeacherExample: boolean("is_teacher_example").notNull().default(false),
  promotedByUserId: text("promoted_by_user_id").references(() => users.id),
  promotedAt: timestamp("promoted_at", { mode: "date" }),
});

export type School = typeof schools.$inferSelect;
export type Class = typeof classes.$inferSelect;
export type CurriculumGrade = typeof curriculumGrades.$inferSelect;
export type Move = typeof moves.$inferSelect;
export type MoveVideo = typeof moveVideos.$inferSelect;
export type User = typeof users.$inferSelect;

export const schoolAdminInvites = pgTable(
  "school_admin_invites",
  {
    email: text("email").notNull(),
    schoolId: text("school_id")
      .notNull()
      .references(() => schools.id, { onDelete: "cascade" }),
    createdByUserId: text("created_by_user_id").references(() => users.id),
    createdAt: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
  },
  (t) => [primaryKey({ columns: [t.email, t.schoolId] })],
);

export const inviteCodes = pgTable("invite_codes", {
  id: text("id").primaryKey(),
  schoolId: text("school_id")
    .notNull()
    .references(() => schools.id, { onDelete: "cascade" }),
  classId: text("class_id")
    .notNull()
    .references(() => classes.id, { onDelete: "cascade" }),
  code: text("code").notNull().unique(),
  role: inviteRoleEnum("role").notNull(),
  createdByUserId: text("created_by_user_id").references(() => users.id),
  label: text("label"),
  recipientEmail: text("recipient_email"),
  maxUses: integer("max_uses"),
  useCount: integer("use_count").notNull().default(0),
  expiresAt: timestamp("expires_at", { mode: "date" }),
  createdAt: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
});

export type SchoolAdminInvite = typeof schoolAdminInvites.$inferSelect;
export type InviteCode = typeof inviteCodes.$inferSelect;
