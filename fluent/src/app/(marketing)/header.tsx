import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ClerkLoaded, ClerkLoading, Show, SignInButton, UserButton } from "@clerk/nextjs";

export const Header = () => (
  <div className="absolute left-0 right-0 top-0 z-20 border-b border-white/[0.07] bg-[#0B1222]/75 backdrop-blur-xl">
    <header className="mx-auto flex h-[82px] max-w-[1320px] items-center justify-between px-6 sm:px-10 lg:px-16">
      <div className="flex items-center gap-3">
        <Image src="/logo.svg" width={42} height={42} alt="Readdy" priority />
        <span className="text-[25px] font-extrabold tracking-[-0.075em] text-white">Readdy<span className="text-[#B8EF79]">.</span></span>
      </div>
      <div className="flex items-center gap-4">
        <ClerkLoading><div className="h-9 w-20 animate-pulse rounded-xl bg-white/10" /></ClerkLoading>
        <ClerkLoaded>
          <Show when="signed-in"><UserButton /></Show>
          <Show when="signed-out">
            <SignInButton mode="modal" forceRedirectUrl="/learn">
              <button className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-300 transition hover:bg-white/5 hover:text-white">Log in <ArrowUpRight size={15}/></button>
            </SignInButton>
          </Show>
        </ClerkLoaded>
      </div>
    </header>
  </div>
);
