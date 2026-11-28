import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
dotenv.config();

import { eq } from "drizzle-orm";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "../db/schema";

const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL is missing. Configure fluent/.env.local.");

const db = drizzle(neon(url), { schema });

const units = [
  {
    title: "Premiers contacts",
    description: "Saluer, se présenter et faire connaissance.",
    lessons: [
      ["Bonjour et au revoir", "Comment dit-on « Good morning » en français ?", ["Bonjour", "Bonsoir", "Bonne nuit"], 0],
      ["Se présenter", "Complétez : Je ___ Taha.", ["suis", "es", "est"], 0],
    ],
  },
  {
    title: "La vie quotidienne",
    description: "Parler de ses habitudes et de son emploi du temps.",
    lessons: [
      ["Les verbes essentiels", "Nous ___ français.", ["parlons", "parlez", "parlent"], 0],
      ["L'heure et les jours", "Quel jour vient après mardi ?", ["Mercredi", "Jeudi", "Lundi"], 0],
    ],
  },
  {
    title: "La famille et les personnes",
    description: "Décrire les personnes et présenter sa famille.",
    lessons: [
      ["La famille", "Le frère de ma mère est mon…", ["oncle", "cousin", "neveu"], 0],
      ["Décrire une personne", "Dans « Elle est grande », le mot « grande » est…", ["un adjectif", "un verbe", "un article"], 0],
    ],
  },
  {
    title: "Se déplacer",
    description: "Demander son chemin et parler des lieux.",
    lessons: [
      ["Les lieux de la ville", "Où achète-t-on des médicaments ?", ["À la pharmacie", "À la boulangerie", "À la gare"], 0],
      ["Demander son chemin", "Quelle formule est polie ?", ["Excusez-moi, où est la gare ?", "Donne gare !", "La gare toi ?"], 0],
    ],
  },
] as const;

async function main() {
  const [existing] = await db
    .select({ id: schema.courses.id })
    .from(schema.courses)
    .where(eq(schema.courses.title, "Français — A1"))
    .limit(1);

  if (existing) {
    console.log("Français — A1 already exists. Nothing was changed.");
    return;
  }

  const [course] = await db
    .insert(schema.courses)
    .values({ title: "Français — A1", imageSrc: "/france.svg" })
    .returning();

  for (const [unitIndex, unitData] of units.entries()) {
    const [unit] = await db
      .insert(schema.units)
      .values({
        courseId: course.id,
        title: unitData.title,
        description: unitData.description,
        order: unitIndex + 1,
      })
      .returning();

    for (const [lessonIndex, lessonData] of unitData.lessons.entries()) {
      const [lesson] = await db
        .insert(schema.lessons)
        .values({ unitId: unit.id, title: lessonData[0], order: lessonIndex + 1 })
        .returning();

      const [challenge] = await db
        .insert(schema.challenges)
        .values({
          lessonId: lesson.id,
          type: "SELECT",
          question: lessonData[1],
          order: 1,
        })
        .returning();

      await db.insert(schema.challengeOptions).values(
        lessonData[2].map((option, index) => ({
          challengeId: challenge.id,
          text: option,
          correct: index === lessonData[3],
        })),
      );
    }
  }

  console.log("French A1 starter course created: 1 course, 4 units, 8 lessons, 8 challenges, 24 options.");
  console.log("Existing records were not deleted or overwritten.");
}

main().catch((error) => {
  console.error("French A1 seed failed:", error);
  process.exitCode = 1;
});
