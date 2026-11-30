"use client";

import Image from "next/image";
import { SmartText } from "./smart-text";

type Props = {
  question: string;
  nativeLanguage?: string;
};

export const QuestionBubble = ({ question, nativeLanguage = "ar" }: Props) => {
  return (
    <div className="flex items-center gap-x-4 mb-6">
      <Image src="/readdy-mascot.svg" alt="Readdy" width={60} height={60} className="hidden lg:block" />
      <Image src="/readdy-mascot.svg" alt="Readdy" width={40} height={40} className="block lg:hidden" />
      <div className="relative py-2 px-4 border-2 rounded-xl text-sm lg:text-base">
        <SmartText text={question} nativeLanguage={nativeLanguage} />
        <div className="absolute -left-3 top-1/2 w-0 h-0 border-x-8 border-x-transparent border-t-8 transform -translate-y-1/2 rotate-90" />
      </div>
    </div>
  );
};
