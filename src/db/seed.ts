import { and, eq, inArray, not } from "drizzle-orm";
import { db } from "./index";
import {
  schools,
  classes,
  curriculumGrades,
  moves,
} from "./schema";
import { strapsAHolicsCurriculum } from "@/data/straps-a-holics";
import { slugify } from "@/lib/utils";
import type { PostgresJsDatabase } from "drizzle-orm/postgres-js";
import type { PgliteDatabase } from "drizzle-orm/pglite";
import * as schema from "./schema";

const SCHOOL_ID = "STRAPS-001";
const CLASS_ID = "SAH-001";
const CLASS_NUMBER = "001";
const SHARE_TOKEN = "straps-aholics-demo";

const CLASS_DESCRIPTION =
  "Circus Foundations aerial straps curriculum — conditioning through levers. Student video submissions graded per move using the official rubric.";

type AppDb =
  | PostgresJsDatabase<typeof schema>
  | PgliteDatabase<typeof schema>;

export async function seed(database: AppDb = db as AppDb) {
  console.log("Seeding Cirque-Ego...");

  await database
    .insert(schools)
    .values({
      id: SCHOOL_ID,
      name: "Straps Academy",
      slug: "straps-academy",
      maxStudents: 200,
    })
    .onConflictDoNothing();

  await database
    .insert(classes)
    .values({
      id: CLASS_ID,
      schoolId: SCHOOL_ID,
      classNumber: CLASS_NUMBER,
      name: "Straps-A-Holics",
      slug: "straps-a-holics",
      description: CLASS_DESCRIPTION,
      shareToken: SHARE_TOKEN,
    })
    .onConflictDoUpdate({
      target: classes.id,
      set: {
        name: "Straps-A-Holics",
        description: CLASS_DESCRIPTION,
      },
    });

  const expectedMoveIds: string[] = [];
  const expectedGradeIds = strapsAHolicsCurriculum.map(
    (g) => `${CLASS_ID}-g${g.gradeNumber}`,
  );

  for (const grade of strapsAHolicsCurriculum) {
    const gradeId = `${CLASS_ID}-g${grade.gradeNumber}`;

    await database
      .insert(curriculumGrades)
      .values({
        id: gradeId,
        classId: CLASS_ID,
        gradeNumber: grade.gradeNumber,
        name: grade.name,
        description: grade.description,
        sortOrder: grade.gradeNumber,
      })
      .onConflictDoUpdate({
        target: curriculumGrades.id,
        set: {
          name: grade.name,
          description: grade.description,
          sortOrder: grade.gradeNumber,
        },
      });

    for (const [index, move] of grade.moves.entries()) {
      const moveId = `${gradeId}-${slugify(move.name)}`;
      expectedMoveIds.push(moveId);

      await database
        .insert(moves)
        .values({
          id: moveId,
          gradeId,
          name: move.name,
          slug: slugify(move.name),
          description: move.description,
          details: move.details ?? null,
          sortOrder: index,
        })
        .onConflictDoUpdate({
          target: moves.id,
          set: {
            name: move.name,
            slug: slugify(move.name),
            description: move.description,
            details: move.details ?? null,
            sortOrder: index,
          },
        });
    }
  }

  await database
    .delete(moves)
    .where(
      and(
        inArray(moves.gradeId, expectedGradeIds),
        not(inArray(moves.id, expectedMoveIds)),
      ),
    );

  console.log("Seed complete.");
  console.log(`School ID: ${SCHOOL_ID}`);
  console.log(`Class #: ${CLASS_NUMBER}`);
  console.log(`Class page: /s/${SCHOOL_ID}/c/${CLASS_NUMBER}`);
  console.log(`Moves loaded: ${expectedMoveIds.length} (Circus Foundations PDF)`);
}
