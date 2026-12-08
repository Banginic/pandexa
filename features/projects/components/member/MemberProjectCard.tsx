import { Card } from "@/components/ui/card";
import { ProjectType } from "../../types";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePathname } from "next/navigation";

function MemberProjectCard({ project }: { project: ProjectType }) {
  const pathname = usePathname();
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
          <span className="line-clamp-3">{project.description}</span>
        </div>
      </div>

      <div className="mt-4 flex justify-end gap-3 items-end">
        <Button asChild variant="secondary">
          <Link href={`${pathname}/${project.id}`}>
            Read More <ArrowRight />
          </Link>
        </Button>
      </div>
    </Card>
  );
}

export default MemberProjectCard;
