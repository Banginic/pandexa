import { eq } from "drizzle-orm";
import { createProcedure } from "@/server/procedure";
import { z } from "zod";
import { testimonials, users } from "@/drizzle/schema";

//................................................................................................
export const getTestimonial = createProcedure({
  schema: z.object({
    id: z.string({ message: "ID is required" }),
  }),

  handler: async ({ context, input }) => {
    const data = await context.db
      .select({
        id: testimonials.id,
        name: users.name,
        body: testimonials.body,
        projectName: testimonials.projectName,
        rating: testimonials.rating,
        photo: testimonials.photo,
        createdAt: testimonials.createdAt
      })
      .from(testimonials)
      .leftJoin(users, eq(testimonials.userId, users.id))
      .where(eq(testimonials.id, input.id))
      .limit(1);

    if (data.length === 0) {
      return "NotFound";
    }

    return {
      data,
    };
  },
});
