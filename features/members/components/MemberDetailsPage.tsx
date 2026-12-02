"use client";

import { DataRenderer } from "@/components/index";
import { TAGS } from "@/constants/tags";
import { MemberTypes } from "../types";
import MemberDetails from "./MemberDetails";

function MemberDetailsPage({ members }: { members: MemberTypes }) {
  return (
    <div>
      <div className="mt-12">
        <DataRenderer
          title={TAGS.member}
          isError={!members}
          data={members.data}
        >
          {(members) => (
            <MemberDetails members={members} />
          )}
        </DataRenderer>
      </div>
    </div>
  );
}

export default MemberDetailsPage;
