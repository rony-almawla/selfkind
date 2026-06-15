/** Shimmering skeleton block for loading states. */
export function Skeleton({ className = '' }) {
  return (
    <span
      aria-hidden
      className={`block animate-pulse rounded-sm bg-slate-200/70 ${className}`}
    />
  )
}

/** Journal card skeleton (matches JournalCard footprint). */
export function JournalCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-card border border-slate-200 bg-cream-50">
      <Skeleton className="aspect-[3/2] w-full" />
      <div className="space-y-3 p-5">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-4 w-3/4" />
      </div>
    </div>
  )
}
