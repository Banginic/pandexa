"use client";
import { Card } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import CountSkeleton from "./CountSkeleton";
import CountError from "./CountError";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getUserCount } from "@/features/auth/actions/getUserCount";
import { useUIStore } from "@/stores/useUIStore";
import { ArrowUpRight, Lock } from "lucide-react";

function AdminCount() {


  const { data, isFetching, isError } = useQuery({
    queryKey: ["User"],
    queryFn:() => getUserCount(),
    
  });
  const pathname = usePathname();
  if (isFetching) return <CountSkeleton />;
  if (isError) return <CountError />;
  return (
    <Link
      href={`${pathname}/admin-users`}
      aria-label={`Visit admins, ${data?.data ?? 0} total`}
      className="group block w-full lg:w-68 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-gray-500 focus-visible:ring-offset-2"
    >
      <Card className="relative overflow-hidden p-4 lg:p-6 border-l-4 border-l-gray-600 transition-shadow duration-200 group-hover:shadow-md">
        {/* Soft gray glow in the corner, only visible on hover */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-8 -top-8 size-28 rounded-full bg-gray-600/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
        />

        <div className="flex items-start justify-between">
          <div className="flex size-10 items-center justify-center rounded-lg bg-gray-600/10 text-gray-600 dark:bg-gray-500/15 dark:text-gray-400">
            <Lock className="size-5" />
          </div>
          <ArrowUpRight className="size-5 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gray-600" />
        </div>

        <div className="mt-5">
          <p className="text-4xl lg:text-5xl font-semibold tracking-tight tabular-nums">
            {data?.data ?? 0}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">Admins</p>
        </div>
      </Card>
    </Link>
  );
}

export default AdminCount;
