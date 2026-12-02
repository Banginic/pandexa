import { clientFetch } from "@/components/index";
import { TestimonialTypes } from "../types";

export function getMemberTestimonial() {
  return clientFetch<TestimonialTypes>({
    endpoint: `/testimonials/members`,
    method: "GET",
    title: "Testimonials",
  });
}
