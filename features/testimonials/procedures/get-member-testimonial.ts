import { createProcedure } from "@/server/procedure";
import { testimonials } from "@/drizzle/schema";
import { z } from "zod";
import { eq } from "drizzle-orm";

//................................................................................................
export const getMemberTestimonial = createProcedure({
  schema: z.object({}),
  protect: true,

  handler: async ({ context }) => {
    const userId = context.session?.user.id;

    if (!userId) {
      throw new Error("Please Login to view your testimonial");
    }

    const data = await context.db
      .select()
      .from(testimonials)
      .where(eq(testimonials.userId, userId))
      .limit(1);

    if (!data) {
      return "Empty";
    }

    return { data };
  },
});