"use server"

import { auth, currentUser } from "@clerk/nextjs/server";
import { getCourseById, getUserProgress, getUserSubscription } from "../db/queries";
import db from "../db/drizzle";
import { challengeProgress, challenges, userProgress } from "../db/schema";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { and, eq, gte, gt, lt, sql } from "drizzle-orm";

const pointsToRefill: number = 20;

export const upsertuserProgress = async(courseId: number) => {
    const {userId} = await auth();
    const user = await currentUser();

    if(!userId || !user ){
        throw new Error("Unauthorized");
    }

    const course = await getCourseById(courseId);

    if(!course){
        throw new Error("Course not found");
    }
    
    if(!course.units.length || !course.units[0].lessons.length){
        throw new Error("Course is empty");
    }

    const existingUserProgress = await getUserProgress();

    if(existingUserProgress){
        await db.update(userProgress).set({
            activeCourseId: courseId,
            userName: user.firstName || "User",
            userImgSrc: user.imageUrl || "/logo.svg"
        }).where(eq(userProgress.userId, userId));
    revalidatePath("/courses");
    revalidatePath("/learn");
    redirect("/learn");
    }

    await db.insert(userProgress).values({
        userId,
        activeCourseId: courseId,
        userName: user.firstName || "User",
        userImgSrc: user.imageUrl || "/logo.svg"
    });

    revalidatePath("/courses");
    revalidatePath("/learn");
    redirect("/learn");
}

export const reduceHearts = async (challengeId: number) => {
    const {userId} = await auth();

    if(!userId){
        throw new Error("Unauthorized");
    }

    const currentUserProgress = await getUserProgress();
    const userSubscription = await getUserSubscription();

    if(!currentUserProgress) {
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

    if(!challenge) {
        throw new Error("Challenge not found");
    }

    if(challenge.lesson.unit.courseId !== currentUserProgress.activeCourseId) {
        throw new Error("Challenge does not belong to the active course");
    }

    const lessonId = challenge.lessonId;

    const exisitingChallengeProgress = await db.query.challengeProgress.findFirst({
        where: and(
            eq(challengeProgress.userId, userId),
            eq(challengeProgress.challengeId, challengeId),
        )
    });

    const isPractice = !!exisitingChallengeProgress;

    if(isPractice){
        return {error: "Practice"};
    }

    if(userSubscription?.isActive){
        return { error: "subscription"};
    }

    if(currentUserProgress.hearts === 0) {
        return { error: "hearts"}
    }

    const [updatedProgress] = await db.update(userProgress).set({
        hearts: sql`${userProgress.hearts} - 1`,
    }).where(and(
        eq(userProgress.userId, userId),
        gt(userProgress.hearts, 0),
    )).returning({ hearts: userProgress.hearts });

    if (!updatedProgress) {
        return { error: "hearts" };
    } 

    revalidatePath("/shop");
    revalidatePath("/learn");
    revalidatePath("/quest");
    revalidatePath("/leaderboard");
    revalidatePath(`/lesson/${lessonId}`);
    return { hearts: updatedProgress.hearts };
}

export const refillHearts = async () => {
    const currentUserProgress = await getUserProgress();

    if(!currentUserProgress) {
        throw new Error("User progress not found");
    }

    if(currentUserProgress.hearts === 5){
        throw new Error("Hearts are already full");
    }

    if(currentUserProgress.points < pointsToRefill){
        throw new Error("Not enough points");
    }

    const [updatedProgress] = await db.update(userProgress).set({
        hearts: sql`${userProgress.hearts} + 1`,
        points: sql`${userProgress.points} - ${pointsToRefill}`,
    }).where(and(
        eq(userProgress.userId, currentUserProgress.userId),
        lt(userProgress.hearts, 5),
        gte(userProgress.points, pointsToRefill),
    )).returning({ hearts: userProgress.hearts, points: userProgress.points });

    if (!updatedProgress) {
        throw new Error("Not enough points or hearts are already full");
    }

    revalidatePath("/shop");
    revalidatePath("/learn")
    revalidatePath("/quest")
    revalidatePath("/leaderboard")
    revalidatePath("/lesson")
}