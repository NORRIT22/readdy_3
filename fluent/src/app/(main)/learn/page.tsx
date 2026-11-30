import FeedWrapper from "@/components/feedwrapper";
import { StickyWrapper } from "@/components/stickywrapper";
import { Header } from "./header";
import { UserProgress } from "@/components/userprogress";
import {
  getCourseProgress,
  getLessonPercentage,
  getUnits,
  getUserProgress,
  getUserSubscription,
} from "../../../../db/queries";
import { redirect } from "next/navigation";
import { Unit } from "./unit";
import { Promo } from "./promo";
import { Quests } from "@/components/quests";
import { Trophy } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const LearnPage = async () => {
  const userProgressData = getUserProgress();
  const courseProgressData = getCourseProgress();
  const lessonPercentageData = getLessonPercentage();
  const userSubscriptionData = getUserSubscription();
  const unitsData = getUnits();
  const [
    userProgress,
    units,
    courseProgress,
    lessonPercentage,
    userSubscription,
  ] = await Promise.all([
    userProgressData,
    unitsData,
    courseProgressData,
    lessonPercentageData,
    userSubscriptionData,
  ]);

  if (!userProgress || !userProgress.activeCourse) {
    redirect("/courses");
  }

  if (!courseProgress) {
    redirect("/courses");
  }

  const isCourseCompleted =
    units.length > 0 &&
    units.every(
      (unit) =>
        unit.lessons.length > 0 &&
        unit.lessons.every((lesson) => lesson.completed)
    );
  const firstLessonId = units[0]?.lessons[0]?.id;

  return (
    <div className="flex gap-12 px-6">
      <FeedWrapper>
        <Header title={userProgress.activeCourse.title} />
        {isCourseCompleted && (
          <div className="mb-8 flex flex-col gap-4 rounded-2xl border-2 border-amber-300 bg-amber-50 p-5 sm:flex-row sm:items-center">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber-100">
              <Trophy className="h-7 w-7 text-amber-600" />
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="font-bold text-lg text-neutral-800">
                {userProgress.activeCourse.title.includes("A1")
                  ? "Bravo ! Niveau A1 terminé."
                  : "Félicitations ! Course completed."}
              </h2>
              <p className="text-sm text-neutral-600">
                {userProgress.activeCourse.title.includes("A1")
                  ? "Vous avez terminé les 51 étapes et la révision finale du niveau A1. Vous pouvez refaire les leçons pour consolider vos acquis."
                  : "You have completed every lesson in this course. Revisit a lesson at any time to practise and restore hearts."}
              </p>
            </div>
            {firstLessonId && (
              <Button asChild variant="primaryOutline" className="shrink-0">
                <Link href={`/lesson/${firstLessonId}`}>{userProgress.activeCourse.title.includes("A1") ? "Revoir le niveau A1" : "Practise again"}</Link>
              </Button>
            )}
          </div>
        )}
        {units.map((unit) => (
          <div key={unit.id} className="mb-10">
            <Unit
              id={unit.id}
              order={unit.order}
              description={unit.description}
              title={unit.title}
              lessons={unit.lessons}
              activeLesson={courseProgress.activeLesson}
              activeLessonPercentage={lessonPercentage}
            />
          </div>
        ))}
      </FeedWrapper>
      <StickyWrapper>
        <UserProgress
          activeCourse={userProgress.activeCourse}
          hearts={userProgress.hearts}
          points={userProgress.points}
          hasActiveSubscription={!!userSubscription?.isActive}
        />
        {!userSubscription?.isActive && <Promo />}
        <Quests points={userProgress.points} />
      </StickyWrapper>
    </div>
  );
};

export default LearnPage;
