"use client";
import { projectDetails } from "@/constants/project-details";
import RecentMessages from "@/features/contact/components/admin/RecentMessages";
import AdminElectionCount from "@/features/dashboard/components/admin/AdminElectionCount";
import AdminMemberCount from "@/features/dashboard/components/admin/AdminMemeberCount";
import BlogCount from "@/features/dashboard/components/admin/BlogCount";
import ElectionCount from "@/features/dashboard/components/ElectionCount";
import MemeberCount from "@/features/dashboard/components/MemberCount";
import MessageCount from "@/features/dashboard/components/admin/MessageCount";

function ElectionCommitteeHomePage() {
  return (
    <div className="max-w-5xl px-2 mx-auto py-16">
      <div className="px-8">
        <h1 className=" max-w-2xl text-xl lg:text-2xl font-display font-semibold">
          <span className="">
            {" "}
            Welcome{" "}
            <span className="text-primary font-bold">
              {projectDetails.projectName}
            </span>{" "}
            to the Admin Dashboard
          </span>
        </h1>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 rounded-2xl p-6  border bg-card/20 gap-4 mt-12 justify-center  ">
        <AdminMemberCount />
        <AdminElectionCount />

        <MessageCount />
        <BlogCount />
      </div>
      <RecentMessages />
    </div>
  );
}

export default ElectionCommitteeHomePage;
