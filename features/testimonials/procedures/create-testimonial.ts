import { eq } from "drizzle-orm";
import { createProcedure } from "@/server/procedure";
import { testimonials } from "@/drizzle/schema";
import { TestimonialSchema } from "../schemas/testimonialSchema";
import { redisDel } from "@/lib/redis";

//................................................................................................
export const createTestimonial = createProcedure({
  schema: TestimonialSchema,
  protectClient: true,

  handler: async ({ context, input }) => {
    const userId = context.session?.user.id;

    if (!userId) {
      throw new Error("Please login to create a testimonial.");
    }

    // Check existing testimonial
    const [existData] = await context.db
      .select()
      .from(testimonials)
      .where(eq(testimonials.userId, userId))
      .limit(1);

    if (existData) {
      return "Exist";
    }

 

    // Create testimonial
    const [data] = await context.db
      .insert(testimonials)
      .values({
        userId,
        body: input.body,
        rating: input.rating,
      })
      .returning();

    await redisDel("testimonials");

    return { data, status: 201 };
  },
});
