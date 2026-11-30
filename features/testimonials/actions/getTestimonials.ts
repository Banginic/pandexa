import { clientFetch } from "@/components/index";
import { TestimonialTypes } from "../types";

export function getTestimonials() {
  return clientFetch<TestimonialTypes>({
    endpoint: "/testimonials",
    params: "&limit=8",
    method: "GET",
    title: "Testimonials",
  });
}
