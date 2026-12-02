import { clientFetch } from "@/components/index";
import { CountTypes } from "@/models/types";

export async function getTotalBatches() {
  return clientFetch<CountTypes>({
    endpoint: `/batches/count`,
    method: "GET",
    title: "batches count",
  });
}
