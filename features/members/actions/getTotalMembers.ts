import { clientFetch } from "@/components/index";
import { CountTypes } from "@/models/types";

export async function getTotalMembers() {
  return clientFetch<CountTypes>({
    endpoint: `/members/count`,
    method: "GET",
    title: "members count",
  });
}
