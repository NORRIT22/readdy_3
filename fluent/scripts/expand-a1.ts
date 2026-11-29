import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
dotenv.config();

import { and, eq } from "drizzle-orm";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "../db/schema";

const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL is missing. Configure fluent/.env.local.");

const db = drizzle(neon(url), { schema });

type Exercise = {
  question: string;
  options: readonly [string, string, string];
  correctIndex: 0 | 1 | 2;
};

const lessons: Record<string, readonly Exercise[]> = {
  "Bonjour et au revoir": [
    {
      question: "Quelle salutation utilise-t-on généralement le matin ?",
      options: ["Bonjour", "Bonsoir", "Bonne nuit"],
      correctIndex: 0,
    },
    {
      question: "Quelle formule peut-on utiliser le soir en arrivant ?",
      options: ["Bonsoir", "Bonne nuit", "Bonne journée"],
      correctIndex: 0,
    },
    {
      question: "Comment dit-on « Goodbye » en français ?",
      options: ["Salut", "Au revoir", "Merci"],
      correctIndex: 1,
    },
    {
      question: "Quelle formule est la plus familière pour saluer un ami ?",
      options: ["Bonjour", "Salut", "Bonsoir"],
      correctIndex: 1,
    },
  ],
  "Se présenter": [
    {
      question: "Complétez : Je m'___ Taha.",
      options: ["appelle", "appelles", "appellent"],
      correctIndex: 0,
    },
    {
      question: "Quelle question est une manière polie de demander le nom ?",
      options: ["Comment t'appelles-tu ?", "Comment vous appelez-vous ?", "Tu es qui ?"],
      correctIndex: 1,
    },
    {
      question: "Complétez : Tu ___ étudiant.",
      options: ["es", "est", "suis"],
      correctIndex: 0,
    },
    {
      question: "Complétez : J'___ vingt et un ans.",
      options: ["ai", "as", "a"],
      correctIndex: 0,
    },
  ],
  "Les verbes essentiels": [
    {
      question: "Complétez : Vous ___ français.",
      options: ["parlez", "parlons", "parlent"],
      correctIndex: 0,
    },
    {
      question: "Complétez : Elles ___ étudiantes.",
      options: ["sont", "est", "êtes"],
      correctIndex: 0,
    },
    {
      question: "Complétez : Il ___ à l'école.",
      options: ["va", "vont", "allons"],
      correctIndex: 0,
    },
    {
      question: "Complétez : Nous ___ un livre.",
      options: ["avons", "avez", "ont"],
      correctIndex: 0,
    },
  ],
  "L'heure et les jours": [
    {
      question: "Quel jour vient avant lundi ?",
      options: ["Dimanche", "Mercredi", "Mardi"],
      correctIndex: 0,
    },
    {
      question: "Comment dit-on « 15 h 00 » à l'oral ?",
      options: ["Trois heures du matin", "Trois heures de l'après-midi", "Cinq heures de l'après-midi"],
      correctIndex: 1,
    },
    {
      question: "Quelle expression sert à demander l'heure ?",
      options: ["Quelle heure est-il ?", "Quel âge as-tu ?", "Où habites-tu ?"],
      correctIndex: 0,
    },
    {
      question: "Quel mois vient après avril ?",
      options: ["Mai", "Mars", "Juin"],
      correctIndex: 0,
    },
  ],
  "La famille": [
    {
      question: "Le frère de mon père est…",
      options: ["mon oncle", "ma tante", "mon cousin"],
      correctIndex: 0,
    },
    {
      question: "La sœur de ma mère est…",
      options: ["ma tante", "ma cousine", "ma grand-mère"],
      correctIndex: 0,
    },
    {
      question: "L'expression « mes parents » désigne…",
      options: ["ma mère et mon père", "mes frères", "mes enfants"],
      correctIndex: 0,
    },
    {
      question: "La fille de mon oncle est…",
      options: ["ma cousine", "ma nièce", "ma sœur"],
      correctIndex: 0,
    },
  ],
  "Décrire une personne": [
    {
      question: "Quel est le féminin de « grand » ?",
      options: ["grande", "grand", "grandes"],
      correctIndex: 0,
    },
    {
      question: "Complétez : Il a les cheveux ___.",
      options: ["noirs", "noires", "noir"],
      correctIndex: 0,
    },
    {
      question: "Complétez : Elle est ___.",
      options: ["petite", "petit", "petites"],
      correctIndex: 0,
    },
    {
      question: "Quel est le masculin de « belle » ?",
      options: ["beau", "bel", "belle"],
      correctIndex: 0,
    },
  ],
  "Les lieux de la ville": [
    {
      question: "Où achète-t-on du pain ?",
      options: ["À la boulangerie", "À la pharmacie", "À la gare"],
      correctIndex: 0,
    },
    {
      question: "Où prend-on généralement le train ?",
      options: ["À la gare", "À la poste", "Au cinéma"],
      correctIndex: 0,
    },
    {
      question: "Où peut-on acheter un livre ?",
      options: ["À la librairie", "À la boulangerie", "À la mairie"],
      correctIndex: 0,
    },
    {
      question: "Où va-t-on pour consulter un médecin à l'hôpital ?",
      options: ["À l'hôpital", "Au musée", "Au marché"],
      correctIndex: 0,
    },
  ],
  "Demander son chemin": [
    {
      question: "Que signifie « tout droit » dans une indication de direction ?",
      options: ["Continuer sans tourner", "Tourner à gauche", "Tourner à droite"],
      correctIndex: 0,
    },
    {
      question: "Pour aller à gauche, il faut…",
      options: ["Tourner à gauche", "Tourner à droite", "Continuer tout droit"],
      correctIndex: 0,
    },
    {
      question: "Que veut dire « près de » ?",
      options: ["À une petite distance de", "Très loin de", "À l'intérieur de"],
      correctIndex: 0,
    },
    {
      question: "Quelle instruction indique de tourner à droite ?",
      options: ["Tournez à droite", "Tournez à gauche", "Continuez tout droit"],
      correctIndex: 0,
    },
  ],
};

