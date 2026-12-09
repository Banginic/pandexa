"use client";

import { AppPagination, DataRenderer } from "@/components/index";
import { TAGS } from "@/constants/tags";
import MemberPageSkeleton from "./MemberPageSkeleton";
import MemberCard from "./MemberCard";
import { MemberTypes } from "../types";
import BatchFilter from "@/features/batches/filters/BatchFilter";
import PostFilter from "@/features/posts/filters/PostFilter";
import SearchFilter from "@/components/filters/SearchFilter";

function ClientMemberPage({ members }: { members: MemberTypes }) {
  return (
    <div>
      <section className=" flex flex-col gap-3.5 max-w-2xl mx-auto bg-muted/30 border p-4 rounded-2xl">
        <SearchFilter />
        <div className="flex gap-4 justify-between">
          <BatchFilter />
          <PostFilter />
        </div>
      </section>
      <div className="mt-12">
        <DataRenderer
          title={TAGS.member}
          isError={!members}
          data={members.data}
          loader={<MemberPageSkeleton />}
        >
          {(members) => (
            <ul className="grid gap-6 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {members.map((member) => (
                <li key={member.id}>
                  <MemberCard member={member} />
                </li>
              ))}
            </ul>
          )}
        </DataRenderer>
        <>
          {members?.pagination && (
            <AppPagination
              page={members.pagination.page}
              totalPages={members.pagination.totalPages}
            />
          )}
        </>
      </div>
    </div>
  );
}

export default ClientMemberPage;
