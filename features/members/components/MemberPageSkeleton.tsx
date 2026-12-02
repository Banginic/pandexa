import { cn } from "@/lib/utils";

function Bone({ className }: { className?: string }) {
  return (
    <div
      className={cn("animate-pulse rounded-md bg-foreground/20", className)}
      aria-hidden="true"
    />
  );
}

function InfoRowSkeleton() {
  return (
    <li className="flex items-start gap-3">
      <Bone className="size-9 shrink-0 rounded-full" />
      <div className="flex-1 space-y-2">
        <Bone className="h-3 w-20" />
        <Bone className="h-4 w-3/4" />
      </div>
    </li>
  );
}

export default function MemberPageSkeleton() {
  return (
    <div
      className="min-h-screen bg-muted pb-16"
      aria-busy="true"
      aria-label="Chargement du profil"
    >
      <div className="mx-auto max-w-5xl bg-muted shadow-sm sm:rounded-b-2xl">
        {/* Cover */}
        <Bone className="h-48 rounded-none sm:h-72 md:h-80 sm:rounded-b-xl" />

        {/* Identity row */}
        <div className="px-4 pb-6 sm:px-8">
          <div className="-mt-14 flex flex-col items-center gap-4 sm:-mt-20 sm:flex-row sm:items-end">
            <Bone className="size-32 shrink-0 rounded-full bg-neutral-300 ring-4 ring-muted sm:size-40" />
            <div className="w-full space-y-2 sm:w-auto sm:pb-3">
              <Bone className="mx-auto h-8 w-56 sm:mx-0 sm:w-72" />
              <Bone className="mx-auto h-4 w-28 sm:mx-0" />
              <Bone className="mx-auto h-4 w-40 sm:mx-0" />
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto mt-4 grid max-w-5xl gap-4 px-4 sm:px-0 md:grid-cols-5">
        {/* Left column */}
        <div className="space-y-4 md:col-span-2">
          <section className="space-y-3 rounded-xl bg-muted p-5 shadow-sm">
            <Bone className="h-6 w-28" />
            <Bone className="h-4 w-full" />
            <Bone className="h-4 w-full" />
            <Bone className="h-4 w-2/3" />
          </section>

          <section className="rounded-xl bg-muted p-5 shadow-sm">
            <Bone className="mb-4 h-6 w-32" />
            <ul className="space-y-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <InfoRowSkeleton key={i} />
              ))}
            </ul>
          </section>
        </div>

        {/* Right column */}
        <div className="space-y-4 md:col-span-3">
          <section className="rounded-xl bg-muted p-5 shadow-sm">
            <Bone className="mb-4 h-6 w-32" />
            <ul className="grid gap-4 sm:grid-cols-2">
              {Array.from({ length: 3 }).map((_, i) => (
                <InfoRowSkeleton key={i} />
              ))}
            </ul>
          </section>

          <section className="rounded-xl bg-muted p-5 shadow-sm">
            <ul className="grid gap-4 sm:grid-cols-2">
              {Array.from({ length: 2 }).map((_, i) => (
                <InfoRowSkeleton key={i} />
              ))}
            </ul>
          </section>

          <section className="space-y-3 rounded-xl bg-muted p-5 shadow-sm">
            <Bone className="h-6 w-44" />
            <Bone className="h-4 w-3/4" />
            <div className="flex flex-col gap-3 pt-1 sm:flex-row">
              <Bone className="h-9 w-full sm:w-44" />
              <Bone className="h-9 w-full sm:w-44" />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
