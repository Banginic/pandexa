"use client";
import { DataRenderer, Title } from "@/components/index";
import { useQuery } from "@tanstack/react-query";
import { TAGS } from "@/constants/tags";
import { getProjects } from "../../actions/getProjects";
import MemberProjectCard from "./MemberProjectCard";

function MemberProjectPage({
  params,
}: {
  params: { page: number; limit: number; isActive: string };
}) {
  const { isError, isFetching, data } = useQuery({
    queryKey: [TAGS.project, params],
    queryFn: () => getProjects(params),
  });

  return (
    <div className="py-16 px-4 max-w-4xl mx-auto">
      <Title message="Projects / Events" />

      <section className="mt-12">
        <DataRenderer
          title={TAGS.project}
          isError={isError}
          isLoading={isFetching}
          data={data?.data}
        >
          {(projects) => (
            <ul className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {projects.map((item) => (
                <li key={item.id}>
                  <MemberProjectCard project={item} />
                </li>
              ))}
            </ul>
          )}
        </DataRenderer>
      </section>
    </div>
  );
}

export default MemberProjectPage;
