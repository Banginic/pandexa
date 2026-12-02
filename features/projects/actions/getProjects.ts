import { clientFetch } from "@/components/index";
import { ProjectTypes } from "../types";

export async function getProjects(searchParams: {
  limit: number;
  page: number;
  isActive?: string;
}) {
  const params = new URLSearchParams();

  Object.entries(searchParams).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.set(key, String(value));
    }
  });

  return clientFetch<ProjectTypes>({
    endpoint: "/projects",
    params: `&${params.toString()}`,
    method: "GET",
    title: "projects",
  });
}
