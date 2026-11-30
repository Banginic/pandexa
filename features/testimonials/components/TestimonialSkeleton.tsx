import { Skeleton } from "@/components/ui/skeleton";

function TestimonialCardSkeleton() {
  return (
    <div
      aria-hidden
      className="flex min-h-[18rem] w-[85vw] max-w-[26rem] shrink-0 flex-col rounded-3xl border border-ring/20 bg-card p-7 shadow-md md:w-[26rem] md:p-8"
    >
      {/* Stars */}
      <div className="flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="size-4 rounded-sm" />
        ))}
      </div>

      {/* Quote lines */}
      <div className="mt-5 flex-1 space-y-3">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-11/12" />
        <Skeleton className="h-4 w-4/5" />
        <Skeleton className="h-4 w-2/3" />
      </div>

      {/* Author */}
      <div className="mt-6 flex items-center gap-3">
        <Skeleton className="size-12 shrink-0 rounded-full" />
        <div className="min-w-0 flex-1 space-y-2">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-3 w-24" />
        </div>
      </div>
    </div>
  );
}

export function TestimonialSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div
      className="mt-16"
      role="status"
      aria-busy="true"
      aria-label="Loading testimonials"
    >
      <div className="overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <div className="flex w-max items-stretch gap-6 pr-6">
          {Array.from({ length: count }).map((_, i) => (
            <TestimonialCardSkeleton key={i} />
          ))}
        </div>
      </div>
      <span className="sr-only">Loading testimonials…</span>
    </div>
  );
}

export default TestimonialSkeleton;