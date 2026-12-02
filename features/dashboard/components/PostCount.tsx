"use client";
import { Card } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import CountSkeleton from "./CountSkeleton";
import CountError from "./CountError";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { TAGS } from "@/constants/tags";
import { getTotalPosts } from "@/features/posts/actions/getTotalPosts";
import { ArrowUpRight, Newspaper } from "lucide-react";

function PostCount() {
  const { data, isFetching, isError } = useQuery({
    queryKey: ["Dashboard post", TAGS.post],
    queryFn: getTotalPosts,
  });
  const pathname = usePathname();
  if (isFetching) return <CountSkeleton />;
  if (isError) return <CountError />;
  return (
     <Link
      href={`${pathname}/posts`}
      aria-label={`Visit posts, ${data?.data ?? 0} total`}
      className="group block w-full lg:w-68 rounded-xl outline-none focus-visible:teal-2 focus-visible:teal-teal-500 focus-visible:teal-offset-2"
    >
      <Card className="relative overflow-hidden p-4 lg:p-6 border-l-4 border-l-teal-600 transition-shadow duration-200 group-hover:shadow-md">
        {/* Soft teal glow in the corner, only visible on hover */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-8 -top-8 size-28 rounded-full bg-teal-600/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
        />

        <div className="flex items-start justify-between">
          <div className="flex size-10 items-center justify-center rounded-lg bg-teal-600/10 text-teal-600 dark:bg-teal-500/15 dark:text-teal-400">
            <Newspaper className="size-5" />
          </div>
          <ArrowUpRight className="size-5 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal-600" />
        </div>

        <div className="mt-5">
          <p className="text-4xl lg:text-5xl font-semibold tracking-tight tabular-nums">
            {data?.data ?? 0}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">Posts</p>
        </div>
      </Card>
    </Link>
  );
}

export default PostCount;
