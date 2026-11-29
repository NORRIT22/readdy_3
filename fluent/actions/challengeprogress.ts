"use server";

import { auth } from "@clerk/nextjs/server";
import { getUserProgress, getUserSubscription } from "../db/queries";
import db from "../db/drizzle";
import { and, eq } from "drizzle-orm";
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
        .set({
          hearts: Math.min(currentUserProgress.hearts + 1, 5),
        })
        .where(eq(userProgress.userId, userId));
    }

    revalidatePath("/shop");
    revalidatePath("/learn");
    revalidatePath("/lesson");
    revalidatePath("/quest");
    revalidatePath("/leaderboard");
    revalidatePath(`/lesson/${lessonId}`);
    return { practice: true };
  }

  await db.insert(challengeProgress).values({
    challengeId,
    userId,
    completed: true,
  });

  await db
    .update(userProgress)
    .set({
      points: currentUserProgress.points + 10,
    })
    .where(eq(userProgress.userId, userId));
  revalidatePath("/learn");
  revalidatePath("/lesson");
  revalidatePath("/quest");
  revalidatePath("/leaderboard");
  revalidatePath(`/lesson/${lessonId}`);
};
