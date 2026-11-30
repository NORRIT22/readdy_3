export default function MainLoading() {
  return (
    <div className="mx-auto w-full max-w-5xl px-5 py-8 lg:px-8" aria-label="Loading your learning space" role="status">
      <span className="sr-only">Loading your learning space…</span>
      <div className="mb-8 flex items-center justify-between gap-4">
        <div className="h-7 w-40 animate-pulse rounded-lg bg-muted" />
        <div className="h-9 w-28 animate-pulse rounded-xl bg-muted" />
      </div>
      <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_260px]">
        <div className="space-y-5">
          <div className="h-28 animate-pulse rounded-2xl bg-muted" />
          <div className="mx-auto h-20 w-4/5 animate-pulse rounded-2xl bg-muted" />
          <div className="mx-auto h-20 w-3/5 animate-pulse rounded-2xl bg-muted" />
          <div className="mx-auto h-20 w-4/5 animate-pulse rounded-2xl bg-muted" />
        </div>
        <aside className="hidden space-y-4 lg:block">
          <div className="h-36 animate-pulse rounded-2xl bg-muted" />
          <div className="h-44 animate-pulse rounded-2xl bg-muted" />
        </aside>
      </div>
    </div>
  );
}
