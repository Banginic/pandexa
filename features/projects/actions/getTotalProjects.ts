import { clientFetch } from "@/components/index";
import { CountTypes } from "@/models/types";

export async function getTotalProjects() {
  return clientFetch<CountTypes>({
    endpoint: `/projects/count`,
    method: "GET",
    title: "projects count",
  });
}
