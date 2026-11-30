import { clientFetch } from "@/components/index";
import { TestimonialTypes } from "../types";

export async function getTestimonial(id: string) {
  return clientFetch<TestimonialTypes>({
    endpoint: `/testimonials/${id}`,
    method: "GET",
    title: "Testimonial details",
  });
}
