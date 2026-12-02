import { clientFetch } from "@/components/index";
import { GalleryTypes } from "../types";

export async function getGalleries(searchParams: {
  limit: number;
  page: number;
}) {
  const params = new URLSearchParams();

  Object.entries(searchParams).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      params.set(key, String(value));
    }
  });

  return clientFetch<GalleryTypes>({
    endpoint: "/galleries",
    params: `&${params.toString()}`,
    method: "GET",
    title: "Photo",
  });
}
