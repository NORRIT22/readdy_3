import { cn } from "@/lib/utils";
import { challenges } from "../../../db/schema";
import Image from "next/image";
import { useCallback } from "react";
import { useAudio, useKey } from "react-use";
import { SmartText } from "./smart-text";

type Props = {
  id: number;
  imageSrc: string | null;
  audioSrc: string | null;
  text: string;
  shortcut: string;
  selected?: boolean;
  onClick: () => void;
  disabled: boolean;
  status?: "correct" | "wrong" | "none";
  type: typeof challenges.$inferSelect["type"];
  nativeLanguage?: string;
};

export const Card = ({
  imageSrc,
  audioSrc,
  text,
  shortcut,
  selected,
  onClick,
  disabled,
  status,
  type,
  nativeLanguage = "ar",
}: Props) => {
  const [audio, , controls] = useAudio({ src: audioSrc || "" });

  const handleClick = useCallback(() => {
    if (disabled) return;
    controls.play();
    onClick();
  }, [disabled, onClick, controls]);

  useKey(shortcut, handleClick, {}, [handleClick]);

  const stateLabel =
    status === "correct" && selected
      ? "Correct answer"
      : status === "wrong" && selected
        ? "Incorrect answer"
        : selected
          ? "Selected"
          : "Not selected";

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={disabled}
      aria-pressed={!!selected}
      aria-label={`${text}. ${stateLabel}. Shortcut ${shortcut}.`}
      className={cn(
        "h-full w-full border-2 rounded-xl border-b-4 hover:bg-black/5 p-4 lg:p-6 text-left cursor-pointer active:border-b-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7657E8] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70",
        selected && "border-gray-300 bg-gray-100 hover:bg-gray-100",
        selected && status === "correct" && "border-green-300 bg-green-100 hover:bg-green-100",
        selected && status === "wrong" && "border-rose-300 bg-rose-100 hover:bg-rose-100",
        type === "ASSIST" && "lg:p-3",
      )}
    >
      {audio}
      {imageSrc && (
        <div className="relative aspect-square mb-4 max-h-25 lg:max-h-37 w-full">
          <Image src={imageSrc} alt="" aria-hidden fill className="object-contain" />
        </div>
      )}
      <div
        className={cn(
          "flex items-center justify-between gap-3",
          type === "ASSIST" && "flex-row-reverse",
        )}
      >
        {type === "ASSIST" && <span aria-hidden className="w-1" />}
        <span
          className={cn(
            "text-neutral-600 text-sm lg:text-base dark:text-slate-200",
            selected && status === "correct" && "text-green-600 dark:text-green-300",
            selected && status === "wrong" && "text-rose-600 dark:text-rose-300",
          )}
        >
          <SmartText text={text} nativeLanguage={nativeLanguage} />
        </span>
        <span
          aria-hidden="true"
          className={cn(
            "shrink-0 lg:w-7 lg:h-7 w-5 h-5 border-2 flex items-center justify-center rounded-lg text-black/50 dark:text-white/60 lg:text-[15px] text-xs font-semibold",
            selected && "border-black/50 dark:border-white/70",
            selected && status === "correct" && "border-green-500 text-green-600 dark:text-green-300",
            selected && status === "wrong" && "border-rose-500 text-rose-600 dark:text-rose-300",
          )}
        >
          {shortcut}
        </span>
      </div>
    </button>
  );
};
