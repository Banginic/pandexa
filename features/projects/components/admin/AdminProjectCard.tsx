import { Card } from "@/components/ui/card";
import { TAGS } from "@/constants/tags";
import { ActionsPopover, LoadingBTN } from "@/components/index";
import { useState } from "react";
import ActiveFilterState from "@/components/filters/ActiveFilterState";
import { useMutate } from "@/hooks/useMutate";
import { ProjectType, ProjectTypes } from "../../types";
import { updateProject } from "../../actions/updateProject";
import Image from "next/image";

function AdminProjectCard({ project }: { project: ProjectType }) {
  const [status, setStatus] = useState(
    project.isActive ? "active" : "in-active",
  );

  const { mutate, isPending } = useMutate<
    ProjectTypes,
    { status: string; id: string }
  >({
    mutationFn: updateProject,
    queriesToInvalidate: [[TAGS.project], [project.id]],
  });

  function handleMutate(value: string) {
    mutate({ status: value, id: project.id });
  }

  return (
    <Card className="p-4 flex flex-col justify-between gap-2">
      {project.photoUrl && (
        <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-muted">
          <Image
            src={project.photoUrl}
            alt={project.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      )}

      <div title={project.title} className="group flex-1">
        <h2 className="card-title text-chart-2 group-hover:underline mb-1">
          {project.title}
        </h2>
        <div className="flex gap-2">
          <span className="text-muted-foreground">Start Date:</span>
          <span>{new Date(project.date).toDateString()}</span>
        </div>
        <div className="flex gap-2">
          <span className="text-muted-foreground">Description:</span>
          <span>{project.description}</span>
        </div>
      </div>

      <div className="mt-4 flex justify-end gap-3 items-end">
        {isPending ? (
          <div>
            <LoadingBTN message="Loading..." />
          </div>
        ) : (
          <ActiveFilterState
            handleMutate={handleMutate}
            currentState={status}
            setState={setStatus}
          />
        )}

        <ActionsPopover
          remove={{
            title: TAGS.project,
            endpoint: `/projects/${project.id}`,
          }}
        />
      </div>
    </Card>
  );
}

export default AdminProjectCard;
