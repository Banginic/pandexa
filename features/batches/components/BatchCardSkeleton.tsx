import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function BatchSkeleton({ isAdmin = false }: { isAdmin?: boolean }) {
  return (
    <Card aria-hidden>
      {/* Title */}
      <Skeleton className="mb-2 h-6 w-2/3" />

      {/* Description (4 lines, like line-clamp-4) */}
      <div className="space-y-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-11/12" />
        <Skeleton className="h-4 w-3/5" />
      </div>

      {/* Delete button (admin only) */}
      {isAdmin && (
        <div className="mt-6 flex justify-end">
          <Skeleton className="h-9 w-24" />
        </div>
      )}
    </Card>
  );
}

export default function BatchGridSkeleton({
  count = 6,
  isAdmin = false,
}: {
  count?: number;
  isAdmin?: boolean;
}) {
  return (
    <div
      className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
      role="status"
      aria-label="Loading batches"
    >
      {Array.from({ length: count }).map((_, i) => (
        <BatchSkeleton key={i} isAdmin={isAdmin} />
      ))}
    </div>
  );
}