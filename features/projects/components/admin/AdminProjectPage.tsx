"use client";
import { DataRenderer, Title } from "@/components/index";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { TAGS } from "@/constants/tags";
import { getProjects } from "../../actions/getProjects";
import AdminProjectCard from "./AdminProjectCard";
import ProjectForm from "../../forms/ProjectForm";

function AdminProjectPage({
  params,
}: {
  params: { page: number; limit: number; isActive: string };
}) {
  const [showForm, setForm] = useState(false);

  const { isError, isFetching, data } = useQuery({
    queryKey: [TAGS.project, params],
    queryFn: () => getProjects(params),
  });

  return (
    <div className="py-16 px-4 max-w-4xl mx-auto">
      <Title message="Projects" />
      <section className="mt-8 flex justify-end items-end gap-2">
        <Button onClick={() => setForm(true)}>
          <PlusCircle />
          Add project or event
        </Button>
      </section>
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
                  <AdminProjectCard project={item} />
                </li>
              ))}
            </ul>
          )}
        </DataRenderer>
      </section>
      <>
        {showForm && (
          <div className="fixed inset-0 backdrop-blur-2xl bg-background/20 overflow-y-auto grid place-items-center py-8">
            <ProjectForm closeForm={setForm} />
          </div>
        )}
      </>
    </div>
  );
}

export default AdminProjectPage;
