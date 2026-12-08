"use client";
import { DataRenderer, Title } from "@/components/index";
import { useQuery } from "@tanstack/react-query";
import { TAGS } from "@/constants/tags";
import { getPledges } from "../../actions/getPledges";
import AdminPledgeCard from "./AdminPledgeCard";
import ProjectFilter from "@/features/projects/filters/ProjectFilter";

function AdminPledgePage({
  params,
}: {
  params: { page: number; limit: number; projectId: string };
}) {
  const { isError, isFetching, data } = useQuery({
    queryKey: [TAGS.pledge, params],
    queryFn: () => getPledges(params),
  });

  return (
    <div className="py-16 px-4 max-w-5xl mx-auto">
      <Title message="Pledges" />
      <section className="mt-8 flex justify-end items-end gap-2 max-w-70">
        <ProjectFilter />
      </section>
      <section className="mt-12">
        <DataRenderer
          title={TAGS.pledge}
          isError={isError}
          isLoading={isFetching}
          data={data?.data}
        >
          {(pledges) => (
            <ul className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {pledges.map((item) => (
                <li key={item.id}>
                  <AdminPledgeCard pledge={item} />
                </li>
              ))}
            </ul>
          )}
        </DataRenderer>
      </section>
    </div>
  );
}

export default AdminPledgePage;
