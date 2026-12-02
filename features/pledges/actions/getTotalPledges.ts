import { clientFetch } from "@/components/index";
import { CountTypes } from "@/models/types";

export async function getTotalPledges() {
  return clientFetch<CountTypes>({
    endpoint: `/pledges/count`,
    method: "GET",
    title: "pledge count",
  });
}
