import { clientFetch } from "@/components/index";
import { CountTypes } from "@/models/types";

export async function getTestimonialCount() {
  return clientFetch<CountTypes>({
    endpoint: `/testimonials/count`,
    method: "GET",
    title: "testimonials count",
  });
}
