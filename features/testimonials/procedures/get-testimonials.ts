import { createProcedure } from "@/server/procedure";
import { testimonials } from "@/drizzle/schema";
import { z } from "zod";
import { redisGet, redisSet } from "@/lib/redis";

//................................................................................................
export const getTestimonials = createProcedure({
  schema: z.object({ limit: z.number().optional() }),

  handler: async ({ context, input }) => {
    // Find existing data

    const cachekey = "testimonials";
    const cached = await redisGet<{ data: typeof data }>(cachekey);

    if (cached) {
      return cached;
    }

    const data = await context.db
      .select()
      .from(testimonials)
      .limit(input.limit || 8);

    if (data.length === 0) {
      return "Empty";
    }
 await redisSet(cachekey, data,  86400  )
    return data;
  },
});
