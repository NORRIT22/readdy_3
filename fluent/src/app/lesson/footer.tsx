"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CheckCircle, XCircle } from "lucide-react";
import { useCallback } from "react";
import { useKey, useMedia } from "react-use";

type Props = {
  onCheck: () => void;
  status: "correct" | "wrong" | "none" | "completed";
  disabled?: boolean;
  lessonId?: number;
};

export const Footer = ({ onCheck, status, disabled, lessonId }: Props) => {
  const handleEnter = useCallback(
    (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        disabled ||
        event.repeat ||
        target?.closest("button, a, input, textarea, select, [contenteditable=true]")
      ) return;
      event.preventDefault();
      onCheck();
    },
    [disabled, onCheck],
  );

  useKey("Enter", handleEnter, {}, [handleEnter]);
  const isMobile = useMedia("(max-width: 1024px)");

  return (
    <footer
      className={cn(
        "min-h-28 border-t-2 transition-colors",
        status === "correct" && "border-transparent bg-green-100 dark:bg-green-950/40",
        status === "wrong" && "border-transparent bg-rose-100 dark:bg-rose-950/40",
      )}
    >
      <div className="max-w-285 min-h-28 mx-auto flex items-center justify-center px-6 lg:px-10 py-4">
        {status === "correct" && (
          <div className="text-green-600 dark:text-green-300 font-bold text-base lg:text-2xl flex items-center" role="status">
            <CheckCircle className="h-6 w-6 lg:h-10 lg:w-10 mr-4" aria-hidden="true" />
            Nicely done!
          </div>
        )}
        {status === "wrong" && (
          <div className="text-rose-600 dark:text-rose-300 font-bold text-base lg:text-2xl flex items-center" role="status">
            <XCircle className="h-6 w-6 lg:h-10 lg:w-10 mr-4" aria-hidden="true" />
            Try again.
          </div>
        )}
        {status === "completed" && (
          <Button
            size={isMobile ? "sm" : "lg"}
            onClick={() => {
              window.location.href = lessonId ? `/lesson/${lessonId}` : "/learn";
            }}
          >
            Practice again
          </Button>
        )}

        <Button
          disabled={disabled}
          className="ml-auto"
          onClick={onCheck}
          size={isMobile ? "sm" : "lg"}
          variant={status === "wrong" ? "danger" : "secondary"}
        >
          {status === "none" && "Check"}
          {status === "correct" && "Next"}
          {status === "wrong" && "Retry"}
          {status === "completed" && "Continue"}
        </Button>
      </div>
    </footer>
  );
};
