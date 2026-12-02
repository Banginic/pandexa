import { createContext } from "@/server/context";
import { getTotalTestimonials } from "@/features/testimonials/procedures/get-testimonial-count";

export async function GET(req: Request) {
  const ctx = await createContext(req);
  return getTotalTestimonials(req, ctx);
}

