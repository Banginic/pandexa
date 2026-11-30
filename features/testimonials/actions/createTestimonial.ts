import { serverPost } from "@/components/index";
import { TestimonialTypes } from "../types";

export async function createTestimonial(body: FormData) {
  return serverPost<TestimonialTypes>({
    endpoint: "/testimonials",
    method: "POST",
    body,
    title: "Testimonial",
  });
}
