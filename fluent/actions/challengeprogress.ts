"use server";

import { auth } from "@clerk/nextjs/server";
import { getUserProgress, getUserSubscription } from "../db/queries";
import db from "../db/drizzle";
import { and, eq, sql, lt } from "drizzle-orm";
import { challengeProgress, challenges, userProgress } from "../db/schema";
import { revalidatePath } from "next/cache";

export const upsertChallengeProgress = async (challengeId: number) => {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("Unauthorized");
  }

  const currentUserProgress = await getUserProgress();
  const userSubscription = await getUserSubscription();

  if (!currentUserProgress) {
    throw new Error("User progress not found");
  }

  const challenge = await db.query.challenges.findFirst({
    where: eq(challenges.id, challengeId),
    with: {
      lesson: {
        with: {
          unit: true,
        },
      },
    },
  });

  if (!challenge) {
    throw new Error("Challenge not found");
  }

  if (challenge.lesson.unit.courseId !== currentUserProgress.activeCourseId) {
    throw new Error("Challenge does not belong to the active course");
  }

  const lessonId = challenge.lessonId;
  const exisitingChallengeProgress = await db.query.challengeProgress.findFirst(
    {
      where: and(
        eq(challengeProgress.userId, userId),
        eq(challengeProgress.challengeId, challengeId)
      ),
    }
  );

  const isPractice = !!exisitingChallengeProgress;

  if (
    currentUserProgress.hearts === 0 &&
    !isPractice &&
    !userSubscription?.isActive
  ) {
    return { error: "hearts" };
  }

  if (isPractice) {
    // Practice lessons restore hearts, but do not award repeatable XP.
    await db
      .update(challengeProgress)
      .set({
        completed: true,
      })
      .where(eq(challengeProgress.id, exisitingChallengeProgress.id));

    if (currentUserProgress.hearts < 5) {
      await db
        .update(userProgress)
        .set({ hearts: sql`${userProgress.hearts} + 1` })
        .where(and(eq(userProgress.userId, userId), lt(userProgress.hearts, 5)));
    }

    revalidatePath("/shop");
    revalidatePath("/learn");
    revalidatePath("/lesson");
    revalidatePath("/quest");
    revalidatePath("/leaderboard");
    revalidatePath(`/lesson/${lessonId}`);
    return { practice: true };
  }

  const insertedProgress = await db.insert(challengeProgress).values({
    challengeId,
    userId,
    completed: true,
  }).onConflictDoNothing().returning({ id: challengeProgress.id });

  // Award XP only to the request that creates the unique progress row.
  if (insertedProgress.length === 0) {
    return { practice: true, duplicate: true };
  }

  await db
    .update(userProgress)
    .set({ points: sql`${userProgress.points} + 10` })
    .where(eq(userProgress.userId, userId));
  revalidatePath("/learn");
  revalidatePath("/lesson");
  revalidatePath("/quest");
  revalidatePath("/leaderboard");
  revalidatePath(`/lesson/${lessonId}`);
};
