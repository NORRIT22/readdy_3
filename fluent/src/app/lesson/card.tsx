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
      aria-label={text + ". " + stateLabel + ". Shortcut " + shortcut + "."}
      className={cn(
        "h-full w-full rounded-2xl border border-border border-b-[3px] bg-card p-4 text-left transition-all duration-150 hover:-translate-y-0.5 hover:border-[#7657E8]/50 hover:bg-accent/30 active:translate-y-0 active:border-b focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7657E8]/50 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 lg:p-5",
        selected && status === "none" && "border-[#7657E8] bg-[#7657E8]/[0.07] border-b-[#7657E8]",
        selected && status === "correct" && "border-emerald-500/60 bg-emerald-500/[0.07] border-b-emerald-500",
        selected && status === "wrong" && "border-rose-500/60 bg-rose-500/[0.07] border-b-rose-500",
        type === "ASSIST" && "lg:p-4",
      )}
    >
      {audio}
      {imageSrc && (
        <div className="relative mb-4 aspect-square max-h-25 w-full lg:max-h-37">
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
            "text-sm font-medium text-foreground lg:text-base",
            selected && status === "correct" && "text-emerald-700 dark:text-emerald-300",
            selected && status === "wrong" && "text-rose-700 dark:text-rose-300",
          )}
        >
          <SmartText text={text} nativeLanguage={nativeLanguage} />
        </span>
        <span
          aria-hidden="true"
          className={cn(
            "flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/70 text-xs font-semibold text-muted-foreground lg:h-7 lg:w-7 lg:text-sm",
            selected && status === "none" && "border-[#7657E8]/40 bg-[#7657E8]/10 text-[#7657E8]",
            selected && status === "correct" && "border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300",
            selected && status === "wrong" && "border-rose-500/40 bg-rose-500/10 text-rose-600 dark:text-rose-300",
          )}
        >
          {shortcut}
        </span>
      </div>
    </button>
  );
};
