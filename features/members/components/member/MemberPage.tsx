"use client";

import { DataRenderer } from "@/components/index";
import { TAGS } from "@/constants/tags";
import { useQuery } from "@tanstack/react-query";
import MemberPageSkeleton from "../MemberPageSkeleton";
import { getMemberProfile } from "../../actions/getMemberProfile";
import MemberProfileCard from "./MemberProfileCard";

function MemberPage({ userId }: { userId: string }) {
  const { data, isFetching, isError } = useQuery({
    queryKey: [userId, TAGS.member],
    queryFn: () => getMemberProfile(userId),
  });

  return (
    <div>
      <DataRenderer
        title={TAGS.member}
        isError={isError}
        isLoading={isFetching}
        data={data?.data}
        loader={<MemberPageSkeleton />}
      >
        {
        (members) => <MemberProfileCard members={members} />
        }
      </DataRenderer>
    </div>
  );
}

export default MemberPage;
