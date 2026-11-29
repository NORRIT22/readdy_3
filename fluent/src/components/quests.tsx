"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { quests } from "../../constants/constant";
import Image from "next/image";
import { Progress } from "./ui/progress";
import { CheckCircle2 } from "lucide-react";

type Props = {
  points: number;
};

export const Quests = ({ points }: Props) => {
  return (
    <div className="border-2 rounded-xl p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-lg w-full space-y-2">Quests</h3>
        <Link href="/quest">
          <Button size="sm" variant="primaryOutline">
            View All
          </Button>
        </Link>
      </div>
      <ul className="space-y-4">
        {quests.slice(0, 2).map((item) => {
          const progress = Math.min(100, Math.max(0, (points / item.value) * 100));
          const earned = Math.min(points, item.value);
          const completed = points >= item.value;

          return (
            <li key={item.value} className="flex items-center gap-3">
              <Image src="/points.svg" alt="" width={28} height={28} className="theme-icon" />
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-neutral-700">{item.title}</p>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {earned}/{item.value} XP
                  </span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
              {completed && (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#7657E8]" aria-label="Completed" />
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};
