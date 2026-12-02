import { serverPost } from "@/components/index";
import { TestimonialTypes } from "../types";
import { TestimonialSchemaType } from "../schemas/testimonialSchema";

export async function createTestimonial(body: TestimonialSchemaType) {
  return serverPost<TestimonialTypes>({
    endpoint: "/testimonials",
    method: "POST",
    body,
    title: "Testimonial",
  });
}
