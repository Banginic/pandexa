"use client";
import { Card } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import CountSkeleton from "./CountSkeleton";
import CountError from "./CountError";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getTestimonialCount } from "@/features/testimonials/actions/getTestimonialCount";
import { ArrowUpRight, MessageSquareQuote } from "lucide-react";

function TestimonialCount() {
  const { data, isFetching, isError } = useQuery({
    queryKey: ["Dashboard testimonials"],
    queryFn: getTestimonialCount,
  });
  const pathname = usePathname();
  if (isFetching) return <CountSkeleton />;
  if (isError) return <CountError />;
  return (
        <Link
      href={`${pathname}/testimonials`}
      aria-label={`Visit testimonials, ${data?.data ?? 0} total`}
      className="group block w-full lg:w-68 rounded-xl outline-none focus-visible:fuchsia-2 focus-visible:fuchsia-fuchsia-500 focus-visible:fuchsia-offset-2"
    >
      <Card className="relative overflow-hidden p-4 lg:p-6 border-l-4 border-l-fuchsia-600 transition-shadow duration-200 group-hover:shadow-md">
        {/* Soft fuchsia glow in the corner, only visible on hover */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-8 -top-8 size-28 rounded-full bg-fuchsia-600/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
        />

        <div className="flex items-start justify-between">
          <div className="flex size-10 items-center justify-center rounded-lg bg-fuchsia-600/10 text-fuchsia-600 dark:bg-fuchsia-500/15 dark:text-fuchsia-400">
            <MessageSquareQuote className="size-5" />
          </div>
          <ArrowUpRight className="size-5 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fuchsia-600" />
        </div>

        <div className="mt-5">
          <p className="text-4xl lg:text-5xl font-semibold tracking-tight tabular-nums">
            {data?.data ?? 0}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">Testimonials</p>
        </div>
      </Card>
    </Link>
  );
}

export default TestimonialCount;
