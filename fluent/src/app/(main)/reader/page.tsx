import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Smart Reader",
  description: "Read documents, translate in context, and build your vocabulary with Readdy.",
};

export default function ReaderPage() {
  return (
    <section className="h-[calc(100dvh-4.5rem)] min-h-[520px] overflow-hidden rounded-2xl border border-border bg-background shadow-sm lg:h-[calc(100dvh-1rem)]">
      <iframe
        src="/reader.html"
        title="Readdy smart document reader"
        className="h-full w-full border-0 bg-background"
        allow="clipboard-read; clipboard-write"
        loading="eager"
      />
    </section>
  );
}
