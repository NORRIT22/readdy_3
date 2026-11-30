import Image from "next/image";
import Link from "next/link";
import { SignUp } from "@clerk/nextjs";
import { Suspense } from "react";

export default function SignUpPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#F7F6FC] px-5 py-12 dark:bg-[#0B1222]">
      <div className="w-full max-w-[460px]">
        <Link href="/" className="mx-auto flex w-fit items-center gap-3" aria-label="Readdy home">
          <Image src="/logo.svg" alt="Readdy" width={42} height={42} priority />
          <span className="text-[23px] font-extrabold tracking-[-0.06em] text-[#080E21] dark:text-white">Readdy</span>
        </Link>

        <section className="mt-8 overflow-hidden rounded-[28px] border border-[#E8E4F1] bg-white shadow-[0_24px_80px_rgba(24,18,55,.08)] dark:border-[#26334A] dark:bg-[#111B2F]">
          <div className="px-7 pb-3 pt-8 text-center">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#7657E8]">Start with one step</p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-[-0.055em] text-[#080E21] dark:text-white">Make room to grow.</h1>
            <p className="mx-auto mt-2 max-w-[310px] text-sm leading-6 text-[#788195] dark:text-[#A7B1C5]">Create your Readdy account and build a learning rhythm that lasts.</p>
          </div>

          <div className="px-3 pb-4 sm:px-6 sm:pb-6">
            <Suspense fallback={<div className="h-[360px] animate-pulse rounded-2xl bg-[#F2EFFB] dark:bg-[#18243A]" />}>
              <SignUp routing="path" path="/sign-up" signInUrl="/sign-in" forceRedirectUrl="/learn" />
            </Suspense>
          </div>
        </section>

        <p className="mt-6 text-center text-xs font-semibold text-[#858DA0] dark:text-[#9BA6BA]">
          Already have an account?{" "}
          <Link href="/sign-in" className="font-extrabold text-[#7657E8] transition hover:text-[#5D43C2]">Sign in</Link>
        </p>
        <Link href="/" className="mx-auto mt-5 block w-fit text-xs font-bold text-[#858DA0] transition hover:text-[#7657E8] dark:text-[#9BA6BA]">
          Back to home
        </Link>
      </div>
    </main>
  );
}
