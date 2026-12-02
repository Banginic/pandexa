import { deleteTestimonial } from "@/features/testimonials/procedures/delete-testimonial";
import { createContext } from "@/server/context";


//  ------------------------------------------------------
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const paramsId = await params;
  const ctx = await createContext(req);
  return deleteTestimonial(req, ctx, paramsId);
}
