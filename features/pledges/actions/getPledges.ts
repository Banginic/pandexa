import { clientFetch } from "@/components/index";
import { PledgeTypes } from "../types";

export async function getPledges(searchParams: {
  limit: number;
  page: number;
  projectId?: string;
}) {
  const params = new URLSearchParams();

  Object.entries(searchParams).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.set(key, String(value));
    }
  });

  return clientFetch<PledgeTypes>({
    endpoint: "/pledges",
    params: `&${params.toString()}`,
    method: "GET",
    title: "pledges",
  });
}
