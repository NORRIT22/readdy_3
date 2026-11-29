import { MobileSidebar } from "./mobilesidebar";
import { ThemeToggle } from "@/components/theme-toggle";

export const HamburgerMenu = () => {
  return (
    <nav className="lg:hidden px-4 h-14 flex items-center justify-between border-b border-sidebar-border fixed top-0 w-full z-50 bg-sidebar text-sidebar-foreground">
      <div className="flex items-center">
        <MobileSidebar />
        <div className="ml-3 flex items-center gap-2">
          <span className="text-lg font-extrabold tracking-[-0.065em]">Readdy<span className="text-[#7657E8]">.</span></span>
        </div>
      </div>
      <ThemeToggle />
    </nav>
  );
};
