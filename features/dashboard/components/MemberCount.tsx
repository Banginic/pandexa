"use client";
import { Card } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import CountSkeleton from "./CountSkeleton";
import CountError from "./CountError";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useUIStore } from "@/stores/useUIStore";
import { getAccountCount } from "@/features/account/actions/getAccountCount";

function MemeberCount() {
const electionId =   useUIStore((state) => state.electionId)

  const { data, isFetching, isError } = useQuery({
    queryKey: ["Member Dashboard"],
    queryFn:() => getAccountCount({electionId}),
    enabled: !!electionId
  });
  const pathname = usePathname();
  if (isFetching) return <CountSkeleton />;
  if (isError) return <CountError />;
  return (
    <Link href={`${pathname}/members?electionId=${electionId}`}>
      <Card
        title="Visit members page"
        className="p-4 bg-red-600/90 hover:bg-red-600 text-white lg:p-6 w-full lg:w-68 "
      >
        <h2 className="text-center text-4xl lg:text-5xl font-semibold">
          {data?.data}
        </h2>
        <p className=" text-center subtitle ">Members</p>
      </Card>
    </Link>
  );
}

export default MemeberCount;