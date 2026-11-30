import Image from "next/image";
import Link from "next/link";
import {
  ClerkLoaded,
  ClerkLoading,
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/nextjs";
import { ArrowUpRight, Loader } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export const Header = () => {
  return (
    <div className="sticky top-0 z-50 w-full border-b border-[#EAE7F2]/80 bg-white/80 backdrop-blur-xl dark:border-[#26334A] dark:bg-[#0B1222]/85">
      <header className="mx-auto flex h-[76px] max-w-[1320px] items-center justify-between px-5 sm:px-8">
        <Link href="/" className="group flex items-center gap-3" aria-label="Readdy home">
          <Image src="/logo.svg" width={42} height={42} alt="Readdy" priority className="rounded-xl transition-transform duration-300 group-hover:rotate-[-5deg] group-hover:scale-105" />
          <span className="text-[22px] font-extrabold tracking-[-0.055em] text-[#080E21] dark:text-white">Readdy</span>
          <span className="ml-1 hidden rounded-full border border-[#E5DFFF] bg-[#F7F4FF] px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-[0.15em] text-[#7657E8] sm:inline-flex dark:border-[#493B80] dark:bg-[#211B40] dark:text-[#C7BAFF]">Language studio</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          <a href="#experience" className="text-[13px] font-bold text-[#667085] transition hover:text-[#7657E8] dark:text-[#A7B1C5] dark:hover:text-[#C7BAFF]">Learning experience</a>
          <a href="#how-it-works" className="text-[13px] font-bold text-[#667085] transition hover:text-[#7657E8] dark:text-[#A7B1C5] dark:hover:text-[#C7BAFF]">How it works</a>
          <a href="#momentum" className="text-[13px] font-bold text-[#667085] transition hover:text-[#7657E8] dark:text-[#A7B1C5] dark:hover:text-[#C7BAFF]">Your progress</a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <ClerkLoading><Loader className="h-5 w-5 animate-spin text-[#7657E8]" /></ClerkLoading>
          <ClerkLoaded>
            <Show when="signed-out">
              <SignInButton mode="modal" forceRedirectUrl="/learn">
                <button className="hidden h-10 rounded-xl px-3 text-[13px] font-extrabold text-[#495267] transition hover:bg-[#F4F1FC] hover:text-[#7657E8] sm:inline-flex sm:items-center dark:text-[#C0C8D7] dark:hover:bg-[#1C2740]">Log in</button>
              </SignInButton>
              <SignUpButton mode="modal" forceRedirectUrl="/learn">
                <button className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#7657E8] px-4 text-[12px] font-extrabold text-white shadow-md shadow-[#7657E8]/20 transition hover:-translate-y-0.5 hover:bg-[#6547D5]">Get started <ArrowUpRight className="h-3.5 w-3.5" /></button>
              </SignUpButton>
            </Show>
            <Show when="signed-in"><UserButton /></Show>
          </ClerkLoaded>
        </div>
      </header>
    </div>
  );
};
