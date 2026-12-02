import { clientFetch } from "@/components/index";
import { CountTypes } from "@/models/types";

export async function getTotalPosts() {
  return clientFetch<CountTypes>({
    endpoint: `/posts/count`,
    method: "GET",
    title: "posts count",
  });
}
