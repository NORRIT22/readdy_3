import { StickyWrapper } from "@/components/stickywrapper";
import { UserProgress } from "@/components/userprogress";
import { getUserProgress, getUserSubscription } from "../../../../db/queries";
import { redirect } from "next/navigation";
import FeedWrapper from "@/components/feedwrapper";
import Image from "next/image";
import { Progress } from "@/components/ui/progress";
import { Promo } from "../learn/promo";
import { quests } from "../../../../constants/constant";
import { CheckCircle2 } from "lucide-react";

const QuestPage = async () => {
  const userProgressData = getUserProgress();
  const userSubscriptionData = getUserSubscription();
  const [userProgress, userSubscription] = await Promise.all([
    userProgressData,
    userSubscriptionData,
  ]);

  if (!userProgress || !userProgress.activeCourse) {
    redirect("/courses");
  }

  return (
    <div className="flex flex-row-reverse gap-12 px-10">
      <StickyWrapper>
        <UserProgress
          activeCourse={userProgress.activeCourse}
          hearts={userProgress.hearts}
          points={userProgress.points}
          hasActiveSubscription={!!userSubscription?.isActive}
        />
        {!userSubscription?.isActive && <Promo />}
      </StickyWrapper>
      <FeedWrapper>
        <div className="w-full flex flex-col items-center">
          <Image src="/quest.svg" alt="Quest" width={90} height={90} className="theme-icon" />
          <h1 className="text-center font-bold text-neutral-800 text-2xl mt-4">
            Quests
          </h1>
          <p className="text-muted-foreground text-center mb-6">
            Earn experience points and complete milestones.
          </p>
          <ul className="w-full">
            {quests.map((item) => {
              const progress = Math.min(
                100,
                Math.max(0, (userProgress.points / item.value) * 100)
              );
              const earned = Math.min(userProgress.points, item.value);
              const completed = userProgress.points >= item.value;

              return (
                <li
                  key={item.value}
                  className="mb-5 flex w-full items-center gap-4 rounded-xl border-2 p-4"
                >
                  <Image src="/points.svg" alt="" width={32} height={32} className="theme-icon" />
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-semibold text-neutral-700">{item.title}</p>
                      <span className="shrink-0 text-sm text-muted-foreground">
                        {earned}/{item.value} XP
                      </span>
                    </div>
                    <Progress value={progress} className="h-3" />
                  </div>
                  {completed && (
                    <CheckCircle2 className="h-6 w-6 shrink-0 text-[#7657E8]" aria-label="Completed" />
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </FeedWrapper>
    </div>
  );
};

export default QuestPage;
