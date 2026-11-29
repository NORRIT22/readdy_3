import { Loader } from "lucide-react";
import Image from "next/image";
import {
  ClerkLoaded,
  ClerkLoading,
  Show,
  SignInButton,
  SignUpButton
} from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-[988px] mx-auto flex-1 w-full flex flex-col lg:flex-row items-center justify-center p-4 gap-10">
      <div className="relative w-80 h-45 lg:w-[424px] lg:h-56">
        <Image src="/hero.svg" alt="Readdy language learning illustration" fill className="object-contain dark:invert transition-[filter] duration-200" priority />
      </div>
      <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-y-6 w-full max-w-sm">
        <h1 className="text-xl lg:text-3xl font-bold text-foreground">
          Learn, practice and master new languages with Readdy.
        </h1>
        <div className="flex flex-col items-center gap-y-3 max-w-[330px] w-full">
          <ClerkLoading>
            <Loader className="h-5 w-5 text-[#7657E8] animate-spin" />
          </ClerkLoading>
          <ClerkLoaded>
            <Show when="signed-out">
              <SignUpButton mode="modal" forceRedirectUrl="/learn">
                <Button size="lg" variant="secondary" className="w-full">
                  Get Started
                </Button>
              </SignUpButton>
              <SignInButton mode="modal" forceRedirectUrl="/learn">
                <Button size="lg" variant="primaryOutline" className="w-full dark:text-[#B7A9F5] dark:border-[#493B80] dark:hover:bg-[#2C2454] dark:hover:text-[#E5DDFF]">
                  I already have an account
                </Button>
              </SignInButton>
            </Show>
            <Show when="signed-in">
              <Button size="lg" variant="secondary" className="w-full" asChild>
                <Link href="/learn">Continue Learning</Link>
              </Button>
            </Show>
          </ClerkLoaded>
        </div>
      </div>
    </div>
  );
}
