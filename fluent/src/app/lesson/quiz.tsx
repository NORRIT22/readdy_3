"use client";

import { useEffect, useState, useTransition } from "react";
import { challengeOptions, challenges, userSubscription } from "../../../db/schema";
import { Header } from "./header";
import { QuestionBubble } from "./questionbubble";
import { Challenge } from "./challenge";
import { Footer } from "./footer";
import { upsertChallengeProgress } from "../../../actions/challengeprogress";
import { toast } from "sonner";
import { reduceHearts } from "../../../actions/userprogress";
import { useAudio, useMount } from "react-use";
import Image from "next/image";
import { Result } from "./result";
import { useRouter } from "next/navigation";
import { useHeartsModal } from "../../../store/useheartsmodal";
import { usePracticeModal } from "../../../store/usepracticemodal";
import { SmartText } from "./smart-text";
import { QuestionAudio } from "./question-audio";

type Props = {
  initialPercentage: number;
  initialHearts: number;
  initialLessonId: number;
  initialLessonChallenges: (typeof challenges.$inferSelect & {
    completed: boolean;
    challengeOptions: (typeof challengeOptions.$inferSelect)[];
  })[];
  userSubscription: (typeof userSubscription.$inferSelect & {
    isActive: boolean;
  }) | null;
  initialPoints: number;
};

