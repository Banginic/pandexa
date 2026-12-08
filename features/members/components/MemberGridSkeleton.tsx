import { Skeleton } from "@/components/ui/skeleton";

export function MemberCardSkeleton() {
  return (
    <article
      aria-hidden
      className="overflow-hidden rounded-xl border bg-card text-card-foreground"
    >
      {/* Cover */}
      <Skeleton className="h-24 w-full rounded-none" />

      <div className="px-4 pb-4">
        {/* Profile photo overlapping the cover */}
        <Skeleton className="-mt-10 size-20 rounded-full border-4 border-card" />

        {/* Name */}
        <Skeleton className="mt-3 h-5 w-3/5" />
        {/* Nickname */}
        <Skeleton className="mt-2 h-4 w-2/5" />

        {/* Post and batch pills */}
        <div className="mt-3 flex flex-wrap gap-2">
          <Skeleton className="h-5 w-20 rounded-full" />
          <Skeleton className="h-5 w-16 rounded-full" />
        </div>
      </div>
    </article>
  );
}

export default function MemberGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <ul
      className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
      role="status"
      aria-label="Loading members"
    >
      {Array.from({ length: count }).map((_, i) => (
        <li key={i}>
          <MemberCardSkeleton />
        </li>
      ))}
    </ul>
  );
}