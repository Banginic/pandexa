import { serverPost } from "@/components/index";
import { ProjectTypes } from "../types";

export async function createProject(body: FormData) {
  return serverPost<ProjectTypes>({
    endpoint: "/projects",
    method: "POST",
    body,
    title: "projects",
  });
}
