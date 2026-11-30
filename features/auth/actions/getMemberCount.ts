import { clientFetch } from "@/components/index";
import { CountTypes } from "@/models/types";

export async function getMemberCount(searchParams: { electionId: string | null }) {
  const params = new URLSearchParams();

  Object.entries(searchParams).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.set(key, String(value));
    }
  });

  return clientFetch<CountTypes>({
    endpoint: `/members/count`,
    params: `&${params.toString()}`,
    method: "GET",
    title: "members count",
  });
}
