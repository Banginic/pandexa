import { clientFetch } from "@/components/index";
import { CountTypes } from "@/models/types";

export async function getGalleryCount() {
  return clientFetch<CountTypes>({
    endpoint: `/galleries/count`,
    method: "GET",
    title: "Photo count",
  });
}
