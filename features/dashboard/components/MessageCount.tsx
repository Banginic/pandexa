'use client'
import { Card } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import CountSkeleton from "./CountSkeleton";
import CountError from "./CountError";
import { getMessageCount } from "@/features/contact/actions/getMessageCount";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, MessageSquare } from "lucide-react";

function MessageCount() {
  const pathname = usePathname()
  const { data, isPending, isError } = useQuery({
    queryKey: ["Message", "Dashboard Message"],
    queryFn: getMessageCount,
  });
  if (isPending) return <CountSkeleton />;
  if (isError) return <CountError />;
  return (
     <Link
      href={`${pathname}/messages`}
      aria-label={`Visit messages, ${data?.data ?? 0} total`}
      className="group block w-full lg:w-68 rounded-xl outline-none focus-visible:orange-2 focus-visible:orange-orange-500 focus-visible:orange-offset-2"
    >
      <Card className="relative overflow-hidden p-4 lg:p-6 border-l-4 border-l-orange-600 transition-shadow duration-200 group-hover:shadow-md">
        {/* Soft orange glow in the corner, only visible on hover */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-8 -top-8 size-28 rounded-full bg-orange-600/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
        />

        <div className="flex items-start justify-between">
          <div className="flex size-10 items-center justify-center rounded-lg bg-orange-600/10 text-orange-600 dark:bg-orange-500/15 dark:text-orange-400">
            <MessageSquare className="size-5" />
          </div>
          <ArrowUpRight className="size-5 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-orange-600" />
        </div>

        <div className="mt-5">
          <p className="text-4xl lg:text-5xl font-semibold tracking-tight tabular-nums">
            {data?.data ?? 0}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">Messages</p>
        </div>
      </Card>
    </Link>
  );
}

export default MessageCount;
