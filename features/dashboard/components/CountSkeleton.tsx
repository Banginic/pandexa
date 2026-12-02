import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

function CountSkeleton() {
  return (
    <div className="block w-full lg:w-68 rounded-xl" aria-busy="true" aria-label="Loading">
      <Card className="p-4 lg:p-6 border-l-4 border-l-muted">
        <div className="flex items-start justify-between">
          <Skeleton className="size-10 rounded-lg" />
          <Skeleton className="size-5 rounded-md" />
        </div>

        <div className="mt-5">
          <Skeleton className="h-10 lg:h-12 w-20" />
          <Skeleton className="mt-2 h-4 w-16" />
        </div>
      </Card>
    </div>
  );
}

export default CountSkeleton;