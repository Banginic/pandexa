

import { createContext } from "@/server/context";
import { createTestimonial } from "@/features/testimonials/procedures/create-testimonial";
import { getTestimonials } from "@/features/testimonials/procedures/get-testimonials";


export async function GET(req: Request) {
  const ctx = await createContext(req);
  return getTestimonials(req, ctx);
}



export async function POST(req: Request) {
  const ctx = await createContext(req);
  return createTestimonial(req, ctx);
}



