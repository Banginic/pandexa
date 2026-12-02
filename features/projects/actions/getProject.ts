import { clientFetch } from "@/components/index";
import { ProjectTypes } from "../types";

export async function getProject(projectId: string) {
  return clientFetch<ProjectTypes>({
    endpoint: `/projects/${projectId}`,

    method: "GET",
    title: "projects",
  });
}
