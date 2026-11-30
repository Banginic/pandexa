"use client";
import { Card } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import CountSkeleton from "./CountSkeleton";
import CountError from "./CountError";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getPositionCount } from "@/features/positions/action/getPositionCount";
import { useUIStore } from "@/stores/useUIStore";

function PositionCount() {
    const electionId=   useUIStore((state) => state.electionId)
  const { data, isFetching, isError } = useQuery({
    queryKey: ["Position", "Dashboard Position"],
    queryFn:() => getPositionCount({electionId}),
    enabled: !!electionId
  });
  const pathname = usePathname();
  if (isFetching) return <CountSkeleton />;
  if (isError) return <CountError />;
  return (
    <Link href={`${pathname}/positions?electionId=${electionId}`}>
      <Card
        title="Visit positions page"
        className="p-4 bg-emerald-600/90 hover:bg-emerald-600 text-white lg:p-6 w-full lg:w-68 "
      >
        <h2 className="text-center text-4xl lg:text-5xl font-semibold">
          {data?.data}
        </h2>
        <p className=" text-center subtitle ">Election Positions</p>
      </Card>
    </Link>
  );
}

export default PositionCount;