async function main() {
  const existingLessons = await db.select().from(schema.lessons);
  const lessonByTitle = new Map(existingLessons.map((lesson) => [lesson.title, lesson]));

  let insertedChallenges = 0;
  let insertedOptions = 0;

  for (const [lessonTitle, exercises] of Object.entries(lessons)) {
    const lesson = lessonByTitle.get(lessonTitle);
    if (!lesson) {
      throw new Error(`Lesson not found: ${lessonTitle}. Run db:seed first.`);
    }

    for (const [index, exercise] of exercises.entries()) {
      const [existing] = await db
        .select({ id: schema.challenges.id })
        .from(schema.challenges)
        .where(
          and(
            eq(schema.challenges.lessonId, lesson.id),
            eq(schema.challenges.question, exercise.question),
          ),
        )
        .limit(1);

      // Use the question as a stable idempotency key so the script is safe to rerun.
      let challengeId = existing?.id;

      if (!challengeId) {
        const [challenge] = await db
          .insert(schema.challenges)
          .values({
            lessonId: lesson.id,
            type: "SELECT",
            question: exercise.question,
            order: index + 2,
          })
          .returning({ id: schema.challenges.id });

        challengeId = challenge.id;
        insertedChallenges += 1;
      }

      // Complete missing options and correct flags if a previous run stopped midway.
      const existingOptions = await db
        .select()
        .from(schema.challengeOptions)
        .where(eq(schema.challengeOptions.challengeId, challengeId));

      for (const [optionIndex, text] of exercise.options.entries()) {
        const shouldBeCorrect = optionIndex === exercise.correctIndex;
        const existingOption = existingOptions.find((option) => option.text === text);

        if (!existingOption) {
          await db.insert(schema.challengeOptions).values({
            challengeId,
            text,
            correct: shouldBeCorrect,
          });
          insertedOptions += 1;
        } else if (existingOption.correct !== shouldBeCorrect) {
          await db
            .update(schema.challengeOptions)
            .set({ correct: shouldBeCorrect })
            .where(eq(schema.challengeOptions.id, existingOption.id));
        }
      }
    }
  }

  console.log(
    `French A1 expansion complete: ${insertedChallenges} challenges and ${insertedOptions} options added.`,
  );
}

main().catch((error) => {
  console.error("French A1 expansion failed:", error);
  process.exitCode = 1;
});
