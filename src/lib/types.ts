export type UserRole =
  | "super_admin"
  | "school_admin"
  | "teacher"
  | "student"
  | "admin";

export type InviteRole = "teacher" | "student";

export type ClassMemberRole = "teacher" | "student";

export const LETTER_GRADES = [
  "A+",
  "A",
  "A-",
  "B+",
  "B",
  "B-",
  "C+",
  "C",
  "C-",
  "D",
  "F",
  "Incomplete",
] as const;

export type LetterGrade = (typeof LETTER_GRADES)[number];

export const ROLE_LABELS: Record<UserRole, string> = {
  super_admin: "Super Admin",
  school_admin: "School Admin",
  teacher: "Teacher",
  student: "Student",
  admin: "Super Admin",
};
