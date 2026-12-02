

import { createContext } from "@/server/context";
import { getMemberTestimonial } from "@/features/testimonials/procedures/get-member-testimonial";


export async function GET(req: Request) {
  const ctx = await createContext(req);
  return getMemberTestimonial(req, ctx);
}