export const Quiz = ({
  initialPercentage,
  initialHearts,
  initialLessonId,
  initialLessonChallenges,
  userSubscription,
}: Props) => {
  const { open: openHeartsModal } = useHeartsModal();
  const { open: openPracticeModal } = usePracticeModal();

  useMount(() => {
    if (initialPercentage === 100) openPracticeModal();
  });

  const router = useRouter();
  const [finishAudio] = useAudio({ src: "/finish.mp3", autoPlay: true });
  const [correctAudioElement, , correctControls] = useAudio({ src: "/correct.mp3" });
  const [wrongAudioElement, , wrongControls] = useAudio({ src: "/wrong.mp3" });

  const [pending, startTransition] = useTransition();
  const [lessonId] = useState(initialLessonId);
  const [hearts, setHearts] = useState(initialHearts);
  const [earnedPoints, setEarnedPoints] = useState(0);
  const [percentage, setPercentage] = useState(() =>
    initialPercentage === 100 ? 0 : initialPercentage,
  );
  const [lessonChallenges] = useState(initialLessonChallenges);
  const [activeIndex, setActiveIndex] = useState(() => {
    const firstIncomplete = lessonChallenges.findIndex((challenge) => !challenge.completed);
    return firstIncomplete === -1 ? 0 : firstIncomplete;
  });
  const [nativeLanguage, setNativeLanguage] = useState("ar");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const saved = localStorage.getItem("readdy-native-language");
      if (saved && ["ar", "en", "es"].includes(saved)) setNativeLanguage(saved);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  const updateNativeLanguage = (value: string) => {
    setNativeLanguage(value);
    localStorage.setItem("readdy-native-language", value);
  };

  const challenge = lessonChallenges[activeIndex];
  const [selectedOption, setSelectedOption] = useState<number>();
  const [status, setStatus] = useState<"correct" | "wrong" | "none">("none");

  if (!challenge) {
    return (
      <>
        {finishAudio}
        <div className="flex flex-col gap-y-4 lg:gap-y-8 max-w-lg mx-auto text-center items-center justify-center h-[80vh] lg:h-[69vh] px-5">
          <Image src="/finish.svg" alt="" aria-hidden="true" width={100} height={100} className="block lg:hidden theme-icon" />
          <h1 className="text-xl lg:text-3xl font-bold text-neutral-700 dark:text-white">
            Well done!
            <br />
            This lesson is completed.
          </h1>
          <div className="flex items-center gap-x-4 w-full">
            <Result variant="points" value={earnedPoints} />
            <Result variant="hearts" value={hearts} />
          </div>
          <p className="text-sm text-muted-foreground">
            {earnedPoints > 0
              ? "These are the experience points earned in this session."
              : "Practice complete. Repeating a lesson does not award duplicate XP."}
          </p>
        </div>
        <Footer lessonId={lessonId} status="completed" onCheck={() => router.push("/learn")} />
      </>
    );
  }

  const title = challenge.type === "ASSIST" ? "Select the correct meaning" : challenge.question;
  const options = challenge.challengeOptions ?? [];

  const onNext = () => setActiveIndex((current) => current + 1);

  const onSelect = (id: number) => {
    if (status !== "none" || pending) return;
    setSelectedOption(id);
  };

  const onContinue = () => {
    if (!selectedOption || pending) return;

    if (status === "wrong") {
      setStatus("none");
      setSelectedOption(undefined);
      return;
    }

    if (status === "correct") {
      onNext();
      setStatus("none");
      setSelectedOption(undefined);
      return;
    }

    const correctOption = options.find((option) => option.correct);
    if (!correctOption) {
      toast.error("This question has no correct answer configured.");
      return;
    }

    if (correctOption.id === selectedOption) {
      startTransition(() => {
        upsertChallengeProgress(challenge.id)
          .then((response) => {
            if (response?.error === "hearts") {
              openHeartsModal();
              return;
            }

            if (!response?.practice && !response?.duplicate) {
              setEarnedPoints((current) => current + 10);
            }
            if (response?.practice) setHearts((current) => Math.min(current + 1, 5));

            correctControls.play();
            setStatus("correct");
            setPercentage((current) =>
              Math.min(100, current + 100 / Math.max(lessonChallenges.length, 1)),
            );
          })
          .catch(() => toast.error("Something went wrong. Please try again."));
      });
    } else {
      startTransition(() => {
        reduceHearts(challenge.id)
          .then((response) => {
            if (response?.error === "hearts") {
              openHeartsModal();
              return;
            }
            wrongControls.play();
            setStatus("wrong");
            if (!response?.error) setHearts(response?.hearts ?? Math.max(hearts - 1, 0));
          })
          .catch(() => toast.error("Something went wrong. Please try again."));
      });
    }
  };

  return (
    <>
      {correctAudioElement}
      {wrongAudioElement}
      <Header hearts={hearts} percentage={percentage} hasActiveSubscription={!!userSubscription?.isActive} />
      <div className="flex-1 max-md:h-[70vh] lg:h-[60vh]">
        <div className="h-full flex items-center justify-center">
          <div className="lg:min-h-87 lg:w-150 w-full px-5 sm:px-10 lg:px-0 flex flex-col gap-y-6 lg:gap-y-8 md:mt-10 lg:mt-0 mb-10">
            {(challenge.question.startsWith("Rappel —") || challenge.question.startsWith("Révision —")) && (
              <span className="mx-auto lg:mx-0 inline-flex w-fit items-center rounded-full bg-[#7657E8]/10 px-3 py-1 text-xs font-bold tracking-wide text-[#7657E8] dark:bg-[#7657E8]/20 dark:text-[#C7BAFF]">
                RÉVISION · NOTIONS PRÉCÉDENTES
              </span>
            )}
            <h1 className="text-lg lg:text-3xl lg:text-start font-bold text-center text-neutral-700 dark:text-white">
              <SmartText text={title} nativeLanguage={nativeLanguage} />
            </h1>
            <div>
              {challenge.type === "ASSIST" && (
                <QuestionBubble question={challenge.question} nativeLanguage={nativeLanguage} />
              )}
              <QuestionAudio
                text={challenge.type === "ASSIST" ? challenge.question : title}
                questionKey={challenge.id}
                nativeLanguage={nativeLanguage}
                onNativeLanguageChange={updateNativeLanguage}
              />
              <Challenge
                options={options}
                onSelect={onSelect}
                status={status}
                selectedOption={selectedOption}
                disabled={pending}
                type={challenge.type}
                nativeLanguage={nativeLanguage}
              />
            </div>
          </div>
        </div>
      </div>
      <Footer disabled={pending || !selectedOption} status={status} onCheck={onContinue} />
    </>
  );
};
