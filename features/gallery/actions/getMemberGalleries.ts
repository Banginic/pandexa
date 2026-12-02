import { clientFetch } from "@/components/index";
import { GalleryTypes } from "../types";

export async function getMemberGalleries(searchParams: {
  limit?: string;
  userId?: string;
}) {
  const params = new URLSearchParams();

  Object.entries(searchParams).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.set(key, String(value));
    }
  });

  return clientFetch<GalleryTypes>({
    endpoint: "/galleries/members",
    params: `&${params.toString()}`,
    method: "GET",
    title: "Photo",
  });
}
