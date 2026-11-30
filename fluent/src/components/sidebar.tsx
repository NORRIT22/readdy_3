import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { SidebarItems } from "./sidebaritems";
import { ClerkLoading, ClerkLoaded, UserButton } from "@clerk/nextjs";
import { Loader } from "lucide-react";
import { getUserSubscription } from "../../db/queries";
import { ThemeToggle } from "@/components/theme-toggle";

type Props = { className?: string };

export const Sidebar = async ({ className }: Props) => {
  const userSubscription = await getUserSubscription();

  const sidebarItems = [
    { label: "Reader", imgSrc: "/reader.svg", href: "/reader" },
    { label: "Learn", imgSrc: "/learn.svg", href: "/learn" },
    { label: "TOEFL Academy", imgSrc: "/toefl.svg", href: "/toefl" },
    { label: "Leaderboard", imgSrc: "/leaderboard.svg", href: "/leaderboard" },
    { label: "Quest", imgSrc: "/quest.svg", href: "/quest" },
    { label: "Shop", imgSrc: "/shop.svg", href: "/shop" },
  ];

  return (
    <aside
      className={cn(
        "h-full lg:w-64 lg:fixed flex left-0 top-0 px-4 border-r border-sidebar-border bg-sidebar text-sidebar-foreground flex-col",
        className,
      )}
    >
      <Link href="/learn" aria-label="Readdy home">
        <div className="pt-7 pl-2 pb-8 flex items-center gap-x-3">
          <Image src="/logo.svg" width={46} height={46} alt="Readdy" priority />
          <div className="flex flex-col leading-none">
            <span className="text-[25px] tracking-[-0.075em] font-extrabold text-[#080E21] dark:text-white">
              readdy<span className="text-[#7657E8]">.</span>
            </span>
            <span className="mt-1 text-[9px] font-bold tracking-[0.16em] uppercase text-muted-foreground">
              Learn something every day
            </span>
          </div>
          {!!userSubscription?.isActive && (
            <span className="ml-auto rounded-full bg-[#EEEAFE] px-2 py-1 text-[9px] font-extrabold tracking-wide text-[#382A78] dark:bg-[#2C2454] dark:text-[#E5DDFF]">
              PRO
            </span>
          )}
        </div>
      </Link>
      <div className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
        Your learning space
      </div>
      <nav aria-label="Main navigation" className="flex flex-col gap-y-2 flex-1">
        {sidebarItems.map((item) => (
          <SidebarItems key={item.href} label={item.label} imgSrc={item.imgSrc} href={item.href} />
        ))}
      </nav>
      <div className="mb-4 rounded-2xl border border-sidebar-border bg-background/70 p-3">
        <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
          Keep your momentum
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Small steps. Stronger language skills.
        </p>
      </div>
      <div className="flex items-center justify-between border-t border-sidebar-border px-2 py-4">
        <ThemeToggle />
        <ClerkLoading>
          <Loader className="h-5 w-5 animate-spin text-muted-foreground" />
        </ClerkLoading>
        <ClerkLoaded>
          <UserButton />
        </ClerkLoaded>
      </div>
    </aside>
  );
};
