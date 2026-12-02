import { createProcedure } from "@/server/procedure";
import { testimonials } from "@/drizzle/schema";
import { z } from "zod";
import { redisGet, redisSet } from "@/lib/redis";
import { sql } from "drizzle-orm";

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
      .select()
      .from(testimonials)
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