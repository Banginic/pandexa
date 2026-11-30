"use client";
import { Card } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import CountSkeleton from "./CountSkeleton";
import CountError from "./CountError";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getElectionCount } from "@/features/elections/actions/getElectionCount";
import { useUIStore } from "@/stores/useUIStore";

function ElectionCount() {
    const electionId=   useUIStore((state) => state.electionId)
  const { data, isFetching, isError } = useQuery({
    queryKey: ["Election", "Dashboard Election"],
    queryFn:() => getElectionCount({electionId}),
    enabled: !!electionId
  });
  const pathname = usePathname();
  if (isFetching) return <CountSkeleton />;
  if (isError) return <CountError />;
  return (
    <Link href={`${pathname}/elections?electionId=${electionId}`}>
      <Card
        title="Visit elections page"
        className="p-4 bg-blue-600/90 hover:bg-blue-600 text-white lg:p-6 w-full lg:w-68 "
      >
        <h2 className="text-center text-4xl lg:text-5xl font-semibold">
          {data?.data}
        </h2>
        <p className=" text-center subtitle ">Elections</p>
      </Card>
    </Link>
  );
}

export default ElectionCount;
