import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const Footer = () => {
  return (
    <footer className="w-full border-t border-[#EAE7F2] bg-white dark:border-[#26334A] dark:bg-[#0B1222]">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-8 px-5 py-9 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <Image src="/logo.svg" width={38} height={38} alt="Readdy" />
          <div>
            <p className="text-base font-extrabold tracking-[-0.04em] text-[#080E21] dark:text-white">Readdy</p>
            <p className="mt-0.5 text-[10px] font-semibold text-[#8A91A2]">Make every day a step forward.</p>
          </div>
        </div>

        <nav className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-bold text-[#788195] dark:text-[#A7B1C5]" aria-label="Footer navigation">
          <Link href="/learn" className="transition hover:text-[#7657E8]">Learning space</Link>
          <a href="#experience" className="transition hover:text-[#7657E8]">Experience</a>
          <a href="#how-it-works" className="transition hover:text-[#7657E8]">How it works</a>
          <a href="#momentum" className="transition hover:text-[#7657E8]">Progress</a>
        </nav>

        <a href="#top" className="inline-flex items-center gap-2 self-start text-xs font-extrabold text-[#7657E8] transition hover:gap-3 md:self-auto">Back to top <ArrowUpRight className="h-3.5 w-3.5" /></a>
      </div>
      <div className="border-t border-[#F0EEF5] px-5 py-4 text-center text-[10px] font-medium text-[#A0A6B5] dark:border-[#26334A] dark:text-[#758198]">© {new Date().getFullYear()} Readdy. Built for curious minds.</div>
    </footer>
  );
};

export default Footer;
