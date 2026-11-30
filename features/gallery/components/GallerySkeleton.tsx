import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

interface PropsType {
  /** Number of placeholder tiles. Defaults to two full desktop rows. */
  count?: number;
}

function GallerySkeleton({ count = 8 }: PropsType) {
  return (
    <section
      className="py-20 md:py-28"
      role="status"
      aria-busy="true"
      aria-label="Loading gallery"
    >
      <div className="mx-auto max-w-6xl px-4">
        {/* Title + subtitle */}
        <div className="max-w-2xl space-y-4">
          <Skeleton className="h-10 w-64 md:h-12 md:w-80" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </div>

        {/* Tiles: same grid, aspect ratio and column offsets as the real gallery */}
        <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
          {Array.from({ length: count }).map((_, i) => (
            <li
              key={i}
              className={cn(
                "lg:[&:nth-child(4n+2)]:translate-y-8 lg:[&:nth-child(4n+4)]:translate-y-8",
              )}
            >
              <Skeleton className="aspect-[4/5] w-full rounded-2xl" />
            </li>
          ))}
        </ul>
      </div>

      <span className="sr-only">Loading gallery…</span>
    </section>
  );
}

export default GallerySkeleton;