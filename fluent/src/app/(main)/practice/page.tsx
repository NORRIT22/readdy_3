import { redirect } from "next/navigation";
import { getPracticeChallenges, getUserProgress, getUserSubscription } from "../../../../db/queries";
import { StickyWrapper } from "@/components/stickywrapper";
import FeedWrapper from "@/components/feedwrapper";
import { UserProgress } from "@/components/userprogress";
import { Quests } from "@/components/quests";
import { Promo } from "../learn/promo";
import { PracticeHub } from "./practice-hub";

const PracticePage = async () => {
  const [userProgress, userSubscription, practiceChallenges] = await Promise.all([
    getUserProgress(),
    getUserSubscription(),
    getPracticeChallenges(),
  ]);

  if (!userProgress?.activeCourse) redirect("/courses");

  return (
    <div className="flex flex-row-reverse gap-10 px-5 lg:px-7">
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
      <FeedWrapper>
        <PracticeHub
          userId={userProgress.userId}
          courseTitle={userProgress.activeCourse.title}
          items={practiceChallenges}
        />
      </FeedWrapper>
    </div>
  );
};

export default PracticePage;
