"use client";

import Link from "next/link";

type Props = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function MainError({ reset }: Props) {
  return (
    <main className="mx-auto flex min-h-[70vh] w-full max-w-xl flex-col items-center justify-center px-6 py-16 text-center">
      <div className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-[#EEEAFE] text-2xl dark:bg-[#2C2454]">!</div>
      <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#7657E8]">A small interruption</p>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-foreground">We couldn&apos;t load this page.</h1>
      <p className="mt-3 max-w-md text-sm leading-7 text-muted-foreground">
        Your learning progress is saved on your account. Try loading this page again.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <button onClick={reset} className="rounded-xl bg-[#7657E8] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#6547D5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7657E8] focus-visible:ring-offset-2">
          Try again
        </button>
        <Link href="/learn" className="rounded-xl border border-border px-5 py-3 text-sm font-bold text-foreground transition hover:bg-accent">
          Back to learning
        </Link>
      </div>
    </main>
  );
}
