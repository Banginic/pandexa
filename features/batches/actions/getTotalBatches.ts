import { clientFetch } from "@/components/index";
import { CountTypes } from "@/models/types";

export async function getTotalBatches() {
  return clientFetch<CountTypes>({
    endpoint: `/badges/count`,
    method: "GET",
    title: "badges count",
  });
}
