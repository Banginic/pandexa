import SearchFilter from "@/components/filters/SearchFilter";
import PageHeading from "@/components/share/PageHeading";
import { Skeleton } from "@/components/ui/skeleton";
import BatchFilter from "@/features/batches/filters/BatchFilter";
import PostFilter from "@/features/posts/filters/PostFilter";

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
    <div className="min-h-screen py-16 lg:py-20 px-4 max-w-7xl mx-auto">
      <PageHeading title="EX Students" />
      <section className=" animate-pulse flex flex-col gap-3.5 max-w-2xl mx-auto bg-muted/30 border p-4 rounded-2xl">
        <SearchFilter />
        <div className="flex gap-4 justify-between">
          <div className="h-10 bg-foreground/30 rounded-lg animate-pulse w-full"></div>
          <div className="h-10 bg-foreground/30 rounded-lg animate-pulse w-full"></div>
        </div>
      </section>

      <ul
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mt-12"
        role="status"
        aria-label="Loading members"
      >
        {Array.from({ length: count }).map((_, i) => (
          <li key={i}>
            <MemberCardSkeleton />
          </li>
        ))}
      </ul>
    </div>
  );
}
