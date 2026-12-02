"use client";
import SectionHeading from "@/components/share/SectionHeading";
import MemberCard from "./MemberCard";
import { useQuery } from "@tanstack/react-query";
import { TAGS } from "@/constants/tags";
import { getMembers } from "../actions/getMembers";
import { DataRenderer } from "@/components/index";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";

function MemberSection() {
  const { data, isFetching, isError } = useQuery({
    queryKey: [TAGS.member],
    queryFn: () => getMembers({ page: 1, limit: 12 }),
  });
  return (
    <section className="mx-auto max-w-7xl px-4 py-20">
      <SectionHeading
        eyebrow="Featured"
        title="Featured Alumni"
        subtitle="Former students who carry the PHS ANDEK spirit."
      />

      <div className="mt-12">
        <DataRenderer
          title={TAGS.member}
          isError={isError}
          isLoading={isFetching}
          data={data?.data}
        >
          {(members) => (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {members.map((member) => (
                <li key={member.id}>
                  <MemberCard member={member} />
                </li>
              ))}
            </ul>
          )}
        </DataRenderer>
      </div>
      <div className="mt-8 flex justify-center items-center">
        <Button size="lg" asChild>
          <Link href={'alumini'}>See more
          <ArrowRight /></Link>
        </Button>
      </div>
    </section>
  );
}

export default MemberSection;
