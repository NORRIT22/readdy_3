"use client";

import { usePathname } from "next/navigation";
import { Button } from "./ui/button";
import Link from "next/link";
import Image from "next/image";

type Props = {
  label: string;
  imgSrc: string;
  href: string;
};

export const SidebarItems = ({ label, imgSrc, href }: Props) => {
  const pathName = usePathname();
  const active = pathName === href || pathName.startsWith(`${href}/`);

  return (
    <Button
      variant={active ? "sidebarOutline" : "sidebar"}
      className="h-12 w-full justify-start rounded-xl px-3 text-[13px] font-bold normal-case tracking-normal"
      asChild
    >
      <Link href={href} aria-current={active ? "page" : undefined}>
        <Image src={imgSrc} alt="" aria-hidden width={24} height={24} className="mr-1 h-6 w-6 object-contain theme-icon" />
        {label}
        {active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#7657E8]" />}
      </Link>
    </Button>
  );
};
