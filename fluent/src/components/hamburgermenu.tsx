import { MobileSidebar } from "./mobilesidebar";

export const HamburgerMenu = () => {
  return (
    <nav className="lg:hidden px-4 h-14 flex items-center border-b border-sidebar-border fixed top-0 w-full z-50 bg-sidebar text-sidebar-foreground">
      <MobileSidebar />
      <div className="ml-3 flex items-center gap-2">
        <span className="text-lg font-extrabold tracking-[-0.065em]">readdy<span className="text-[#8fbd45]">.</span></span>
      </div>
    </nav>
  );
};
