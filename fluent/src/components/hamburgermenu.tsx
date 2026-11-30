import Image from "next/image";
import Link from "next/link";
import { MobileSidebar } from "./mobilesidebar";
import { ThemeToggle } from "@/components/theme-toggle";

export const HamburgerMenu = () => {
  return (
    <nav
      aria-label="Mobile app navigation"
      className="lg:hidden px-4 h-14 flex items-center justify-between border-b border-sidebar-border fixed top-0 w-full z-50 bg-sidebar/95 text-sidebar-foreground backdrop-blur-xl"
    >
      <div className="flex items-center">
        <MobileSidebar />
        <Link href="/learn" className="ml-2 flex items-center gap-2" aria-label="Readdy learning home">
          <Image src="/logo.svg" alt="" aria-hidden="true" width={28} height={28} priority />
          <span className="text-lg font-extrabold tracking-[-0.065em] text-[#080E21] dark:text-white">
            Readdy<span className="text-[#7657E8]">.</span>
          </span>
        </Link>
      </div>
      <ThemeToggle />
    </nav>
  );
};
