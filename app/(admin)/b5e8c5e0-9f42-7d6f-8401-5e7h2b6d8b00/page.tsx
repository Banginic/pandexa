"use client";
import { projectDetails } from "@/constants/project-details";
import RecentMessages from "@/features/contact/components/admin/RecentMessages";
import AdminCount from "@/features/dashboard/components/AdminCount";
import BatchCount from "@/features/dashboard/components/BatchCount";
import BlogCount from "@/features/dashboard/components/BlogCount";
import GalleryCount from "@/features/dashboard/components/GalleryCount";
import MemeberCount from "@/features/dashboard/components/MemberCount";
import MessageCount from "@/features/dashboard/components/MessageCount";
import PledgeCount from "@/features/dashboard/components/PledgeCount";
import PostCount from "@/features/dashboard/components/PostCount";
import ProjectCount from "@/features/dashboard/components/ProjectCount";
import TestimonialCount from "@/features/dashboard/components/TestimonialCount";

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
        <BatchCount />
        <AdminCount />
        <GalleryCount />
        <MemeberCount />
        <PledgeCount />
        <PostCount />
        <ProjectCount />
        <TestimonialCount />
        <MessageCount />
        <BlogCount />
      </div>
      <RecentMessages />
    </div>
  );
}

export default ElectionCommitteeHomePage;
