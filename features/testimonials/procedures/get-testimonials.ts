import { createProcedure } from "@/server/procedure";
import { members, testimonials, users } from "@/drizzle/schema";
import { z } from "zod";
import { redisGet, redisSet } from "@/lib/redis";
import { eq, sql } from "drizzle-orm";

//................................................................................................
export const getTestimonials = createProcedure({
  schema: z.object({
    limit: z.number().optional(),
  }),

  handler: async ({ context, input }) => {
    const limit = input.limit ?? 8;
    const cacheKey = `testimonials:${limit}`;

    // Check cache
    const cached = await redisGet(cacheKey);

    if (cached) {
      return cached;
    }

    // Get random testimonials
    const data = await context.db
      .select({
        id: testimonials.id,
        name: users.name,
        body: testimonials.body,
        profession: members.profession,
        rating: testimonials.rating,
        photo: members.profilePhototUrl,
        createdAt: testimonials.createdAt
      })
      .from(testimonials)
      .leftJoin(users, eq(testimonials.userId, users.id))
      .leftJoin(members, eq(members.userId, users.id))
      .orderBy(sql`RANDOM()`)
      .limit(limit);

    if (data.length === 0) {
      return "Empty";
    }

    const result = { data };

    await redisSet(cacheKey, result, 86400);

    return result;
  },
});