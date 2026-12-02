import { serverPost } from "@/components/index";
import { ProjectTypes } from "../types";

export async function updateProject(body: { status: string; id: string }) {
  return serverPost<ProjectTypes>({
    endpoint: `/projects/${body.id}`,
    method: "PATCH",
    body,
    title: "projects",
  });
}
