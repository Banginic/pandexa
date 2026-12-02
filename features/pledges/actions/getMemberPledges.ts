import { clientFetch } from "@/components/index";
import { PledgeTypes } from "../types";

export async function getMemberPledges(searchParams: {
  limit: number;
  page: number;
  pledgeId?: string;
}) {
  const params = new URLSearchParams();

  Object.entries(searchParams).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.set(key, String(value));
    }
  });

  return clientFetch<PledgeTypes>({
    endpoint: "/pledges/members",
    params: `&${params.toString()}`,
    method: "GET",
    title: "pledges",
  });
}
