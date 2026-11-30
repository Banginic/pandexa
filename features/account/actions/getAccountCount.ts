import { clientFetch } from "@/components/index";
import { CountTypes } from "@/models/types";

export async function getAccountCount(searchParams: {
  electionId: string | null;
}) {
  const params = new URLSearchParams();

  Object.entries(searchParams).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.set(key, String(value));
    }
  });

  return clientFetch<CountTypes>({
    endpoint: `/accounts/count`,
    method: "GET",
    params: `&${params.toString()}`,
    title: "accountcount",
  });
}
