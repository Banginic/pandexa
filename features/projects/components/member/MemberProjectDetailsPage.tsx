'use client'
import { useQuery } from "@tanstack/react-query";
import { DataRenderer, Title } from "@/components/index";
import { getProject } from "../../actions/getProject";
import MemberProjectDetails from "./MemberProjectDetails";

function MemberProjectDetailsPage({ id }: { id: string }) {
  const { data, isFetching, isError } = useQuery({
    queryKey: [id],
    queryFn: () => getProject(id),
  });
  return (
    <div className="w-[98%] max-w-4xl mx-auto py-16 ">
      <Title message="Project Details" />
      <section className="mt-12">
        <DataRenderer
          title="project details"
          data={data?.data}
          isError={isError}
          isLoading={isFetching}
         
        >
          {(projects) => <MemberProjectDetails projects={projects} />}
        </DataRenderer>
      </section>
    </div>
  );
}

export default MemberProjectDetailsPage;
