"use client";

import Image from "next/image";
import { SmartText } from "./smart-text";

type Props = {
  question: string;
  nativeLanguage?: string;
};

export const QuestionBubble = ({ question, nativeLanguage = "ar" }: Props) => {
  return (
    <div className="mb-5 flex items-center gap-3 lg:gap-4">
      <Image
        src="/readdy-mascot.svg"
        alt=""
        aria-hidden="true"
        width={48}
        height={48}
        className="hidden shrink-0 lg:block"
      />
      <Image
        src="/readdy-mascot.svg"
        alt=""
        aria-hidden="true"
        width={38}
        height={38}
        className="block shrink-0 lg:hidden"
      />
      <div className="readdy-question-bubble">
        <SmartText text={question} nativeLanguage={nativeLanguage} />
        <span className="readdy-question-tail" aria-hidden="true" />
      </div>
    </div>
  );
};
