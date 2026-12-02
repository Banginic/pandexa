import { createProcedure } from "@/server/procedure";
import { members, testimonials, users } from "@/drizzle/schema";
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
      .select({
        id: testimonials.id,
        name: users.name,
        body: testimonials.body,
        profession: members.profession,
        rating: testimonials.rating,
        photo: members.profilePhototUrl,
        createdAt: testimonials.createdAt,
      })
      .from(testimonials)
      .leftJoin(users, eq(testimonials.userId, users.id))
      .leftJoin(members, eq(members.userId, users.id))
      .where(eq(testimonials.userId, userId))
      .limit(1);

    if (!data) {
      return "Empty";
    }

    return { data };
  },
});
