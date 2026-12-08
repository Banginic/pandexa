import { Card } from "@/components/ui/card";
import { ProjectType } from "../../types";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import PledgeForm from "@/features/pledges/forms/PledgeForm";
import { set } from "zod";

function MemberProjectDetails({ projects }: { projects: ProjectType[] }) {
  const [showForm, setForm] = useState(false);
  const project = projects[0];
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
          <span className="text-muted-foreground"> Date:</span>
          <span>{new Date(project.date).toDateString()}</span>
        </div>
        <div className="flex gap-2">
          <span className="text-muted-foreground">Description:</span>
          <span className="">{project.description}</span>
        </div>
      </div>

      <div className="mt-4 flex justify-end gap-3 items-end">
        <Button onClick={() => setForm(true)} variant="secondary">
          Contribute by pledging
        </Button>
      </div>
      <>
        {showForm && (
          <div className="fixed inset-0 backdrop-blur-2xl bg-background/20 overflow-y-auto grid place-items-center py-8">
            <PledgeForm projectId={project.id} closeForm={setForm} />
          </div>
        )}
      </>
    </Card>
  );
}

export default MemberProjectDetails;
