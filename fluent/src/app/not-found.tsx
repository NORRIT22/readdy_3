import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-background px-6 py-16 text-center text-foreground">
      <div className="max-w-md">
        <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#7657E8]">404 · Wrong turn</p>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight">This page isn&apos;t in your path.</h1>
        <p className="mt-4 text-sm leading-7 text-muted-foreground">
          The page may have moved, or the link may be incomplete. Let&apos;s get you back to Readdy.
        </p>
        <Link href="/" className="mt-8 inline-flex rounded-xl bg-[#7657E8] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#6547D5]">
          Return to Readdy
        </Link>
      </div>
    </main>
  );
}
